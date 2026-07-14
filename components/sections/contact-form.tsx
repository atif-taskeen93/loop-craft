"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { budgetRanges } from "@/lib/content";

type FieldErrors = Partial<
  Record<"name" | "email" | "message", string>
>;

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [formError, setFormError] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setFormError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const body = await res.json().catch(() => ({}));
      if (body.errors) {
        setErrors(body.errors as FieldErrors);
        setStatus("idle");
        // move focus to the first invalid field
        const first = Object.keys(body.errors)[0];
        form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      } else {
        setFormError(body.error ?? "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setFormError(
        "We couldn't reach the server. Please try again, or email us directly."
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand-soft-foreground">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
          Thanks — we&apos;ve got it.
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          We read every inquiry and typically reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-brand hover:text-brand-strong"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          required
          error={errors.name}
          autoComplete="name"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          error={errors.email}
          autoComplete="email"
          inputMode="email"
        />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field label="Company" name="company" autoComplete="organization" />

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="budget">Project budget</Label>
          <select
            id="budget"
            name="budget"
            defaultValue=""
            className="h-11 w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
          >
            <option value="" disabled>
              Select a range…
            </option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-1.5">
        <Label htmlFor="message">
          Project details
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          placeholder="What are you building, what problem does it solve, and where are you today?"
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="text-sm text-destructive">
            {errors.message}
          </p>
        ) : (
          <p id="message-help" className="text-xs text-muted-foreground">
            A few sentences is plenty — we&apos;ll follow up with questions.
          </p>
        )}
      </div>

      {formError && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-brand mt-6 h-12 w-full text-base"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send inquiry
            <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        We&apos;ll only use your details to respond to your inquiry.
      </p>
    </form>
  );
}

/* Small labelled text input with inline error + a11y wiring. */
function Field({
  label,
  name,
  type = "text",
  required,
  error,
  ...rest
}: {
  label: string;
  name: "name" | "email" | "company";
  type?: string;
  required?: boolean;
  error?: string;
} & React.ComponentProps<typeof Input>) {
  const errorId = `${name}-error`;
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>
        {label}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      <Input
        id={name}
        name={name}
        type={type}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn("h-11")}
        {...rest}
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
