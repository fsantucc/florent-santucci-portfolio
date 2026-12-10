"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/dictionaries";
import { LIMITS, normalize, validate, type ContactErrors, type ContactField, type ContactResult } from "@/lib/contact";

interface ContactFormProps {
  t: Dictionary["form"];
  email: string;
  privacyHref: string;
}

type Status = "idle" | "sending" | "success" | "error";

const fields: ContactField[] = ["name", "email", "subject", "message"];

export function ContactForm({ t, email, privacyHref }: ContactFormProps) {
  const [values, setValues] = useState<Record<ContactField, string>>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<string>("");
  const startedAt = useRef<number>(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const messageFor = (field: ContactField): string | undefined => {
    const error = errors[field];
    if (!error) return undefined;
    return error === "tooLong" ? t.errors.tooLong : t.errors[field];
  };

  const update = (field: ContactField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) {
      const next = validate(normalize({ ...values, [field]: value }));
      setErrors((e) => ({ ...e, [field]: next[field] }));
    }
  };

  const onBlur = (field: ContactField) => {
    setTouched((s) => ({ ...s, [field]: true }));
    const next = validate(normalize(values));
    setErrors((e) => ({ ...e, [field]: next[field] }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = normalize(values);
    const found = validate(input);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...input,
          website: (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "",
          startedAt: startedAt.current,
        }),
      });
      const result = (await response.json().catch(() => ({ ok: false, reason: "failed" }))) as ContactResult;
      if (result.ok) {
        setStatus("success");
        setValues({ name: "", email: "", subject: "", message: "" });
        setTouched({});
      } else {
        if (result.reason === "validation") setErrors(result.errors);
        setFailure(
          result.reason === "unavailable"
            ? t.unavailable
            : result.reason === "rate_limited"
              ? t.rateLimited
              : result.reason === "spam"
                ? t.spam
                : t.failure,
        );
        setStatus("error");
      }
    } catch {
      setFailure(t.failure);
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorList = fields.filter((f) => errors[f]);

  return (
    <form className="cf" noValidate onSubmit={onSubmit}>
      {errorList.length > 0 && (
        <div className="cf__summary" ref={summaryRef} tabIndex={-1} role="alert">
          <p>{t.errors.summary}</p>
          <ul>
            {errorList.map((f) => (
              <li key={f}>
                <a href={`#cf-${f}`}>{messageFor(f)}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="cf__row">
        {(["name", "email"] as ContactField[]).map((field) => (
          <Field
            key={field}
            field={field}
            label={t[field]}
            placeholder={field === "name" ? t.namePlaceholder : t.emailPlaceholder}
            required={t.required}
            value={values[field]}
            error={touched[field] ? messageFor(field) : undefined}
            onChange={update}
            onBlur={onBlur}
          />
        ))}
      </div>
      <Field
        field="subject"
        label={t.subject}
        placeholder={t.subjectPlaceholder}
        required={t.required}
        value={values.subject}
        error={touched.subject ? messageFor("subject") : undefined}
        onChange={update}
        onBlur={onBlur}
      />
      <Field
        field="message"
        label={t.message}
        placeholder={t.messagePlaceholder}
        required={t.required}
        value={values.message}
        error={touched.message ? messageFor("message") : undefined}
        onChange={update}
        onBlur={onBlur}
        multiline
      />

      {/* Champ piège : invisible pour les humains, rempli par les robots */}
      <div className="cf__trap" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="cf__footer">
        <p className="cf__privacy">
          <a href={privacyHref} className="link">
            {t.privacy}
          </a>
        </p>
        <button type="submit" className="btn" disabled={status === "sending"} aria-disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.submit} <span className="btn__arrow" aria-hidden="true">→</span>
        </button>
      </div>

      <div ref={statusRef} tabIndex={-1} className="cf__status" role="status" aria-live="polite">
        {status === "success" && <p className="cf__success">{t.success}</p>}
        {status === "error" && (
          <p className="cf__error">
            {failure}{" "}
            <a href={`mailto:${email}`} className="link">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

interface FieldProps {
  field: ContactField;
  label: string;
  placeholder: string;
  required: string;
  value: string;
  error?: string;
  multiline?: boolean;
  onChange: (field: ContactField, value: string) => void;
  onBlur: (field: ContactField) => void;
}

function Field({ field, label, placeholder, required, value, error, multiline, onChange, onBlur }: FieldProps) {
  const id = `cf-${field}`;
  const errorId = `${id}-error`;
  const common = {
    id,
    name: field,
    value,
    placeholder,
    required: true,
    maxLength: LIMITS[field].max,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onBlur: () => onBlur(field),
  };
  return (
    <div className={`cf__field${error ? " has-error" : ""}`}>
      <label htmlFor={id} className="cf__label">
        {label} <span className="cf__req">({required})</span>
      </label>
      {multiline ? (
        <textarea {...common} rows={7} onChange={(e) => onChange(field, e.target.value)} />
      ) : (
        <input
          {...common}
          type={field === "email" ? "email" : "text"}
          autoComplete={field === "email" ? "email" : field === "name" ? "name" : "off"}
          onChange={(e) => onChange(field, e.target.value)}
        />
      )}
      {error && (
        <p id={errorId} className="cf__field-error">
          {error}
        </p>
      )}
    </div>
  );
}
