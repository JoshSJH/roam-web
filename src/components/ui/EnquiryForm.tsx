import { useId, useRef, useState, type ChangeEvent } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { DemoNotice } from "./DemoNotice";

type FieldName =
  "fullName" | "email" | "phone" | "method" | "topic" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
export function EnquiryForm({ kind }: { kind: "contact" | "adoption" }) {
  const prefix = useId();
  const form = useRef<HTMLFormElement>(null);
  const [method, setMethod] = useState("email");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [checked, setChecked] = useState(false);
  const adoption = kind === "adoption";
  const id = (name: FieldName) => `${prefix}-${name}`;
  const errorProps = (name: FieldName) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });
  const error = (name: FieldName) =>
    errors[name] ? (
      <span id={`${id(name)}-error`} className="field-error">
        {errors[name]}
      </span>
    ) : null;
  const checkFields = () => {
    const current = form.current;
    if (!current) return;
    const next: FieldErrors = {};
    const field = (name: FieldName) =>
      current.elements.namedItem(name) as
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
    for (const name of [
      "fullName",
      "email",
      "phone",
      "method",
      "topic",
      "message",
    ] as const) {
      const control = field(name);
      if (!control) continue;
      if (control.required && !control.value.trim())
        next[name] = "Please complete this field.";
      else if (!control.validity.valid)
        next[name] =
          name === "email"
            ? "Enter a valid email address, such as name@example.com."
            : "Please check this field.";
    }
    const phone = field("phone");
    if (
      phone?.value.trim() &&
      (!/^[+0-9 ().-]+$/.test(phone.value) ||
        phone.value.replace(/\D/g, "").length < 6)
    ) {
      next.phone =
        "Enter a phone number with at least six digits, including your country code.";
    }
    setErrors(next);
    setChecked(true);
    const first = Object.keys(next)[0] as FieldName | undefined;
    if (first) field(first)?.focus();
  };
  const onEdit = (event: ChangeEvent<HTMLFormElement>) => {
    setChecked(false);
    const target: EventTarget = event.target;
    if (!(
      target instanceof HTMLInputElement ||
      target instanceof HTMLSelectElement ||
      target instanceof HTMLTextAreaElement
    ))
      return;
    const name = target.name as FieldName;
    setErrors((previous) => {
      const next = { ...previous };
      delete next[name];
      return next;
    });
  };
  return (
    <div className="form-panel">
      <p className="eyebrow">
        {adoption ? "Take the first step" : "Start a conversation"}
      </p>
      <h2>
        {adoption
          ? "An enquiry. A new possibility."
          : "We’d love to hear from you."}
      </h2>
      <p className="form-introduction">
        {adoption
          ? "Preview an adoption enquiry below. The final fields and process will be confirmed with VSF."
          : "Have a question or an idea? Explore the contact form below."}
      </p>
      <DemoNotice />
      <form
        ref={form}
        noValidate
        autoComplete="off"
        onChange={onEdit}
        onSubmit={(event) => {
          event.preventDefault();
          checkFields();
        }}
        aria-label={adoption ? "Demo adoption enquiry" : "Demo contact form"}
      >
        <p className="required-note">
          Fields marked * are required for this preview.
        </p>
        <div className="form-grid">
          <div className="field">
            <label htmlFor={id("fullName")}>Full name *</label>
            <input
              id={id("fullName")}
              name="fullName"
              required
              maxLength={100}
              placeholder="e.g. Alex Taylor"
              {...errorProps("fullName")}
            />
            {error("fullName")}
          </div>
          <div className="field">
            <label htmlFor={id("email")}>Email address *</label>
            <input
              id={id("email")}
              name="email"
              type="email"
              required
              maxLength={254}
              placeholder="e.g. alex@example.com"
              {...errorProps("email")}
            />
            {error("email")}
          </div>
          {adoption ? (
            <>
              <div className="field">
                <label htmlFor={id("method")}>Preferred contact method *</label>
                <select
                  id={id("method")}
                  name="method"
                  value={method}
                  onChange={(event) => {
                    setMethod(event.target.value);
                    setErrors({});
                  }}
                  required
                  {...errorProps("method")}
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone call</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
                {error("method")}
              </div>
              <div className="field">
                <label htmlFor={id("phone")}>
                  Phone or WhatsApp number{" "}
                  {method === "email" ? "(optional)" : "*"}
                </label>
                <input
                  id={id("phone")}
                  name="phone"
                  type="tel"
                  required={method !== "email"}
                  maxLength={40}
                  placeholder="Include country code"
                  {...errorProps("phone")}
                />
                {error("phone")}
              </div>
            </>
          ) : (
            <div className="field field-full">
              <label htmlFor={id("topic")}>
                What would you like to discuss? *
              </label>
              <select
                id={id("topic")}
                name="topic"
                defaultValue=""
                required
                {...errorProps("topic")}
              >
                <option value="" disabled>
                  Select a topic
                </option>
                <option>General enquiry</option>
                <option>Adoption</option>
                <option>Supporting VSF</option>
                <option>Something else</option>
              </select>
              {error("topic")}
            </div>
          )}
          <div className="field field-full">
            <label htmlFor={id("message")}>
              {adoption
                ? "Anything you’d like to share? (optional)"
                : "Your message *"}
            </label>
            <textarea
              id={id("message")}
              name="message"
              required={!adoption}
              maxLength={2000}
              rows={5}
              placeholder={
                adoption
                  ? "A little about you, or a question about adoption…"
                  : "How can we help?"
              }
              {...errorProps("message")}
            />
            {error("message")}
            <span className="field-hint">
              Up to 2,000 characters. Please don’t include sensitive
              information.
            </span>
          </div>
        </div>
        <div className="form-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={checkFields}
          >
            Check fields <ArrowRight size={17} aria-hidden="true" />
          </button>
          <button type="button" className="button button-disabled" disabled>
            Sending unavailable
          </button>
        </div>
        <p className="validation-status" role="status">
          {checked
            ? Object.keys(errors).length
              ? "Please review the highlighted fields. Nothing has been sent."
              : "Field check complete. This is a demo; nothing has been sent or saved."
            : "You can check the fields, but sending is disabled."}
        </p>
        <p className="privacy-note">
          <LockKeyhole size={15} aria-hidden="true" />
          Your details stay on this page. Sending is disabled during this design
          preview.
        </p>
      </form>
    </div>
  );
}
