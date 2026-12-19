"use client";

import {
  ChangeEvent,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  useId,
} from "react";

export const inputCls = "by-input";

type Img = string | null;
type Common = { label: string; hint?: string; wide?: boolean };
type Native<T> = Omit<T, "value" | "onChange" | "id">;

export function Section({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="by-card">
      <h2
        id={titleId}
        className="mb-4 font-display text-sm font-semibold text-[var(--brand-text)]"
      >
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  wide,
  children,
}: Readonly<Common & { children: (id: string) => ReactNode }>) {
  const id = useId();
  return (
    <div className={wide ? "by-field sm:col-span-2" : "by-field"}>
      <label htmlFor={id} className="by-label">
        {label}
      </label>
      {children(id)}
      {hint && <p className="by-hint">{hint}</p>}
    </div>
  );
}

export function TextField({
  label,
  hint,
  wide,
  value,
  onChange,
  ...rest
}: Readonly<
  Common & { value: string; onChange: (v: string) => void } & Native<
      InputHTMLAttributes<HTMLInputElement>
    >
>) {
  return (
    <Field label={label} hint={hint} wide={wide}>
      {(id) => (
        <input
          id={id}
          className={inputCls}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />
      )}
    </Field>
  );
}

/** Number input; an empty field reports 0 and shows the "0" placeholder. */
export function NumberField({
  label,
  hint,
  wide,
  value,
  onChange,
  step = "any",
  ...rest
}: Readonly<
  Common & { value: number; onChange: (v: number) => void } & Native<
      InputHTMLAttributes<HTMLInputElement>
    >
>) {
  return (
    <Field label={label} hint={hint} wide={wide}>
      {(id) => (
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          className={inputCls}
          value={value === 0 ? "" : value}
          placeholder="0"
          onChange={(e) =>
            onChange(e.target.value === "" ? 0 : Number(e.target.value))
          }
          {...rest}
        />
      )}
    </Field>
  );
}

export function SelectField({
  label,
  hint,
  wide,
  value,
  onChange,
  options,
  ...rest
}: Readonly<
  Common & {
    value: string;
    onChange: (v: string) => void;
    options: { value: string; label: string }[];
  } & Native<SelectHTMLAttributes<HTMLSelectElement>>
>) {
  return (
    <Field label={label} hint={hint} wide={wide}>
      {(id) => (
        <select
          id={id}
          className={inputCls}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

export function TextAreaField({
  label,
  hint,
  wide,
  value,
  onChange,
  rows = 4,
}: Readonly<
  Common & { value: string; onChange: (v: string) => void; rows?: number }
>) {
  return (
    <Field label={label} hint={hint} wide={wide}>
      {(id) => (
        <textarea
          id={id}
          rows={rows}
          className={inputCls}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: Readonly<{
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}>) {
  return (
    <label className="flex min-h-11 items-center gap-2 text-sm text-[var(--ink)] sm:col-span-2">
      <input
        type="checkbox"
        className="h-5 w-5 accent-[var(--brand)]"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  );
}

export function ColorField({
  label,
  value,
  onChange,
}: Readonly<{ label: string; value: string; onChange: (v: string) => void }>) {
  return (
    <Field label={label}>
      {(id) => (
        <input
          id={id}
          type="color"
          className="h-11 w-full cursor-pointer rounded-[var(--radius-md)] border border-[var(--line-strong)] bg-[var(--surface-200)] p-1"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  );
}

/** Reads an image, downscales it, and returns a data URL (keeps exports fast and everything on-device). */
async function readImage(
  file: File,
  max: number,
  png: boolean,
): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error("unsupported"));
      i.src = url;
    });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
    return png ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.9);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function ImagePicker({
  label,
  hint,
  value,
  onChange,
  max = 1600,
  png = false,
}: Readonly<
  Omit<Common, "wide"> & {
    value: Img;
    onChange: (v: Img) => void;
    max?: number;
    png?: boolean;
  }
>) {
  const pick = async (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      onChange(await readImage(f, max, png));
    } catch {
      alert(
        "This image format isn't supported by your browser. Please use JPG or PNG.",
      );
    }
  };
  return (
    <Field label={label} hint={hint}>
      {(id) => (
        <div className="flex items-center gap-2">
          <input
            id={id}
            type="file"
            accept="image/*"
            onChange={pick}
            className="min-h-11 w-full text-sm text-[var(--ink-muted)] file:me-3 file:min-h-11 file:cursor-pointer file:rounded-[var(--radius-md)] file:border-0 file:bg-[var(--brand-soft)] file:px-4 file:font-semibold file:text-[var(--brand-text)]"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label="Remove"
              className="by-btn by-btn--secondary min-w-11 px-0"
            >
              ×
            </button>
          )}
        </div>
      )}
    </Field>
  );
}

export function ExportBar({
  busy,
  error,
  onDownload,
  onShare,
  labels,
}: Readonly<{
  busy: boolean;
  error: string | null;
  onDownload: () => void;
  onShare: () => void;
  labels: { download: string; share: string; busy: string };
}>) {
  return (
    <div className="print:hidden">
      <div className="flex gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={onDownload}
          className="by-btn by-btn--primary flex-1"
        >
          {busy ? labels.busy : labels.download}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onShare}
          className="by-btn by-btn--secondary flex-1"
        >
          {labels.share}
        </button>
      </div>
      {error && (
        <p role="alert" className="by-error mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
