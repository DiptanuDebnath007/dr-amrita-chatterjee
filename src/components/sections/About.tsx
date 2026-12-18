import Image from "next/image";
import { GraduationCap, Quote } from "lucide-react";
import { about, doctor, highlights } from "@/data/siteData";
import BookButton from "@/components/ui/BookButton";
import { Eyebrow, stagger } from "@/components/ui/Typography";

export default function About() {
  const experience = highlights[0];

  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* ── Portrait in architectural arch frame (2nd & final appearance) ── */}
        <div className="lg:col-span-5" data-reveal="fade">
          <div className="relative mx-auto w-full max-w-[440px]">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-3 -translate-y-3 rounded-b-2xl rounded-t-[140px] border border-gold/40 sm:translate-x-4 sm:-translate-y-4"
            />
            <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-b-2xl rounded-t-[140px] bg-blush">
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/2"
                style={{ background: "linear-gradient(to top, rgba(109,29,52,0.06), rgba(247,236,233,0))" }}
              />
              <Image
                src={doctor.portrait.src}
                alt={doctor.portrait.alt}
                width={doctor.portrait.width}
                height={doctor.portrait.height}
                loading="lazy"
                sizes="(min-width: 1024px) 420px, 88vw"
                className="relative block h-[93%] w-auto max-w-full object-contain object-bottom"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-3 rounded-2xl border border-line bg-warmwhite px-4 py-3 shadow-[0_18px_40px_-24px_rgba(31,26,28,0.45)] sm:left-auto sm:right-6 sm:max-w-[260px]">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-burgundy text-ivory">
                <experience.icon className="size-[18px]" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block font-serif text-lg font-semibold text-ink">{experience.value}</span>
                <span className="block text-xs text-muted">{experience.label}</span>
              </span>
            </div>
          </div>
        </div>

        {/* ── Biography ── */}
        <div className="pt-6 lg:col-span-7 lg:pt-0">
          <div data-reveal style={stagger(0)}>
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </div>
          <h2
            id="about-heading"
            data-reveal
            style={stagger(1)}
            className="mt-4 font-serif text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {about.heading}
          </h2>

          <div className="mt-6 space-y-4 text-[1.02rem] leading-relaxed text-muted">
            {about.bio.map((p, i) => (
              <p key={i} data-reveal style={stagger(i + 2)}>
                {p}
              </p>
            ))}
          </div>

          <figure
            data-reveal
            style={stagger(4)}
            className="relative mt-8 rounded-2xl border border-line bg-blush/60 p-6 sm:p-7"
          >
            <Quote className="absolute right-5 top-5 size-8 text-gold/30" aria-hidden />
            <blockquote className="font-serif text-[1.45rem] font-medium italic leading-snug text-burgundy sm:text-[1.6rem]">
              {about.philosophy}
            </blockquote>
            <figcaption className="mt-3 text-sm text-muted">{about.philosophyAttribution}</figcaption>
          </figure>

          <div className="mt-10">
            <h3
              data-reveal
              style={stagger(0)}
              className="flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-ink"
            >
              <GraduationCap className="size-5 text-gold" aria-hidden />
              {about.qualificationsHeading}
            </h3>
            <ol className="relative mt-6 space-y-6 border-l border-line pl-7">
              {about.qualifications.map((q, i) => (
                <li key={i} data-reveal style={stagger(i + 1)} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[33px] top-1.5 size-3 rounded-full border-2 border-ivory bg-gold ring-1 ring-gold/40"
                  />
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <p className="font-semibold text-ink">{q.title}</p>
                    <p className="shrink-0 text-sm font-medium text-gold-deep">{q.year}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{q.institution}</p>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal className="mt-10">
            <BookButton variant="secondary">Book a Consultation</BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}
