"use client";

import Script from "next/script";
import { SyntheticEvent, useRef, useState } from "react";

import { Icon } from "@/lib/components/icons";
import type { Lang } from "@/lib/content";

type FieldErrors = {
  name?: string;
  phone?: string;
  message?: string;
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

export type ToolRequestCopy = {
  fName: string;
  fNameP: string;
  fPhone: string;
  fIdea: string;
  fIdeaP: string;
  fIdeaH: string;
  send: string;
  sentTitle: string;
  sentText: string;
  errRequired: string;
  errPhone: string;
  errTitle: string;
  errText: string;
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
  errors: { name?: string; phone?: string; message?: string } | undefined,
  copy: ToolRequestCopy,
): FieldErrors {
  const next: FieldErrors = {};
  if (errors?.name) next.name = copy.errRequired;
  if (errors?.phone) {
    next.phone = errors.phone === "invalid" ? copy.errPhone : copy.errRequired;
  }
  if (errors?.message) next.message = copy.errRequired;
  return next;
}

export function ToolRequestForm({
  copy,
  lang,
  turnstileSiteKey,
}: Readonly<{
  copy: ToolRequestCopy;
  lang: Lang;
  turnstileSiteKey: string;
}>) {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const ideaRef = useRef<HTMLTextAreaElement>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [alert, setAlert] = useState<AlertState>(null);

  function focusFirstError(next: FieldErrors) {
    if (next.name) nameRef.current?.focus();
    else if (next.phone) phoneRef.current?.focus();
    else if (next.message) ideaRef.current?.focus();
  }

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
        setAlert({
          tone: "success",
          title: copy.sentTitle,
          text: copy.sentText,
        });
        return;
      }

      if (res.status === 422) {
        const payload = (await res.json()) as {
          errors?: { name?: string; phone?: string; message?: string };
        };
        const nextErrors = mapValidationErrors(payload.errors, copy);
        setErrors(nextErrors);
        focusFirstError(nextErrors);
      } else {
        setAlert({ tone: "danger", title: copy.errTitle, text: copy.errText });
      }
      turnstile?.reset();
    } catch {
      setAlert({ tone: "danger", title: copy.errTitle, text: copy.errText });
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
        id="tool-request-form"
        noValidate
        hidden={submitted}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="service" value="tool-request" />

        <div className="by-field">
          <label className="by-label" htmlFor="tr-name">
            {copy.fName}
            <span className="by-label__req" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={nameRef}
            className="by-input"
            id="tr-name"
            name="name"
            type="text"
            dir="auto"
            autoComplete="name"
            required
            maxLength={100}
            placeholder={copy.fNameP}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "tr-name-error" : undefined}
          />
          {errors.name && (
            <span className="by-error" id="tr-name-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="by-field">
          <label className="by-label" htmlFor="tr-phone">
            {copy.fPhone}
            <span className="by-label__req" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={phoneRef}
            className="by-input"
            id="tr-phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            required
            maxLength={20}
            placeholder="01X XXXX XXXX"
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={errors.phone ? "tr-phone-error" : undefined}
          />
          {errors.phone && (
            <span className="by-error" id="tr-phone-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="by-field">
          <label className="by-label" htmlFor="tr-idea">
            {copy.fIdea}
            <span className="by-label__req" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            ref={ideaRef}
            className="by-input"
            id="tr-idea"
            name="message"
            rows={4}
            dir="auto"
            required
            maxLength={2000}
            placeholder={copy.fIdeaP}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={
              errors.message ? "tr-idea-error tr-idea-hint" : "tr-idea-hint"
            }
          />
          <span id="tr-idea-hint" className="by-hint">
            {copy.fIdeaH}
          </span>
          {errors.message && (
            <span className="by-error" id="tr-idea-error" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        <div className="hp" style={{ display: "none" }} aria-hidden="true">
          <label htmlFor="tr-website">
            Website
            <input
              className="by-input"
              id="tr-website"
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
          {copy.send}
          <Icon name="arrow" size={18} />
        </button>
      </form>

      {alert && (
        <div id="tool-request-alert">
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
