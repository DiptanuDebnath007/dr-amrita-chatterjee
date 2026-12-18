"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Appears once the hero has scrolled out of view (IntersectionObserver, no scroll listener). */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      data-show={show}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      aria-label="Back to top"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="to-top fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-line bg-warmwhite text-burgundy shadow-[0_14px_34px_-14px_rgba(31,26,28,0.4)] sm:bottom-8 sm:right-8"
    >
      <ArrowUp className="size-5" aria-hidden />
    </button>
  );
}
