"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { contact, doctor, navLinks } from "@/data/siteData";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useSite } from "@/components/providers/SiteProvider";
import BookButton from "@/components/ui/BookButton";
import { stagger } from "@/components/ui/Typography";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { openBooking } = useSite();

  // Scroll state via IntersectionObserver on a top sentinel — no scroll listener.
  useEffect(() => {
    const sentinel = document.getElementById("top-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  // Close drawer if viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => toggleRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  useFocusTrap(drawerRef, open, close);

  // Close the drawer first (releasing scroll lock), then scroll to the target.
  const handleNav = (e: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ block: "start" });
      history.replaceState(null, "", href);
    }, 30);
  };

  return (
    <>
      <header data-scrolled={scrolled} className="sticky top-0 z-50 h-[var(--nav-h)]">
        {/* Solid translucent ivory surface, faded in with opacity (no heavy blur). */}
        <div
          className="nav-surface absolute inset-0 border-b border-line bg-[rgba(250,246,241,0.96)] shadow-[0_10px_30px_-24px_rgba(31,26,28,0.35)]"
          aria-hidden
        />
        <nav
          aria-label="Primary"
          className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
        >
          <a href="#top" className="press group flex flex-col leading-none" aria-label={`${doctor.name} — home`}>
            <span className="font-serif text-[1.55rem] font-semibold tracking-[-0.01em] text-ink sm:text-[1.7rem]">
              Dr. Amrita <span className="italic text-burgundy">Chatterjee</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link text-[0.92rem] font-medium text-ink/80 hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <BookButton size="sm" className="hidden sm:inline-flex">
              Book Consultation
            </BookButton>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="press grid size-11 place-items-center rounded-full border border-line bg-warmwhite text-ink lg:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className="overlay fixed inset-0 z-[55] lg:hidden"
        data-open={open}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="overlay-backdrop absolute inset-0 bg-ink/40" onClick={close} aria-hidden />
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="drawer-panel absolute inset-y-0 right-0 flex w-[min(86vw,380px)] flex-col bg-ivory shadow-[-20px_0_60px_-30px_rgba(31,26,28,0.5)]"
        >
          <div className="flex h-[var(--nav-h)] items-center justify-between border-b border-line px-6">
            <span className="font-serif text-xl font-semibold text-ink">Menu</span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="press -mr-2 grid size-11 place-items-center rounded-full text-ink"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto px-6 py-4">
            {navLinks.map((l, i) => (
              <li key={l.href} className="drawer-item" style={stagger(i)}>
                <a
                  href={l.href}
                  onClick={(e) => handleNav(e, l.href)}
                  className="press flex items-center justify-between border-b border-line/80 py-4 font-serif text-[1.65rem] font-medium text-ink"
                >
                  {l.label}
                  <ArrowRight className="size-5 text-gold" aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          <div className="drawer-item space-y-3 border-t border-line px-6 py-6" style={stagger(navLinks.length)}>
            <button
              type="button"
              className="btn btn-primary w-full"
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
            >
              <span>Book Consultation</span>
              <ArrowRight className="btn-icon size-4" aria-hidden />
            </button>
            <a href={`tel:${contact.phoneHref}`} className="btn btn-secondary w-full">
              <Phone className="size-4" aria-hidden />
              <span>{contact.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
