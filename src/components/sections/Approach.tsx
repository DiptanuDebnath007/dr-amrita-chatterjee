import { approach } from "@/data/siteData";
import { SectionHeading, stagger } from "@/components/ui/Typography";

export default function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="approach-heading" eyebrow={approach.eyebrow} title={approach.heading} align="center" />

        <ol className="relative mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-3 md:gap-8 lg:gap-12">
          {/* connecting hairline (desktop) */}
          <span aria-hidden className="absolute left-[16%] right-[16%] top-[2.1rem] hidden h-px bg-line md:block" />
          {approach.steps.map((step, i) => (
            <li
              key={step.number}
              data-reveal
              style={stagger(i)}
              className="relative flex gap-6 md:flex-col md:items-center md:gap-0 md:text-center"
            >
              {/* vertical connector (mobile) */}
              {i < approach.steps.length - 1 ? (
                <span aria-hidden className="absolute bottom-[-2.5rem] left-[2.1rem] top-[4.5rem] w-px bg-line md:hidden" />
              ) : null}
              <span className="relative grid size-[4.25rem] shrink-0 place-items-center rounded-full border border-gold/40 bg-ivory font-serif text-[1.9rem] font-medium text-gold">
                {step.number}
              </span>
              <div className="md:mt-7">
                <h3 className="font-serif text-[1.7rem] font-semibold leading-tight text-ink">{step.title}</h3>
                <p className="mt-2.5 max-w-xs text-[0.98rem] leading-relaxed text-muted md:mx-auto">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
