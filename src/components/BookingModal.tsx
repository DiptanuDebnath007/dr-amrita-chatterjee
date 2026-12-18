"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Building2, Check, Loader2, Video, X } from "lucide-react";
import { booking, contact, doctor, services, type ConsultationMode } from "@/data/siteData";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import type { BookingPreset } from "@/components/providers/SiteProvider";

interface FormState {
  name: string;
  phone: string;
  email: string;
  mode: ConsultationMode;
  reason: string;
  date: string;
  time: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;
type Status = "idle" | "submitting" | "success";

const REASONS: string[] = Array.from(
  new Set([booking.generalReason, ...services.map((s) => s.title), booking.otherReason]),
);

function initialState(preset: BookingPreset): FormState {
  return {
    name: "",
    phone: "",
    email: "",
    mode: preset.mode ?? "In-Clinic",
    reason: preset.reason ?? "",
    date: "",
    time: "",
    message: "",
  };
}

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function validate(f: FormState): FieldErrors {
  const e: FieldErrors = {};
  if (f.name.trim().length < 2) e.name = "Please enter the patient's full name.";
  const digits = f.phone.replace(/\D/g, "");
  if (!f.phone.trim()) e.phone = "Please enter a phone number so the clinic can confirm.";
  else if (digits.length < 10 || digits.length > 13) e.phone = "Please enter a valid phone number (10–13 digits).";
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = "Please enter a valid email address.";
  if (!f.reason) e.reason = "Please choose a reason for your visit.";
  if (!f.date) e.date = "Please choose a preferred date.";
  else if (f.date < toISODate(new Date())) e.date = "Please choose today or a future date.";
  if (!f.time) e.time = "Please choose a preferred time.";
  return e;
}

interface Props {
  open: boolean;
  /** Increments each time the modal is opened, used to reset the form. */
  session: number;
  preset: BookingPreset;
  onClose: () => void;
}

export default function BookingModal({ open, session, preset, onClose }: Props) {
  const uid = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const [activeSession, setActiveSession] = useState(session);
  const [form, setForm] = useState<FormState>(() => initialState(preset));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [minDate, setMinDate] = useState("");

  // Reset the form whenever the modal is (re)opened — "adjust state on prop change" pattern.
  if (activeSession !== session) {
    setActiveSession(session);
    setForm(initialState(preset));
    setErrors({});
    setStatus("idle");
    setMinDate(toISODate(new Date()));
  }

  useFocusTrap(panelRef, open, onClose, nameRef);

  const ids = {
    title: `${uid}-title`,
    desc: `${uid}-desc`,
  };

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof FormState)[])[0];
    if (firstInvalid) {
      const el = panelRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }
    setStatus("submitting");
    /**
     * INTEGRATION POINT: no backend is required for the demo.
     * Replace this timeout with a call to your booking API, form service
     * (e.g. Formspree / Google Forms / email endpoint) or WhatsApp deep link.
     */
    window.setTimeout(() => setStatus("success"), 900);
  }

  const fieldBase =
    "mt-1.5 block w-full rounded-xl border bg-ivory/60 px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/60 outline-none focus:border-burgundy focus:bg-warmwhite focus-visible:outline-none";
  const fieldClass = (key: keyof FormState) =>
    `${fieldBase} ${errors[key] ? "border-burgundy/70" : "border-line"}`;
  const errorText = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className="mt-1.5 text-[0.8rem] font-medium text-burgundy">
        {errors[key]}
      </p>
    ) : null;
  const a11y = (key: keyof FormState) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${uid}-${key}-err` : undefined,
  });

  return (
    <div
      className="overlay fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      data-open={open}
      inert={!open}
      aria-hidden={!open}
    >
      <div className="overlay-backdrop absolute inset-0 bg-ink/45" onClick={onClose} aria-hidden />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={ids.title}
        aria-describedby={ids.desc}
        className="modal-panel relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-[28px] bg-warmwhite shadow-[0_30px_80px_-30px_rgba(31,26,28,0.55)] sm:max-w-xl sm:rounded-[28px]"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-warmwhite px-6 pb-4 pt-6 sm:px-8">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gold-deep">{doctor.name}</p>
            <h2 id={ids.title} className="mt-1 font-serif text-[1.9rem] font-semibold leading-tight text-ink">
              {status === "success" ? booking.successHeading : booking.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="press -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-blush hover:text-burgundy"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {status === "success" ? (
          <div className="px-6 pb-8 pt-8 text-center sm:px-10">
            <div className="pop-in mx-auto grid size-20 place-items-center rounded-full bg-burgundy text-ivory shadow-[0_16px_40px_-16px_rgba(109,29,52,0.8)]">
              <Check className="size-9" strokeWidth={2.5} aria-hidden />
            </div>
            <p id={ids.desc} className="hero-enter mx-auto mt-6 max-w-sm text-muted" style={{ ["--i" as string]: 2 }}>
              {booking.successBody}
            </p>
            <dl
              className="hero-enter mx-auto mt-6 grid max-w-sm gap-2 rounded-2xl border border-line bg-ivory p-5 text-left text-sm"
              style={{ ["--i" as string]: 3 }}
            >
              {[
                ["Patient", form.name],
                ["Mode", form.mode],
                ["Reason", form.reason],
                ["Preferred", `${form.date} · ${form.time}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-muted">
              Urgent? Call <span className="font-semibold text-ink">{contact.phone}</span>
            </p>
            <button type="button" onClick={onClose} className="btn btn-primary mt-6 w-full sm:w-auto">
              <span>Done</span>
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="px-6 pb-7 pt-5 sm:px-8">
            <p id={ids.desc} className="text-[0.95rem] text-muted">
              {booking.subheading}
            </p>

            <div className="mt-6 grid gap-5">
              <div>
                <label htmlFor={`${uid}-name`} className="text-sm font-semibold text-ink">
                  Patient name <span className="text-burgundy">*</span>
                </label>
                <input
                  ref={nameRef}
                  id={`${uid}-name`}
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={fieldClass("name")}
                  placeholder="Full name"
                  {...a11y("name")}
                />
                {errorText("name")}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-phone`} className="text-sm font-semibold text-ink">
                    Phone <span className="text-burgundy">*</span>
                  </label>
                  <input
                    id={`${uid}-phone`}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className={fieldClass("phone")}
                    placeholder="+91 98XXX XXXXX"
                    {...a11y("phone")}
                  />
                  {errorText("phone")}
                </div>
                <div>
                  <label htmlFor={`${uid}-email`} className="text-sm font-semibold text-ink">
                    Email <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id={`${uid}-email`}
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className={fieldClass("email")}
                    placeholder="you@email.com"
                    {...a11y("email")}
                  />
                  {errorText("email")}
                </div>
              </div>

              <fieldset>
                <legend className="text-sm font-semibold text-ink">Preferred mode</legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {(
                    [
                      { value: "In-Clinic", icon: Building2, hint: "Visit the clinic" },
                      { value: "Online", icon: Video, hint: "Video consultation" },
                    ] as const
                  ).map(({ value, icon: Icon, hint }) => (
                    <label key={value} className="choice press cursor-pointer">
                      <input
                        type="radio"
                        name="mode"
                        value={value}
                        checked={form.mode === value}
                        onChange={() => update("mode", value)}
                        className="sr-only"
                      />
                      <span className="flex items-center gap-3 rounded-xl border border-line bg-ivory/60 px-4 py-3 text-ink">
                        <Icon className="size-5 shrink-0 text-gold" aria-hidden />
                        <span className="leading-tight">
                          <span className="block text-sm font-semibold">{value}</span>
                          <span className="block text-xs text-muted">{hint}</span>
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor={`${uid}-reason`} className="text-sm font-semibold text-ink">
                  Reason for visit <span className="text-burgundy">*</span>
                </label>
                <select
                  id={`${uid}-reason`}
                  name="reason"
                  value={form.reason}
                  onChange={(e) => update("reason", e.target.value)}
                  className={`${fieldClass("reason")} select-chevron pr-11`}
                  {...a11y("reason")}
                >
                  <option value="" disabled>
                    Select a reason
                  </option>
                  {REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                {errorText("reason")}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${uid}-date`} className="text-sm font-semibold text-ink">
                    Preferred date <span className="text-burgundy">*</span>
                  </label>
                  <input
                      id={`${uid}-date`}
                      name="date"
                      type="date"
                      min={minDate || undefined}
                      value={form.date}
                      onChange={(e) => update("date", e.target.value)}
                      className={`${fieldClass("date")} min-h-[50px]`}
                      {...a11y("date")}
                    />
                  {errorText("date")}
                </div>
                <div>
                  <label htmlFor={`${uid}-time`} className="text-sm font-semibold text-ink">
                    Preferred time <span className="text-burgundy">*</span>
                  </label>
                  <select
                    id={`${uid}-time`}
                    name="time"
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                    className={`${fieldClass("time")} min-h-[50px] select-chevron pr-11`}
                    {...a11y("time")}
                  >
                    <option value="" disabled>
                      Select a slot
                    </option>
                    {booking.timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {errorText("time")}
                </div>
              </div>

              <div>
                <label htmlFor={`${uid}-message`} className="text-sm font-semibold text-ink">
                  Anything you&apos;d like us to know? <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${fieldClass("message")} resize-none`}
                  placeholder="Briefly describe your symptoms or questions"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn btn-primary mt-7 w-full disabled:cursor-wait disabled:opacity-80"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                  <span>Sending request…</span>
                </>
              ) : (
                <>
                  <span>Request Appointment</span>
                  <ArrowRight className="btn-icon size-4" aria-hidden />
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-muted">{booking.privacyNote}</p>
          </form>
        )}
      </div>
    </div>
  );
}
