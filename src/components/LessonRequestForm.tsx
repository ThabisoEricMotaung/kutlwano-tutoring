"use client";
import { useState } from "react";
import Link from "next/link";
import { FESTIVE_OFFER } from "@/lib/festive-offer";

type FieldErrors = Record<string, string[]>;
type StudentType = "south_africa" | "international";

export default function LessonRequestForm() {
  const [busy, setBusy] = useState(false),
    [formError, setFormError] = useState(""),
    [fieldErrors, setFieldErrors] = useState<FieldErrors>({}),
    [reference, setReference] = useState<string | null>(null),
    [studentType, setStudentType] = useState<StudentType>("south_africa");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setFormError("");
    setFieldErrors({});

    const form = new FormData(e.currentTarget);
    const body: Record<string, FormDataEntryValue | boolean> =
      Object.fromEntries(form);
    body.acceptPrivacy = form.get("acceptPrivacy") === "on";
    body.studentType = studentType;

    try {
      const r = await fetch("/api/lesson-requests", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await r.json();
      if (!r.ok) {
        setFieldErrors(data.fields ?? {});
        setFormError(data.error ?? "Please correct the highlighted fields.");
        setBusy(false);
        return;
      }
      setReference(data.reference);
    } catch {
      setFormError(
        "Your request could not be sent. Please check your connection and try again.",
      );
      setBusy(false);
    }
  }

  if (reference) return <RequestReceived reference={reference} />;

  const err = (name: string) => fieldErrors[name]?.[0];
  const describedBy = (name: string) =>
    err(name) ? `lr-${name}-error` : undefined;

  return (
    <form
      onSubmit={submit}
      noValidate
      className="bg-white border border-line rounded-xl p-6 md:p-8 space-y-5"
    >
      <div>
        <h2 className="font-display font-bold text-2xl md:text-3xl mb-2">
          Request a lesson
        </h2>
        <p className="text-sm text-text-muted">
          Share a few details below and WanoTuts will confirm availability with
          you directly. Preferred times are requests, not a guaranteed
          booking.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <FieldWrap name="learnerName" label="Learner's name" error={err("learnerName")}>
          <input
            name="learnerName"
            required
            maxLength={100}
            autoComplete="name"
            className="field"
            aria-invalid={!!err("learnerName")}
            aria-describedby={describedBy("learnerName")}
          />
        </FieldWrap>

        <label className="font-medium text-sm">
          Student type
          <select
            name="studentType"
            required
            className="field"
            value={studentType}
            onChange={(e) => setStudentType(e.target.value as StudentType)}
          >
            <option value="south_africa">South African</option>
            <option value="international">International</option>
          </select>
        </label>

        <FieldWrap
          name="gradeLevel"
          label="Grade or academic level"
          error={err("gradeLevel")}
        >
          <input
            name="gradeLevel"
            required
            maxLength={60}
            placeholder="e.g. Grade 10"
            className="field"
            aria-invalid={!!err("gradeLevel")}
            aria-describedby={describedBy("gradeLevel")}
          />
        </FieldWrap>

        <label className="font-medium text-sm">
          Subject
          <select name="subject" required className="field">
            {FESTIVE_OFFER.subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>

        <FieldWrap
          name="preferredTimes"
          label="Preferred lesson times"
          error={err("preferredTimes")}
        >
          <input
            name="preferredTimes"
            required
            maxLength={300}
            placeholder="e.g. Weekday afternoons"
            className="field"
            aria-invalid={!!err("preferredTimes")}
            aria-describedby={describedBy("preferredTimes")}
          />
        </FieldWrap>

        <FieldWrap
          name="contactName"
          label="Contact person's name"
          error={err("contactName")}
        >
          <input
            name="contactName"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            className="field"
            aria-invalid={!!err("contactName")}
            aria-describedby={describedBy("contactName")}
          />
        </FieldWrap>

        <FieldWrap name="email" label="Email" error={err("email")}>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            aria-invalid={!!err("email")}
            aria-describedby={describedBy("email")}
          />
        </FieldWrap>

        <FieldWrap
          name="phone"
          label="Phone / WhatsApp number"
          error={err("phone")}
        >
          <input
            name="phone"
            type="tel"
            required
            minLength={7}
            maxLength={30}
            autoComplete="tel"
            className="field"
            aria-invalid={!!err("phone")}
            aria-describedby={describedBy("phone")}
          />
        </FieldWrap>
      </div>

      <label className="font-medium text-sm block">
        What help is needed?{" "}
        <span className="text-text-muted font-normal">(optional)</span>
        <textarea name="learningGoal" maxLength={1000} className="field min-h-20" />
      </label>

      <label className="flex gap-3 text-sm text-text-muted">
        <input
          type="checkbox"
          name="acceptPrivacy"
          required
          className="mt-1"
          aria-invalid={!!err("acceptPrivacy")}
          aria-describedby={describedBy("acceptPrivacy")}
        />
        <span>
          I agree that WanoTuts may contact me about this request, as
          described in the{" "}
          <Link
            href="/privacy"
            className="text-primary underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {err("acceptPrivacy") && (
        <p id="lr-acceptPrivacy-error" className="text-xs text-red-700 -mt-3">
          {err("acceptPrivacy")}
        </p>
      )}

      {formError && (
        <p
          role="alert"
          className="p-4 bg-red-50 text-red-800 border border-red-200 rounded-lg text-sm"
        >
          {formError}
        </p>
      )}

      <button
        disabled={busy}
        className="w-full sm:w-auto font-semibold px-7 py-3.5 rounded-sm bg-primary text-white hover:bg-accent disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {busy ? "Sending your request…" : "Send request"}
      </button>
    </form>
  );
}

function FieldWrap({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="font-medium text-sm">
      {label}
      {children}
      {error && (
        <span
          id={`lr-${name}-error`}
          className="block mt-1 text-xs text-red-700 font-normal"
        >
          {error}
        </span>
      )}
    </label>
  );
}

function RequestReceived({ reference }: { reference: string }) {
  return (
    <div
      role="status"
      className="bg-white border border-line rounded-xl p-7 text-center"
    >
      <p className="text-accent font-semibold uppercase tracking-wider text-xs mb-2">
        Request received
      </p>
      <h2 className="font-display text-2xl font-bold mb-3">
        Thanks — we&apos;ll confirm availability shortly.
      </h2>
      <p className="text-text-muted mb-1">
        Your reference is <strong className="text-text">{reference}</strong>.
      </p>
      <p className="text-text-muted">
        This is a lesson request, not a confirmed booking. WanoTuts will
        contact you to confirm availability and a lesson time.
      </p>
    </div>
  );
}
