"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useSite, type BookingPreset } from "@/components/providers/SiteProvider";

interface Props {
  children: ReactNode;
  preset?: BookingPreset;
  variant?: "primary" | "secondary" | "ivory" | "link";
  size?: "md" | "sm";
  className?: string;
  showArrow?: boolean;
  onClick?: () => void;
}

/** Any button that opens the consultation modal. */
export default function BookButton({
  children,
  preset,
  variant = "primary",
  size = "md",
  className = "",
  showArrow = true,
  onClick,
}: Props) {
  const { openBooking } = useSite();
  const cls =
    variant === "link"
      ? `link-arrow ${className}`
      : `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;

  return (
    <button
      type="button"
      className={cls}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        openBooking(preset);
      }}
    >
      <span>{children}</span>
      {showArrow ? <ArrowRight className="btn-icon size-4" aria-hidden /> : null}
    </button>
  );
}
