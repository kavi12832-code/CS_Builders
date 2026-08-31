"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { CalendarCheck, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { projects, waLink } from "@/data/site";

export default function BookingForm({ compact = false, defaultProject = "" }) {
  const [submitted, setSubmitted] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { project: defaultProject },
  });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(data);
  };

  if (submitted) {
    const msg = `Hi CS Promoters! I'm ${submitted.name}. I'd like to book a site visit for ${submitted.project || "your projects"} on ${submitted.date || "a convenient date"}. My number: ${submitted.phone}.`;
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <CheckCircle2 size={48} className="text-gold" />
        <h3 className="font-display text-2xl text-cream">Thank you, {submitted.name}!</h3>
        <p className="max-w-sm text-sm leading-relaxed text-mist">
          Your site visit request has been noted. Our team will call you within 30 minutes
          to confirm. You can also continue instantly on WhatsApp:
        </p>
        <a
          href={waLink(msg)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold mt-2 text-xs"
        >
          <MessageCircle size={15} /> Confirm on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={compact ? "space-y-4" : "grid gap-5 sm:grid-cols-2"} noValidate>
      <div>
        <label htmlFor={`name-${compact ? "c" : "f"}`} className="field-label">Full Name *</label>
        <input
          id={`name-${compact ? "c" : "f"}`}
          type="text"
          placeholder="Your name"
          className="field"
          {...register("name", { required: "Please enter your name" })}
        />
        {errors.name && <p className="field-error">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor={`phone-${compact ? "c" : "f"}`} className="field-label">Phone Number *</label>
        <input
          id={`phone-${compact ? "c" : "f"}`}
          type="tel"
          inputMode="numeric"
          placeholder="10-digit mobile number"
          className="field"
          {...register("phone", {
            required: "Please enter your phone number",
            pattern: { value: /^[6-9]\d{9}$/, message: "Enter a valid 10-digit Indian mobile" },
          })}
        />
        {errors.phone && <p className="field-error">{errors.phone.message}</p>}
      </div>

      {!compact && (
        <div className="sm:col-span-2">
          <label htmlFor="email-f" className="field-label">Email (optional)</label>
          <input
            id="email-f"
            type="email"
            placeholder="you@example.com"
            className="field"
            {...register("email", {
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
            })}
          />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>
      )}

      <div>
        <label htmlFor={`project-${compact ? "c" : "f"}`} className="field-label">Interested Project</label>
        <select
          id={`project-${compact ? "c" : "f"}`}
          className="field appearance-none [&>option]:bg-matte"
          {...register("project")}
        >
          <option value="">Any project in Hosur</option>
          {projects.map((p) => (
            <option key={p.slug} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`date-${compact ? "c" : "f"}`} className="field-label">Preferred Visit Date</label>
        <input
          id={`date-${compact ? "c" : "f"}`}
          type="date"
          min={new Date().toISOString().split("T")[0]}
          className="field [color-scheme:light]"
          {...register("date")}
        />
      </div>

      <div className={compact ? "" : "sm:col-span-2"}>
        <button type="submit" disabled={isSubmitting} className="btn-gold w-full !py-4 text-sm disabled:opacity-60">
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Booking…
            </>
          ) : (
            <>
              <CalendarCheck size={16} /> Book Free Site Visit
            </>
          )}
        </button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-mist/70">
          Free pickup &amp; drop for site visits within Hosur. No brokerage. No obligation.
        </p>
      </div>
    </form>
  );
}
