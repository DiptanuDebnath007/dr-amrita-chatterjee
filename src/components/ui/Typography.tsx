import type { CSSProperties, ReactNode } from "react";

/** Inline style helper for stagger index used by CSS reveal/entrance animations. */
export function stagger(i: number): CSSProperties {
  return { ["--i" as string]: i } as CSSProperties;
}

export function Eyebrow({ children, className = "", light = false }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.2em] ${
        light ? "text-gold" : "text-gold-deep"
      } ${className}`}
    >
      <span className={`h-px w-7 ${light ? "bg-gold/70" : "bg-gold"}`} aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  id?: string;
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div data-reveal style={stagger(0)}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2
        id={id}
        data-reveal
        style={stagger(1)}
        className="mt-4 font-serif text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.4rem]"
      >
        {title}
      </h2>
      {intro ? (
        <p data-reveal style={stagger(2)} className="mt-5 text-[1.05rem] leading-relaxed text-muted">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
