import { services, servicesSection } from "@/data/siteData";
import BookButton from "@/components/ui/BookButton";
import { SectionHeading, stagger } from "@/components/ui/Typography";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative bg-blush/55 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-heading"
            eyebrow={servicesSection.eyebrow}
            title={servicesSection.heading}
            intro={servicesSection.intro}
          />
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map(({ id, icon: Icon, title, description }, i) => (
            <li key={id} data-reveal style={stagger(i % 3)}>
              <article className="lift-card group flex h-full flex-col rounded-[22px] border border-line bg-warmwhite p-7 shadow-[0_1px_0_rgba(31,26,28,0.03)] sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-blush text-burgundy">
                    <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="font-serif text-lg font-medium text-gold">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-serif text-[1.65rem] font-semibold leading-tight text-ink">{title}</h3>
                <p className="mt-3 flex-1 text-[0.97rem] leading-relaxed text-muted">{description}</p>
                <div className="mt-6 border-t border-line pt-5">
                  <BookButton variant="link" preset={{ reason: title, mode: id === "tele-consultation" ? "Online" : undefined }}>
                    Book for this
                  </BookButton>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
