"use client";

import Script from "next/script";
import { SyntheticEvent, useRef, useState } from "react";

import { Icon } from "@/lib/components/icons";
import type { Copy, Lang } from "@/lib/content";

type FieldErrors = {
  name?: string;
  phone?: string;
};

type AlertState = {
  tone: "success" | "danger";
  title: string;
  text: string;
} | null;

type TurnstileApi = {
  getResponse: () => string | undefined;
  reset: () => void;
};

type ContactFormProps = {
  t: Copy;
  lang: Lang;
  turnstileSiteKey: string;
};

function getTurnstile(): TurnstileApi | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as Window & { turnstile?: TurnstileApi }).turnstile;
}

function collectPayload(
  form: HTMLFormElement,
  turnstile: TurnstileApi | undefined,
): Record<string, string> {
  const entries = new Map<string, string>();
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") {
      entries.set(key, value);
    }
  });

  if (turnstile && !entries.get("cf-turnstile-response")) {
    const token = turnstile.getResponse();
    if (token) entries.set("cf-turnstile-response", token);
  }

  return Object.fromEntries(entries);
}

function mapValidationErrors(
  errors: { name?: string; phone?: string } | undefined,
  t: Copy,
): FieldErrors {
  const nextErrors: FieldErrors = {};
  if (errors?.name) {
    nextErrors.name = t.errRequired;
  }
  if (errors?.phone) {
    nextErrors.phone = errors.phone === "invalid" ? t.errPhone : t.errRequired;
  }
  return nextErrors;
}

export function ContactForm({
  t,
  lang,
  turnstileSiteKey,
}: Readonly<ContactFormProps>) {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [alert, setAlert] = useState<AlertState>(null);

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setErrors({});
    setAlert(null);
    setSubmitting(true);

    const turnstile = getTurnstile();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(collectPayload(form, turnstile)),
      });

      if (res.ok) {
        setSubmitted(true);
        setAlert({ tone: "success", title: t.sentTitle, text: t.sentText });
        return;
      }

      if (res.status === 422) {
        const payload = (await res.json()) as {
          errors?: { name?: string; phone?: string };
        };
        const nextErrors = mapValidationErrors(payload.errors, t);
        setErrors(nextErrors);
        (nextErrors.name ? nameRef : phoneRef).current?.focus();
      } else {
        setAlert({ tone: "danger", title: t.errTitle, text: t.errText });
      }
      turnstile?.reset();
    } catch {
      setAlert({ tone: "danger", title: t.errTitle, text: t.errText });
      turnstile?.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="lazyOnload"
      />
      <form
        ref={formRef}
        className="form"
        id="lead-form"
        noValidate
        hidden={submitted}
        onSubmit={handleSubmit}
      >
        <div className="by-field">
          <label className="by-label" htmlFor="f-name">
            {t.fName}
            <span className="by-label__req" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={nameRef}
            className="by-input"
            id="f-name"
            name="name"
            type="text"
            dir="auto"
            autoComplete="name"
            required
            maxLength={100}
            placeholder={t.fNameP}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "f-name-error" : undefined}
          />
          {errors.name && (
            <span className="by-error" id="f-name-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="by-field">
          <label className="by-label" htmlFor="f-phone">
            {t.fPhone}
            <span className="by-label__req" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={phoneRef}
            className="by-input"
            id="f-phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            required
            maxLength={20}
            placeholder="01X XXXX XXXX"
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={errors.phone ? "f-phone-error" : undefined}
          />
          {errors.phone && (
            <span className="by-error" id="f-phone-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="by-field">
          <label className="by-label" htmlFor="f-service">
            {t.fService}
          </label>
          <div className="by-select">
            <select className="by-input" id="f-service" name="service">
              <option value="">{t.fServiceP}</option>
              {t.options.map((opt) => (
                <option value={opt.value} key={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={18} className="by-select__icon" />
          </div>
        </div>

        <div className="by-field">
          <label className="by-label" htmlFor="f-message">
            {t.fMsg}
          </label>
          <textarea
            className="by-input"
            id="f-message"
            name="message"
            rows={4}
            dir="auto"
            maxLength={2000}
            aria-describedby="f-message-hint"
          />
          <span id="f-message-hint" className="by-hint">
            {t.fMsgH}
          </span>
        </div>

        <div className="hp" style={{ display: "none" }} aria-hidden="true">
          <label htmlFor="f-website">
            Website
            <input
              className="by-input"
              id="f-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: "none" }}
            />
          </label>
        </div>

        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-action="contact"
          data-language={lang}
          data-theme="auto"
        />

        <button
          type="submit"
          className="by-btn by-btn--primary by-btn--lg"
          disabled={submitting}
          aria-busy={submitting || undefined}
        >
          {t.send}
          <Icon name="arrow" size={18} />
        </button>
      </form>

      {alert && (
        <div id="lead-alert">
          <div
            className={`by-alert by-alert--${alert.tone}`}
            role={alert.tone === "danger" ? "alert" : "status"}
          >
            <div className="by-alert__body">
              <span className="by-alert__title">{alert.title}</span>
              {alert.text}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
