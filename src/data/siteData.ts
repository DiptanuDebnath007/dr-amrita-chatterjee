/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE DATA — Dr. Amrita Chatterjee
 * ─────────────────────────────────────────────────────────────────────────────
 *  This is the ONLY file you need to edit to update the website's content.
 *
 *  Anything wrapped in square brackets — e.g. "[Add Medical Degree]" — is an
 *  editable PLACEHOLDER. Replace each one with verified information supplied
 *  by Dr. Chatterjee. Nothing in square brackets is real data.
 *
 *  Please do not publish invented degrees, registration numbers, hospital
 *  names, addresses or patient reviews.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  ClipboardList,
  FileSearch,
  HeartHandshake,
  HeartPulse,
  MonitorSmartphone,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";

/* ───────────────────────────── Types ───────────────────────────── */

export type ConsultationMode = "In-Clinic" | "Online";

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface Highlight {
  icon: LucideIcon;
  value: string;
  label: string;
}

export interface Qualification {
  title: string;
  institution: string;
  year: string;
}

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Timing {
  days: string;
  hours: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  context: string;
}

export interface Faq {
  question: string;
  answer: string;
}

/* ───────────────────────────── Doctor ───────────────────────────── */

export const doctor = {
  name: "Dr. Amrita Chatterjee",
  firstName: "Amrita",
  /** Short specialty line shown in the hero eyebrow badge. */
  tagline: "[Specialty / Practice Tagline]",
  specialty: "[Add Medical Specialty]",
  credentialsShort: "[Degrees, e.g. as per registration]",
  registrationNumber: "[Medical Council Reg. No. XXXXX]",
  portrait: {
    src: "/images/dr-amrita-chatterjee.png",
    /** Intrinsic pixel size of the official portrait — keep in sync with the file. */
    width: 1598,
    height: 2000,
    alt: "Portrait of Dr. Amrita Chatterjee in a white coat with a stethoscope, smiling with arms crossed",
  },
} as const;

/* ───────────────────────────── SEO ───────────────────────────── */

export const seo = {
  title: "Dr. Amrita Chatterjee — Consultations In-Clinic & Online",
  description:
    "Warm, unhurried and evidence-based medical care with Dr. Amrita Chatterjee. Book an in-clinic visit or an online consultation.",
} as const;

/* ───────────────────────────── Navigation ───────────────────────────── */

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Areas of Care", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Consult", href: "#consult" },
  { label: "FAQ", href: "#faq" },
];

/* ───────────────────────────── Hero ───────────────────────────── */

export const hero = {
  headlineLead: "Unhurried, thoughtful care",
  headlineAccent: "for every chapter",
  headlineTail: "of your health.",
  intro:
    "Hello, I'm Dr. Amrita Chatterjee. I believe good medicine begins with listening — understanding your story, explaining things clearly, and building a care plan that genuinely fits your life.",
  primaryCta: "Book a Consultation",
  secondaryCta: "Explore Services",
  chips: [
    { icon: HeartHandshake, title: "Compassionate Care", subtitle: "Patient-first, always" },
    { icon: ShieldCheck, title: "[Credentials Placeholder]", subtitle: "[Reg. / Board Certification]" },
  ],
} as const;

/* ───────────────────────────── Trust strip ───────────────────────────── */

export const highlights: Highlight[] = [
  { icon: CalendarCheck, value: "[X+ Years]", label: "Of Clinical Experience" },
  { icon: Stethoscope, value: "[Specialty Focus]", label: "Area of Expertise" },
  { icon: MonitorSmartphone, value: "In-Clinic & Online", label: "Consultation Modes" },
  { icon: HeartHandshake, value: "Patient-First", label: "Approach to Care" },
];

/* ───────────────────────────── About ───────────────────────────── */

export const about = {
  eyebrow: "About the Doctor",
  heading: "Medicine that listens first.",
  bio: [
    "Dr. Amrita Chatterjee is a [Add Medical Specialty] practising at [Clinic / Hospital Name, City]. [Add 1–2 sentences about her clinical background and areas of interest.]",
    "Her consultations are known for being calm and unhurried. She takes time to understand each patient's history, explains every finding in plain language, and partners with families on decisions — so that you leave with clarity, not more questions.",
  ],
  philosophy:
    "“Every patient deserves to feel heard. When people understand their health, they make confident decisions about it.”",
  philosophyAttribution: "— Dr. Amrita Chatterjee [Confirm or edit quote]",
  qualificationsHeading: "Qualifications & Training",
  qualifications: [
    { title: "[Add Medical Degree]", institution: "[Medical College / University, City]", year: "[Year]" },
    { title: "[Add Postgraduate Degree / Specialisation]", institution: "[Institution, City]", year: "[Year]" },
    { title: "[Add Fellowship / Advanced Training]", institution: "[Institution, City]", year: "[Year]" },
    { title: "[Add Professional Membership]", institution: "[Medical Association / Council]", year: "[Year]" },
  ] satisfies Qualification[],
} as const;

/* ───────────────────────────── Services ─────────────────────────────
 * Specialty-neutral defaults — replace with Dr. Chatterjee's actual services.
 * The `title` is also used as an option in the booking form's reason dropdown.
 */

export const servicesSection = {
  eyebrow: "Areas of Care",
  heading: "Care shaped around you.",
  intro:
    "From a first conversation to long-term follow-up, every consultation is personal, clear and grounded in evidence.",
} as const;

export const services: Service[] = [
  {
    id: "primary-specialty",
    icon: HeartPulse,
    title: "[Primary Specialty Care]",
    description: "[Describe the main condition or area Dr. Chatterjee treats, in one or two patient-friendly sentences.]",
  },
  {
    id: "general-consultation",
    icon: Stethoscope,
    title: "General Consultation",
    description: "A thorough first visit to understand your symptoms, history and concerns — with time for every question.",
  },
  {
    id: "follow-up",
    icon: ClipboardList,
    title: "Follow-up & Ongoing Care",
    description: "Regular reviews to track progress, adjust treatment and keep your care plan working for you.",
  },
  {
    id: "preventive",
    icon: ShieldCheck,
    title: "Preventive Health Guidance",
    description: "Practical advice on screening, lifestyle and early prevention, tailored to your age and history.",
  },
  {
    id: "report-review",
    icon: FileSearch,
    title: "Report Review & Guidance",
    description: "Bring your test results and prescriptions — get a clear explanation of what they mean and what comes next.",
  },
  {
    id: "tele-consultation",
    icon: Video,
    title: "Online Tele-Consultation",
    description: "Consult from home over a secure video call — ideal for follow-ups, report discussions and advice.",
  },
];

/* ───────────────────────────── Approach ───────────────────────────── */

export const approach = {
  eyebrow: "How Consultations Work",
  heading: "A calm, clear path to feeling better.",
  steps: [
    {
      number: "01",
      title: "Unhurried Listening",
      description: "We begin with your story — symptoms, history, worries and goals — without rushing.",
    },
    {
      number: "02",
      title: "Clear Diagnosis",
      description: "A careful examination and, only where needed, investigations — explained in plain language.",
    },
    {
      number: "03",
      title: "Personalized Care Plan",
      description: "A practical plan built around your life, with clear next steps and follow-up support.",
    },
  ] satisfies ProcessStep[],
} as const;

/* ───────────────────────────── Contact & Clinic ───────────────────────────── */

export const contact = {
  phone: "[+91 XXXXX XXXXX]",
  /** Digits-only version used for tel: links, e.g. "+919876543210". */
  phoneHref: "[+91XXXXXXXXXX]",
  email: "[clinic@example.com]",
  whatsapp: "[+91 XXXXX XXXXX]",
} as const;

export const clinic = {
  eyebrow: "Consultation & Clinic Details",
  heading: "Visit in person, or consult from home.",
  inClinic: {
    title: "In-Clinic Consultation",
    name: "[Clinic Name]",
    address: "[Clinic Address, Area, City – PIN]",
    /** Optional: paste a Google Maps share link. If empty, a search link is built from `address`. */
    mapsUrl: "",
    timings: [
      { days: "[Mon – Fri]", hours: "[10:00 AM – 1:00 PM]" },
      { days: "[Mon – Fri]", hours: "[5:00 PM – 8:00 PM]" },
      { days: "[Saturday]", hours: "[10:00 AM – 2:00 PM]" },
      { days: "Sunday", hours: "[Closed / By appointment]" },
    ] satisfies Timing[],
    note: "Please arrive 10 minutes early and bring any previous reports or prescriptions.",
  },
  online: {
    title: "Online / Tele-Consultation",
    availability: "[Mon – Sat, 7:00 PM – 9:00 PM]",
    platform: "[Secure video call — e.g. Google Meet / WhatsApp]",
    steps: [
      "Request a slot using the form below.",
      "Receive a confirmation and video link from the clinic.",
      "Keep your reports handy and join at your scheduled time.",
    ],
    note: "Online consultations are not suitable for emergencies. In an emergency, please visit the nearest hospital.",
  },
} as const;

/* ───────────────────────────── Testimonials ───────────────────────────── */

export const testimonialsSection = {
  eyebrow: "Patient Stories",
  heading: "Words from the people we care for.",
  note: "Placeholder quotes — replace only with genuine testimonials shared with patient consent.",
} as const;

export const testimonials: Testimonial[] = [
  {
    quote: "[Placeholder testimonial — add a genuine patient quote here, shared with written consent.]",
    author: "[Patient Initials]",
    context: "[Area of Care · City]",
  },
  {
    quote: "[Placeholder testimonial — describe the patient's experience in their own words.]",
    author: "[Patient Initials]",
    context: "[Area of Care · City]",
  },
  {
    quote: "[Placeholder testimonial — keep it short, honest and free of medical claims.]",
    author: "[Patient Initials]",
    context: "[Area of Care · City]",
  },
];

/* ───────────────────────────── FAQ ───────────────────────────── */

export const faqSection = {
  eyebrow: "Questions, Answered",
  heading: "Before your visit.",
} as const;

export const faqs: Faq[] = [
  {
    question: "How do I book a consultation?",
    answer:
      "Use any “Book Consultation” button on this page to send a request with your preferred mode, date and time. The clinic will contact you to confirm your appointment. You can also call the clinic directly.",
  },
  {
    question: "What should I bring to my first appointment?",
    answer:
      "Please bring any previous medical reports, prescriptions, a list of current medicines and a valid photo ID. Writing down your symptoms and questions beforehand also helps.",
  },
  {
    question: "Do you offer online consultations?",
    answer:
      "Yes. Online video consultations are available for follow-ups, report reviews and general advice. Some conditions may still require an in-person examination.",
  },
  {
    question: "How long does a consultation usually take?",
    answer:
      "A first consultation typically takes [XX] minutes, and follow-ups around [XX] minutes. Consultations are never rushed — there is time for your questions.",
  },
  {
    question: "What are the consultation fees?",
    answer: "[Add consultation fee details for in-clinic and online visits, and accepted payment methods.]",
  },
  {
    question: "What should I do in a medical emergency?",
    answer:
      "Please do not wait for an appointment or use the online form in an emergency. Call your local emergency number or go to the nearest hospital immediately.",
  },
];

/* ───────────────────────────── Closing CTA ───────────────────────────── */

export const closingCta = {
  eyebrow: "Your health, in good hands",
  heading: "Let's take the next step together.",
  body: "Whether it's a new concern or ongoing care, book a visit and get the time and attention you deserve.",
  button: "Schedule Your Visit",
} as const;

/* ───────────────────────────── Booking form ───────────────────────────── */

export const booking = {
  heading: "Book a Consultation",
  subheading: "Share a few details and the clinic will reach out to confirm your appointment.",
  generalReason: "General Consultation",
  otherReason: "Other / Not sure",
  timeSlots: ["Morning (10 AM – 1 PM)", "Afternoon (1 PM – 5 PM)", "Evening (5 PM – 8 PM)"],
  successHeading: "Request received",
  successBody:
    "Thank you. The clinic will contact you shortly to confirm your appointment time. For urgent concerns, please call the clinic directly.",
  privacyNote: "Your details are used only to arrange your appointment.",
} as const;

/* ───────────────────────────── Footer ───────────────────────────── */

export const footer = {
  blurb: "Warm, unhurried and evidence-based care — in-clinic and online.",
  disclaimer:
    "Information on this website is for general awareness and does not replace an in-person medical consultation.",
} as const;
