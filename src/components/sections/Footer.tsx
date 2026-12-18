import { Mail, MapPin, Phone } from "lucide-react";
import { clinic, contact, doctor, footer, navLinks } from "@/data/siteData";
import CurrentYear from "@/components/ui/CurrentYear";

export default function Footer() {
  return (
    <footer className="pt-16 sm:pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-[1.9rem] font-semibold leading-none text-ink">
            Dr. Amrita <span className="italic text-burgundy">Chatterjee</span>
          </p>
          <p className="mt-2 text-sm font-medium text-gold-deep">{doctor.specialty}</p>
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted">{footer.blurb}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">Quick Links</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link text-[0.95rem] text-muted hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink">Contact</p>
          <ul className="mt-5 space-y-3.5 text-[0.95rem] text-muted">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>
                {clinic.inClinic.name}, {clinic.inClinic.address}
              </span>
            </li>
            <li>
              <a href={`tel:${contact.phoneHref}`} className="press inline-flex gap-3 hover:text-ink">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="press inline-flex gap-3 hover:text-ink">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <div className="rounded-2xl border border-line bg-blush/60 px-5 py-4 text-sm leading-relaxed text-muted">
          <span className="font-semibold text-ink">Medical disclaimer: </span>
          {footer.disclaimer}
        </div>
        <div className="flex flex-col gap-2 border-t border-line py-7 mt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {doctor.name}. All rights reserved.
          </p>
          <p>{doctor.registrationNumber}</p>
        </div>
      </div>
    </footer>
  );
}
