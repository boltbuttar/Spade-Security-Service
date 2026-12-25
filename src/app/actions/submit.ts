"use server";

import { getService } from "@/config/services";
import { availabilityOptions, type FormState } from "@/lib/form-state";
import { clean, deliver, isEmail, isPhone, isRateLimited } from "@/lib/submissions";

const CHECK_FIELDS = "Please check the highlighted fields.";
const TOO_MANY = "You have sent several forms already. Please wait a few minutes and try again.";
const NOT_SENT = "We could not send your form. Your answers are still here, so please try again in a moment.";

function contactErrors(v: { name: string; phone: string; email: string }) {
  const errors: Record<string, string> = {};
  if (v.name.length < 2) errors.name = "Enter your name.";
  if (!isPhone(v.phone)) errors.phone = "Enter a phone number with area code.";
  if (!isEmail(v.email)) errors.email = "Enter an email address like name@example.com.";
  return errors;
}

export async function submitEnquiry(prev: FormState, form: FormData): Promise<FormState> {
  const values = {
    service: clean(form.get("service"), 60),
    name: clean(form.get("name"), 100),
    phone: clean(form.get("phone"), 30),
    email: clean(form.get("email"), 200),
    details: clean(form.get("details"), 3000, true),
  };
  const attempt = prev.attempt + 1;
  const success: FormState = { status: "success", message: "", attempt, errors: {}, values: { name: values.name } };
  const fail = (message: string, errors = {}): FormState => ({ status: "error", message, attempt, errors, values });

  // Hidden field that people never see. Bots that fill it in are told it worked.
  if (form.get("website")) return success;

  const service = getService(values.service);
  const errors = contactErrors(values);
  if (!service) errors.service = "Choose a service.";
  if (values.details.length < 10) errors.details = "Tell us a little about what you need.";
  if (!service || Object.keys(errors).length) return fail(CHECK_FIELDS, errors);
  if (await isRateLimited()) return fail(TOO_MANY);

  const ok = await deliver("enquiry", `[Security enquiry] ${service.title}: ${values.name}`, values.email, {
    Service: service.title,
    Name: values.name,
    Phone: values.phone,
    Email: values.email,
    Requirements: values.details,
  });
  return ok ? success : fail(NOT_SENT);
}

export async function submitApplication(prev: FormState, form: FormData): Promise<FormState> {
  const chosen = form.getAll("availability");
  const values = {
    name: clean(form.get("name"), 100),
    phone: clean(form.get("phone"), 30),
    email: clean(form.get("email"), 200),
    licence: clean(form.get("licence"), 40),
    availability: availabilityOptions.filter((o) => chosen.includes(o)).join(", "),
    car: clean(form.get("car"), 3),
  };
  const attempt = prev.attempt + 1;
  const success: FormState = { status: "success", message: "", attempt, errors: {}, values: { name: values.name } };
  const fail = (message: string, errors = {}): FormState => ({ status: "error", message, attempt, errors, values });

  if (form.get("website")) return success;

  const errors = contactErrors(values);
  if (!/^[A-Za-z0-9][A-Za-z0-9 \-]{3,}$/.test(values.licence)) errors.licence = "Enter the number shown on your security licence.";
  if (!values.availability) errors.availability = "Choose at least one.";
  if (values.car !== "Yes" && values.car !== "No") errors.car = "Choose Yes or No.";
  if (Object.keys(errors).length) return fail(CHECK_FIELDS, errors);
  if (await isRateLimited()) return fail(TOO_MANY);

  const ok = await deliver("application", `[Guard application] ${values.name}`, values.email, {
    "Full name": values.name,
    Phone: values.phone,
    Email: values.email,
    "Security licence number": values.licence,
    Availability: values.availability,
    "Has a car": values.car,
  });
  return ok ? success : fail(NOT_SENT);
}
