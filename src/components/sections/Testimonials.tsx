import { Quote } from "lucide-react";
import { testimonials, testimonialsSection } from "@/data/siteData";
import { SectionHeading, stagger } from "@/components/ui/Typography";

export default function Testimonials() {
  return (
    <section id="stories" aria-labelledby="stories-heading" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="stories-heading" eyebrow={testimonialsSection.eyebrow} title={testimonialsSection.heading} />
        <p data-reveal style={stagger(2)} className="mt-4 inline-flex rounded-full border border-dashed border-gold/50 px-3.5 py-1.5 text-xs text-gold-deep">
          {testimonialsSection.note}
        </p>

        {/* Swipeable snap track on mobile, 3-column grid on desktop */}
        <ul
          aria-label="Patient testimonials"
          data-reveal
          style={stagger(1)}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
        >
          {testimonials.map((t, i) => (
            <li
              key={i}
              className="w-[84%] shrink-0 snap-start sm:w-[60%] md:w-auto"
            >
              <figure className="lift-card flex h-full flex-col rounded-[22px] border border-line bg-warmwhite p-7 sm:p-8">
                <Quote className="size-8 text-gold/70" strokeWidth={1.4} aria-hidden />
                <blockquote className="mt-5 flex-1 font-serif text-[1.35rem] font-medium italic leading-snug text-ink">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-blush font-serif text-base font-semibold text-burgundy" aria-hidden>
                    {t.author.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "P"}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-semibold text-ink">{t.author}</span>
                    <span className="block text-xs text-muted">{t.context}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
