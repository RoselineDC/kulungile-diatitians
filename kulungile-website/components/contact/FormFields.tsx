import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-xl border border-forest/25 bg-white px-4 py-3 text-base text-forest placeholder:text-forest/40 outline-none motion-safe:transition-colors focus:border-leaf focus:ring-2 focus:ring-leaf/30 aria-[invalid=true]:border-red-700";

export const describedBy = (id: string, error?: string, hint?: string) =>
  [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined;

function Wrapper({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-red-700"> *</span>
        ) : (
          <span className="font-normal text-forest/55"> (optional)</span>
        )}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-forest/60">{hint}</p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>
      ) : null}
    </div>
  );
}

type Common = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  hint?: string;
};

export function TextField({
  type = "text",
  autoComplete,
  inputMode,
  min,
  ...c
}: Common & {
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email";
  min?: string;
}) {
  return (
    <Wrapper {...c}>
      <input
        id={c.id}
        name={c.id}
        type={type}
        min={min}
        value={c.value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        required={c.required}
        aria-required={c.required}
        aria-invalid={c.error ? true : undefined}
        aria-describedby={describedBy(c.id, c.error, c.hint)}
        onChange={(e) => c.onChange(e.target.value)}
        className={inputClass}
      />
    </Wrapper>
  );
}

export function TextAreaField({ rows = 5, ...c }: Common & { rows?: number }) {
  return (
    <Wrapper {...c}>
      <textarea
        id={c.id}
        name={c.id}
        rows={rows}
        value={c.value}
        required={c.required}
        aria-required={c.required}
        aria-invalid={c.error ? true : undefined}
        aria-describedby={describedBy(c.id, c.error, c.hint)}
        onChange={(e) => c.onChange(e.target.value)}
        className={inputClass}
      />
    </Wrapper>
  );
}

export function SelectField({
  options,
  placeholder = "Select an option",
  ...c
}: Common & { options: readonly string[]; placeholder?: string }) {
  return (
    <Wrapper {...c}>
      <select
        id={c.id}
        name={c.id}
        value={c.value}
        required={c.required}
        aria-required={c.required}
        aria-invalid={c.error ? true : undefined}
        aria-describedby={describedBy(c.id, c.error, c.hint)}
        onChange={(e) => c.onChange(e.target.value)}
        className={inputClass}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </Wrapper>
  );
}

/** Hidden from people, tempting to bots. Must stay empty. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="company">Company (leave blank)</label>
      <input
        id="company"
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-forest px-8 py-3.5 text-base font-medium text-white shadow-sm outline-none motion-safe:transition-colors motion-safe:duration-300 hover:bg-leaf focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-60";

export const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-forest/30 px-7 py-3.5 text-base font-medium text-forest outline-none motion-safe:transition-colors hover:bg-mist focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 focus-visible:ring-offset-paper";