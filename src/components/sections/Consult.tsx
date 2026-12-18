"use client";

import { ArrowRight, Building2, Clock, Copy, Mail, MapPin, Navigation, Phone, Video } from "lucide-react";
import { clinic, contact, services } from "@/data/siteData";
import { useSite } from "@/components/providers/SiteProvider";
import { SectionHeading, stagger } from "@/components/ui/Typography";

export default function Consult() {
  const { copyToClipboard, openBooking } = useSite();
  const { inClinic, online } = clinic;
  const mapsHref =
    inClinic.mapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${inClinic.name}, ${inClinic.address}`)}`;

  return (
    <section id="consult" aria-labelledby="consult-heading" className="relative bg-blush/55 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="consult-heading" eyebrow={clinic.eyebrow} title={clinic.heading} />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-2 lg:gap-8">
          {/* ── In-clinic ── */}
          <article
            data-reveal
            style={stagger(0)}
            className="lift-card flex flex-col rounded-[26px] border border-line bg-warmwhite p-7 sm:p-10"
          >
            <header className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-burgundy text-ivory">
                <Building2 className="size-6" strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <h3 className="font-serif text-[1.85rem] font-semibold leading-tight text-ink">{inClinic.title}</h3>
                <p className="text-sm text-muted">{inClinic.name}</p>
              </div>
            </header>

            <div className="mt-7 flex gap-3 text-ink">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
              <address className="not-italic leading-relaxed">{inClinic.address}</address>
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-ivory p-5">
              <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink">
                <Clock className="size-4 text-gold" aria-hidden />
                Clinic Timings
              </p>
              <dl className="mt-4 divide-y divide-line text-[0.95rem]">
                {inClinic.timings.map((t, i) => (
                  <div key={i} className="flex justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                    <dt className="text-muted">{t.days}</dt>
                    <dd className="text-right font-medium text-ink">{t.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted">{inClinic.note}</p>

            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1">
                <Navigation className="size-4" aria-hidden />
                <span>Get Directions</span>
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(contact.phone, "Phone number")}
                className="btn btn-secondary flex-1"
                aria-label={`Copy phone number ${contact.phone}`}
              >
                <Copy className="size-4" aria-hidden />
                <span>Copy Phone Number</span>
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm sm:justify-start">
              <a href={`tel:${contact.phoneHref}`} className="press inline-flex items-center gap-1.5 font-medium text-ink">
                <Phone className="size-4 text-gold" aria-hidden />
                {contact.phone}
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(contact.email, "Email address")}
                className="press inline-flex items-center gap-1.5 font-medium text-ink"
                aria-label={`Copy email address ${contact.email}`}
              >
                <Mail className="size-4 text-gold" aria-hidden />
                {contact.email}
              </button>
            </div>
          </article>

          {/* ── Online ── */}
          <article
            data-reveal
            style={stagger(1)}
            className="lift-card flex flex-col rounded-[26px] border border-line bg-warmwhite p-7 sm:p-10"
          >
            <header className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold-deep">
                <Video className="size-6" strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <h3 className="font-serif text-[1.85rem] font-semibold leading-tight text-ink">{online.title}</h3>
                <p className="text-sm text-muted">Consult from the comfort of home</p>
              </div>
            </header>

            <dl className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-ivory p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">Availability</dt>
                <dd className="mt-2 font-medium text-ink">{online.availability}</dd>
              </div>
              <div className="rounded-2xl border border-line bg-ivory p-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-deep">Platform</dt>
                <dd className="mt-2 font-medium text-ink">{online.platform}</dd>
              </div>
            </dl>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-ink">How it works</p>
            <ol className="mt-4 space-y-4">
              {online.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/40 font-serif text-base font-semibold text-gold-deep">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed text-ink/85">{s}</span>
                </li>
              ))}
            </ol>

            <p className="mt-6 rounded-xl bg-blush/70 px-4 py-3 text-sm leading-relaxed text-muted">{online.note}</p>

            <div className="mt-auto pt-8">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => openBooking({ mode: "Online", reason: services.find((s) => s.id === "tele-consultation")?.title })}
                className="btn btn-primary w-full sm:w-auto"
              >
                <span>Request Online Slot</span>
                <ArrowRight className="btn-icon size-4" aria-hidden />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
