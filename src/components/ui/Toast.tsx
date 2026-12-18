"use client";

import { CheckCircle2 } from "lucide-react";

export default function Toast({ message, show }: { message: string; show: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-show={show}
      className="toast pointer-events-none fixed bottom-6 left-1/2 z-[70] flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-sm font-medium text-ivory shadow-[0_18px_40px_-18px_rgba(31,26,28,0.7)]"
    >
      <CheckCircle2 className="size-4 shrink-0 text-gold" aria-hidden />
      <span className="truncate">{message}</span>
    </div>
  );
}
