import { closingCta } from "@/data/siteData";
import BookButton from "@/components/ui/BookButton";
import { Eyebrow, stagger } from "@/components/ui/Typography";

export default function ClosingCta() {
  return (
    <section aria-labelledby="cta-heading" className="px-3 py-3 sm:px-5 sm:py-5">
      <div className="relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-burgundy px-6 py-20 text-center sm:rounded-[36px] sm:px-10 sm:py-28">
        {/* Organic line art */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-gold/25"
          viewBox="0 0 1200 500"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M-40 420 C 180 300, 320 520, 560 380 S 940 200, 1240 330" />
          <path d="M-40 460 C 200 350, 340 560, 600 420 S 980 250, 1240 380" opacity="0.6" />
          <path d="M1040 -20 C 980 80, 1000 180, 1100 230 S 1260 300, 1240 420" opacity="0.7" />
          <circle cx="160" cy="110" r="70" opacity="0.5" />
          <circle cx="160" cy="110" r="110" opacity="0.3" />
          <path d="M1010 120 c -30 -10 -48 -32 -52 -60 c 28 6 46 28 52 60 z M1010 120 c 26 -16 38 -40 36 -68 c -24 12 -36 36 -36 68 z M1010 120 v 70" opacity="0.8" />
        </svg>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "radial-gradient(60% 80% at 50% 0%, rgba(200,138,46,0.18), rgba(109,29,52,0) 70%)" }}
        />

        <div className="mx-auto max-w-3xl">
          <div data-reveal style={stagger(0)}>
            <Eyebrow light>{closingCta.eyebrow}</Eyebrow>
          </div>
          <h2
            id="cta-heading"
            data-reveal
            style={stagger(1)}
            className="mt-5 font-serif text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.01em] text-ivory sm:text-6xl lg:text-[4.2rem]"
          >
            {closingCta.heading}
          </h2>
          <p data-reveal style={stagger(2)} className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ivory/80">
            {closingCta.body}
          </p>
          <div data-reveal style={stagger(3)} className="mt-10">
            <BookButton variant="ivory" className="min-h-[54px] px-8 text-base">
              {closingCta.button}
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}
