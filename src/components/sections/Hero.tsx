import Image from "next/image";
import { ArrowDown, Phone } from "lucide-react";
import { contact, doctor, hero } from "@/data/siteData";
import BookButton from "@/components/ui/BookButton";
import { stagger } from "@/components/ui/Typography";

export default function Hero() {
  const [chipA, chipB] = hero.chips;
  const ChipAIcon = chipA.icon;
  const ChipBIcon = chipB.icon;

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      {/* Static warm radial wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 65% at 78% 55%, #F7ECE9 0%, rgba(247,236,233,0.6) 45%, rgba(250,246,241,0) 75%), radial-gradient(40% 40% at 8% 10%, rgba(200,138,46,0.07) 0%, rgba(250,246,241,0) 70%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-10 px-5 sm:px-8 lg:min-h-[min(820px,calc(100svh-var(--nav-h)-96px))] lg:grid-cols-12">
        {/* ── Copy ── */}
        <div className="flex flex-col justify-center pb-10 pt-8 sm:pt-14 lg:col-span-7 lg:py-20 xl:pr-6">
          <div className="hero-enter" style={stagger(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-warmwhite/80 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-deep sm:text-xs">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden />
              {doctor.tagline}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="hero-enter mt-5 font-serif text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.015em] text-ink sm:mt-6 sm:text-6xl lg:text-[4.1rem] xl:text-[4.6rem]"
            style={stagger(1)}
          >
            {hero.headlineLead}{" "}
            <span className="italic text-burgundy">{hero.headlineAccent}</span> {hero.headlineTail}
          </h1>

          <p
            className="hero-enter mt-5 max-w-xl text-[1.02rem] leading-relaxed text-muted sm:mt-6 sm:text-lg"
            style={stagger(2)}
          >
            {hero.intro}
          </p>

          <div className="hero-enter mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center" style={stagger(3)}>
            <BookButton className="w-full sm:w-auto">{hero.primaryCta}</BookButton>
            <a href="#services" className="btn btn-secondary w-full sm:w-auto">
              <span>{hero.secondaryCta}</span>
              <ArrowDown className="btn-icon size-4" aria-hidden />
            </a>
          </div>

          <p className="hero-enter mt-6 flex items-center gap-2 text-sm text-muted" style={stagger(4)}>
            <Phone className="size-4 text-gold" aria-hidden />
            Prefer to talk?{" "}
            <a href={`tel:${contact.phoneHref}`} className="font-semibold text-ink underline decoration-gold/50 underline-offset-4">
              {contact.phone}
            </a>
          </p>
        </div>

        {/* ── Portrait (bottom-anchored) ── */}
        <div className="relative flex items-end justify-center lg:col-span-5 lg:self-end">
          <div className="relative">
            {/* Blush arch + gold outline arch behind portrait */}
            <div aria-hidden className="fade-enter absolute bottom-0 left-[9%] right-[7%] top-[11%] rounded-t-full bg-blush" />
            <div
              aria-hidden
              className="fade-enter absolute bottom-0 left-[4%] right-[12%] top-[6%] rounded-t-full border border-b-0 border-gold/45"
            />
            <svg
              aria-hidden
              viewBox="0 0 120 160"
              className="fade-enter absolute -left-2 bottom-[14%] w-[22%] text-gold/60 sm:-left-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            >
              <path d="M60 158 C58 120 52 80 30 40" />
              <path d="M56 120 C40 112 26 100 20 82 C36 86 50 98 56 120Z" />
              <path d="M50 92 C62 82 70 68 72 52 C60 60 52 74 50 92Z" />
              <path d="M40 64 C28 58 20 46 18 32 C30 38 38 50 40 64Z" />
            </svg>

            <Image
              src={doctor.portrait.src}
              alt={doctor.portrait.alt}
              width={doctor.portrait.width}
              height={doctor.portrait.height}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 520px, (min-width: 640px) 400px, 90vw"
              className="hero-portrait-enter relative block h-auto max-h-[420px] w-auto max-w-full object-contain object-bottom sm:max-h-[480px] lg:max-h-[min(640px,calc(100svh-var(--nav-h)-60px))]"
            />

            {/* Floating info chips — positioned clear of face, stethoscope and arms */}
            <div
              className="hero-enter absolute left-0 top-[2%] flex items-center gap-2.5 rounded-2xl border border-line bg-warmwhite/95 py-2 pl-2 pr-3.5 shadow-[0_14px_34px_-18px_rgba(31,26,28,0.35)] sm:-left-24 sm:top-[22%] lg:-left-12 lg:top-[24%]"
              style={stagger(5)}
            >
              <span className="grid size-8 place-items-center rounded-xl bg-blush text-burgundy sm:size-9">
                <ChipAIcon className="size-4" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.78rem] font-semibold text-ink sm:text-sm">{chipA.title}</span>
                <span className="hidden text-xs text-muted sm:block">{chipA.subtitle}</span>
              </span>
            </div>

            <div
              className="hero-enter absolute bottom-[5%] right-0 flex items-center gap-2.5 rounded-2xl border border-line bg-warmwhite/95 py-2 pl-2 pr-3.5 shadow-[0_14px_34px_-18px_rgba(31,26,28,0.35)] sm:-right-16 sm:bottom-[8%] lg:-right-6 lg:bottom-[9%]"
              style={stagger(6)}
            >
              <span className="grid size-8 place-items-center rounded-xl bg-gold/15 text-gold-deep sm:size-9">
                <ChipBIcon className="size-4" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.78rem] font-semibold text-ink sm:text-sm">{chipB.title}</span>
                <span className="hidden text-xs text-muted sm:block">{chipB.subtitle}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
