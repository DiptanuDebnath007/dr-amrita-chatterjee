import { highlights } from "@/data/siteData";
import { stagger } from "@/components/ui/Typography";

export default function TrustStrip() {
  return (
    <section aria-label="Practice highlights" className="relative z-10 border-y border-line bg-warmwhite">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {highlights.map(({ icon: Icon, value, label }, i) => (
          <li
            key={label}
            data-reveal
            style={stagger(i)}
            className={`flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:gap-4 sm:py-8 ${
              i % 2 === 1 ? "border-l border-line pl-5 sm:pl-8" : "pr-4"
            } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l lg:pl-8" : ""
            } ${i < 3 ? "lg:pr-6" : ""}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-ivory text-gold">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block font-serif text-xl font-semibold leading-tight text-ink sm:text-[1.4rem]">
                {value}
              </span>
              <span className="mt-0.5 block text-[0.8rem] text-muted sm:text-sm">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
