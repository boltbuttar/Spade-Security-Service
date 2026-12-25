"use client";
import { useActionState, useLayoutEffect, useState } from "react";
import { submitEnquiry } from "@/app/actions/submit";
import { mainServices, subServices, type Service } from "@/config/services";
import { initialFormState } from "@/lib/form-state";
import { Field, Honeypot, Select, Sent, SubmitRow, TextArea, useErrorFocus } from "./form-fields";

/** Customer enquiry. On a service page the service is fixed, elsewhere the visitor picks one. */
export default function EnquiryForm({ service }: { service?: Service }) {
  const [round, setRound] = useState(0);
  return <Form key={round} service={service} onReset={() => setRound((r) => r + 1)} />;
}

function Form({ service, onReset }: { service?: Service; onReset: () => void }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialFormState);
  const form = useErrorFocus(state);
  const sent = state.status === "success";

  // Next.js keeps visited pages in memory. Clear the thank-you message when the visitor leaves.
  useLayoutEffect(() => {
    if (sent) return onReset;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sent]);

  if (sent) {
    return (
      <Sent title="We have your request" again="Send another request" onAgain={onReset}>
        Thank you, {state.values.name}. Our team will read what you need and contact you to talk it through.
      </Sent>
    );
  }

  return (
    <form ref={form} action={action} className="relative space-y-6">
      <Honeypot />
      {service ? (
        <input type="hidden" name="service" value={service.slug} />
      ) : (
        <Select name="service" label="Which service do you need?" state={state}>
          <option value="" disabled>
            Choose a service
          </option>
          {mainServices.map((s) => {
            const subs = subServices(s.slug);
            if (!subs.length) return <option key={s.slug} value={s.slug}>{s.title}</option>;
            return (
              <optgroup key={s.slug} label={s.title}>
                <option value={s.slug}>{s.title} (general)</option>
                {subs.map((sub) => (
                  <option key={sub.slug} value={sub.slug}>
                    {sub.title}
                  </option>
                ))}
              </optgroup>
            );
          })}
        </Select>
      )}
      <Field name="name" label="Name" autoComplete="name" maxLength={100} state={state} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="phone" label="Phone number" type="tel" autoComplete="tel" maxLength={30} state={state} />
        <Field name="email" label="Email address" type="email" autoComplete="email" maxLength={200} state={state} />
      </div>
      <TextArea
        name="details"
        label="What security do you need?"
        placeholder="For example: the location, dates and hours, and how many guards"
        rows={5}
        minLength={10}
        maxLength={3000}
        state={state}
      />
      <SubmitRow
        state={state}
        pending={pending}
        label="Send request"
        note="We use these details only to respond to your request."
      />
    </form>
  );
}
