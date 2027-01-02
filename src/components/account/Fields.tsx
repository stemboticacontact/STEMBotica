import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { formControl } from "@/lib/siteStyles";
import { useState, type ComponentProps } from "react";

export const link =
  "font-semibold text-brand-primary underline underline-offset-4 hover:text-brand-accent-dark";
type Errors = Record<string, string>;

export function validate(input: HTMLInputElement) {
  const { name, value } = input;
  if (name === "terms") return input.checked ? "" : "Please accept the terms and privacy policy.";
  if (!value.trim() && input.required) return "This field is required.";
  if (name === "email" && (input.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)))
    return "Enter a complete email address.";
  if (
    name === "mobile" &&
    value &&
    (!/^\+?[\d ()-]+$/.test(value) || !/^[0-9]{7,15}$/.test(value.replace(/\D/g, "")))
  )
    return "Enter a phone number with 7 to 15 digits.";
  if (name === "newPassword" && value.length < 12) return "Use at least 12 characters.";
  if (name === "confirm" && value !== input.form?.querySelector<HTMLInputElement>("#newPassword")?.value)
    return "Passwords do not match.";
  if (name === "otp" && !/^\d{6}$/.test(value)) return "Enter all six digits.";
  return "";
}

function Field({
  label,
  errors,
  name,
  type = "text",
  ...props
}: ComponentProps<"input"> & { label: string; errors: Errors; name: string }) {
  const [visible, show] = useState(false);
  const secret = type === "password";
  const hint = name === "newPassword" ? "Use at least 12 characters." : "";
  return (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          required
          id={name}
          name={name}
          type={visible ? "text" : type}
          className={`${formControl} w-full ${secret ? "pr-12" : ""} ${name === "otp" ? "text-center text-2xl tracking-[.45em] sm:text-2xl" : ""}`}
          aria-invalid={!!errors[name]}
          aria-describedby={name + "-hint"}
          {...props}
        />
        {secret && (
          <button
            type="button"
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-brand-primary hover:bg-brand-primary-light"
            aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
            onClick={() => show(!visible)}
          >
            {visible ? <EyeOff size={19} aria-hidden /> : <Eye size={19} aria-hidden />}
          </button>
        )}
      </div>
      <div
        id={name + "-hint"}
        aria-live="polite"
        className={errors[name] ? "mt-1 text-xs text-red-800" : "text-xs text-slate-600"}
      >
        {errors[name] || hint}
      </div>
    </div>
  );
}

export type Stage = "login" | "register" | "forgot-password" | "verify" | "reset" | "success";
export function Fields({ stage, school, errors }: { stage: Stage; school: boolean; errors: Errors }) {
  if (stage === "verify")
    return (
      <Field
        name="otp"
        label="Six-digit code"
        errors={errors}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        onInput={(e) => {
          const input = e.currentTarget;
          input.value = input.value.replace(/\D/g, "").slice(0, 6);
        }}
        onPaste={(e) => {
          const code = e.clipboardData.getData("text").replace(/[\s-]/g, "");
          e.preventDefault();
          if (/^\d{6}$/.test(code)) {
            e.currentTarget.value = code;
            e.currentTarget.dispatchEvent(new Event("input", { bubbles: true }));
          }
        }}
      />
    );
  const signup = stage === "register";
  return (
    <>
      {signup && <Field errors={errors} name="fullName" label="Full name" autoComplete="name" />}
      {stage !== "reset" &&
        (school ? (
          <Field
            errors={errors}
            name="username"
            label="School username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
          />
        ) : (
          <Field
            errors={errors}
            name="email"
            label="Email"
            type="email"
            autoComplete={stage === "forgot-password" ? "email" : "username"}
          />
        ))}
      {signup && (
        <Field
          errors={errors}
          name="mobile"
          label="Mobile number (optional)"
          type="tel"
          autoComplete="tel"
          required={false}
        />
      )}
      {stage === "login" && (
        <Field
          errors={errors}
          type="password"
          name="password"
          label="Password"
          autoComplete="current-password"
        />
      )}
      {(signup || stage === "reset") && (
        <>
          <Field
            errors={errors}
            type="password"
            name="newPassword"
            label={signup ? "Password" : "New password"}
            autoComplete="new-password"
          />
          <Field
            errors={errors}
            type="password"
            name="confirm"
            label="Confirm password"
            autoComplete="new-password"
          />
        </>
      )}
      {signup && (
        <div>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              required
              name="terms"
              className="size-5 shrink-0 accent-brand-primary"
              aria-invalid={!!errors.terms}
              aria-describedby="terms-error"
            />
            <span>
              I agree to the{" "}
              <Link className={link} href="/legal/terms" target="_blank">
                Terms
              </Link>{" "}
              and{" "}
              <Link className={link} href="/legal/privacy" target="_blank">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          <div className="text-xs text-red-800" id="terms-error" aria-live="polite">
            {errors.terms}
          </div>
        </div>
      )}
    </>
  );
}
