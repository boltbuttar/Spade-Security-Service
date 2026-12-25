import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import { Resend } from "resend";

export type SubmissionKind = "enquiry" | "application";

const channels = {
  enquiry: { file: "enquiries.jsonl", to: () => process.env.ENQUIRY_TO_EMAIL },
  application: { file: "applications.jsonl", to: () => process.env.HIRING_TO_EMAIL || process.env.ENQUIRY_TO_EMAIL },
};

/** Trims, strips control characters (keeps line breaks when multiline) and caps the length. */
export function clean(value: FormDataEntryValue | null, max: number, multiline = false) {
  if (typeof value !== "string") return "";
  const stripped = multiline
    ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ")
    : value.replace(/[\u0000-\u001f\u007f]+/g, " ");
  return stripped.trim().slice(0, max);
}

export const isEmail = (v: string) => /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(v);
export const isPhone = (v: string) => /^[\d\s()+.\-x]+$/i.test(v) && /^\d{10,15}$/.test(v.replace(/\D/g, ""));

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/** Best-effort limit per server instance: 5 accepted submissions per visitor every 10 minutes. */
export async function isRateLimited() {
  const h = await headers();
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

function submissionsDir() {
  if (process.env.SUBMISSIONS_DIR) return process.env.SUBMISSIONS_DIR;
  return process.env.NODE_ENV === "development" ? path.join(/*turbopackIgnore: true*/ process.cwd(), "data") : null;
}

async function saveRecord(kind: SubmissionKind, fields: Record<string, string>) {
  const dir = submissionsDir();
  if (!dir) return false;
  await mkdir(/*turbopackIgnore: true*/ dir, { recursive: true, mode: 0o700 });
  const record = JSON.stringify({ id: crypto.randomUUID(), receivedAt: new Date().toISOString(), ...fields });
  await appendFile(path.join(/*turbopackIgnore: true*/ dir, channels[kind].file), record + "\n", { mode: 0o600 });
  return true;
}

async function sendEmail(kind: SubmissionKind, subject: string, replyTo: string, fields: Record<string, string>) {
  const { RESEND_API_KEY: key, RESEND_FROM_EMAIL: from } = process.env;
  const to = channels[kind].to();
  if (!key || !from || !to) return false;
  const { error } = await new Resend(key).emails.send({
    from,
    to,
    replyTo,
    subject,
    text: Object.entries(fields).map(([label, value]) => `${label}: ${value}`).join("\n"),
  });
  if (error) throw new Error(error.message);
  return true;
}

/** Saves and emails a submission. True only if at least one of the two really worked. */
export async function deliver(kind: SubmissionKind, subject: string, replyTo: string, fields: Record<string, string>) {
  const results = await Promise.allSettled([saveRecord(kind, fields), sendEmail(kind, subject, replyTo, fields)]);
  results.forEach((r, i) => {
    // Log the reason only, never the visitor's details.
    if (r.status === "rejected") console.error(`[${kind}] ${i === 0 ? "save" : "email"} failed:`, r.reason);
  });
  const delivered = results.some((r) => r.status === "fulfilled" && r.value);
  if (!delivered) console.error(`[${kind}] not delivered: set RESEND_* and *_TO_EMAIL, or SUBMISSIONS_DIR (see .env.example)`);
  return delivered;
}
