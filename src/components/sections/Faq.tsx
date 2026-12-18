"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { faqSection, faqs } from "@/data/siteData";
import BookButton from "@/components/ui/BookButton";
import { SectionHeading, stagger } from "@/components/ui/Typography";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative bg-blush/55 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <SectionHeading id="faq-heading" eyebrow={faqSection.eyebrow} title={faqSection.heading} />
            <p data-reveal style={stagger(2)} className="mt-5 text-muted">
              Can&apos;t find what you&apos;re looking for? Send a request and the clinic will get back to you.
            </p>
            <div data-reveal style={stagger(3)} className="mt-7">
              <BookButton variant="secondary">Ask During a Consultation</BookButton>
            </div>
          </div>
        </div>

        <ul className="divide-y divide-line rounded-[24px] border border-line bg-warmwhite px-5 sm:px-8 lg:col-span-8">
          {faqs.map((f, i) => {
            const open = openIndex === i;
            const btnId = `${uid}-q-${i}`;
            const panelId = `${uid}-a-${i}`;
            return (
              <li key={i} data-open={open} data-reveal style={stagger(i)}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 rounded-lg py-6 text-left"
                  >
                    <span className="font-serif text-[1.3rem] font-semibold leading-snug text-ink sm:text-[1.45rem]">
                      {f.question}
                    </span>
                    <span
                      className={`press grid size-10 shrink-0 place-items-center rounded-full border ${
                        open ? "border-burgundy bg-burgundy text-ivory" : "border-line bg-ivory text-burgundy"
                      }`}
                    >
                      <Plus className="accordion-icon size-[18px]" aria-hidden />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="accordion-panel" inert={!open}>
                  <div>
                    <p className="max-w-2xl pb-6 pr-12 text-[0.98rem] leading-relaxed text-muted">{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
