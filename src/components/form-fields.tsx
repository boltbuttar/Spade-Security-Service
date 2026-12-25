"use client";
import { useEffect, useRef } from "react";
import type { FormState } from "@/lib/form-state";

const control =
  "mt-2 block w-full rounded-none border bg-white px-4 py-3 text-base text-coal outline-none transition-colors placeholder:text-coal/55 focus:border-coal focus:ring-2 focus:ring-coal";
const borderFor = (error?: string) => (error ? "border-danger" : "border-coal/45");

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-danger">
      {error}
    </p>
  );
}

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
  state: FormState;
}

export function Field({ name, label, state, ...rest }: FieldProps) {
  const error = state.errors[name];
  return (
    <div>
      <label htmlFor={name} className="text-base font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required
        defaultValue={state.values[name]}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${control} ${borderFor(error)}`}
        {...rest}
      />
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

export function TextArea({ name, label, state, ...rest }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string; label: string; state: FormState }) {
  const error = state.errors[name];
  return (
    <div>
      <label htmlFor={name} className="text-base font-semibold">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        required
        defaultValue={state.values[name]}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${control} resize-y ${borderFor(error)}`}
        {...rest}
      />
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

export function Select({ name, label, state, children }: { name: string; label: string; state: FormState; children: React.ReactNode }) {
  const error = state.errors[name];
  return (
    <div>
      <label htmlFor={name} className="text-base font-semibold">
        {label}
      </label>
      <select
        // Remount after each submit so the chosen value survives the form reset.
        key={state.attempt}
        id={name}
        name={name}
        required
        defaultValue={state.values[name] ?? ""}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${control} ${borderFor(error)}`}
      >
        {children}
      </select>
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

/** Radio buttons or checkboxes drawn as large tap targets. */
export function Choices({ name, label, type, options, state }: { name: string; label: string; type: "radio" | "checkbox"; options: string[]; state: FormState }) {
  const error = state.errors[name];
  const chosen = (state.values[name] ?? "").split(", ");
  return (
    <fieldset key={state.attempt} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-base font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className={`flex min-h-12 min-w-20 cursor-pointer items-center justify-center border bg-white px-5 text-base font-medium transition-colors hover:border-coal has-checked:border-coal has-checked:bg-coal has-checked:text-ink has-focus-visible:ring-2 has-focus-visible:ring-coal has-focus-visible:ring-offset-2 ${borderFor(error)}`}
          >
            <input
              type={type}
              name={name}
              value={o}
              required={type === "radio"}
              defaultChecked={chosen.includes(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} error={error} />
    </fieldset>
  );
}

/** Hidden from people. Only bots fill this in. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitRow({ state, pending, label, note }: { state: FormState; pending: boolean; label: string; note: string }) {
  return (
    <div>
      <div role="alert">
        {state.status === "error" && (
          <p className="mb-4 border border-danger bg-white px-4 py-3 text-base font-medium text-danger">{state.message}</p>
        )}
      </div>
      <button type="submit" disabled={pending} className="btn w-full bg-coal text-ink hover:bg-coal-2 disabled:opacity-60 sm:w-auto">
        {pending ? "Sending…" : label}
      </button>
      <p className="mt-4 text-sm text-coal/75">{note}</p>
    </div>
  );
}

export function Sent({ title, children, again, onAgain }: { title: string; children: React.ReactNode; again: string; onAgain: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div className="py-10">
      <h2 ref={heading} tabIndex={-1} className="display text-5xl outline-none">
        {title}
      </h2>
      <p className="mt-4 max-w-md text-lg text-coal/80">{children}</p>
      <button type="button" onClick={onAgain} className="btn mt-8 border border-coal text-coal hover:bg-coal hover:text-ink">
        {again}
      </button>
    </div>
  );
}

/** Moves focus to the first field with an error after a failed submit. */
export function useErrorFocus(state: FormState) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status !== "error") return;
    const first = Object.keys(state.errors);
    const el = [...(form.current?.elements ?? [])].find((e) => first.includes((e as HTMLInputElement).name));
    (el as HTMLElement | undefined)?.focus();
  }, [state]);
  return form;
}
