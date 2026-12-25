export interface FormState {
  status: "idle" | "error" | "success";
  message: string;
  /** Goes up on every submit so fields can pick their submitted values back up. */
  attempt: number;
  errors: Record<string, string>;
  values: Record<string, string>;
}

export const initialFormState: FormState = { status: "idle", message: "", attempt: 0, errors: {}, values: {} };

export const availabilityOptions = ["Weekdays", "Evenings", "Overnights", "Weekends", "On call"];
