"use client";
import { useActionState, useLayoutEffect, useState } from "react";
import { submitApplication } from "@/app/actions/submit";
import { availabilityOptions, initialFormState } from "@/lib/form-state";
import { Choices, Field, Honeypot, Sent, SubmitRow, useErrorFocus } from "./form-fields";

/** Job application for security guards. */
export default function ApplicationForm() {
  const [round, setRound] = useState(0);
  return <Form key={round} onReset={() => setRound((r) => r + 1)} />;
}

function Form({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(submitApplication, initialFormState);
  const form = useErrorFocus(state);
  const sent = state.status === "success";

  // Next.js keeps visited pages in memory. Clear the thank-you message when the visitor leaves.
  useLayoutEffect(() => {
    if (sent) return onReset;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sent]);

  if (sent) {
    return (
      <Sent title="Application sent" again="Send another application" onAgain={onReset}>
        Thank you, {state.values.name}. Our team will review your details and contact you if there is a suitable role.
      </Sent>
    );
  }

  return (
    <form ref={form} action={action} className="relative space-y-6">
      <Honeypot />
      <Field name="name" label="Full name" autoComplete="name" maxLength={100} state={state} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="phone" label="Phone number" type="tel" autoComplete="tel" maxLength={30} state={state} />
        <Field name="email" label="Email address" type="email" autoComplete="email" maxLength={200} state={state} />
      </div>
      <Field name="licence" label="Security licence number" autoComplete="off" maxLength={40} state={state} />
      <Choices name="availability" label="When can you work? Choose all that apply." type="checkbox" options={availabilityOptions} state={state} />
      <Choices name="car" label="Do you have a car?" type="radio" options={["Yes", "No"]} state={state} />
      <SubmitRow
        state={state}
        pending={pending}
        label="Send application"
        note="We use these details only to review your application and contact you about work."
      />
    </form>
  );
}
