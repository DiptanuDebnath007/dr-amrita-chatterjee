"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { ConsultationMode } from "@/data/siteData";
import BookingModal from "@/components/BookingModal";
import Toast from "@/components/ui/Toast";

export interface BookingPreset {
  reason?: string;
  mode?: ConsultationMode;
}

interface SiteContextValue {
  openBooking: (preset?: BookingPreset) => void;
  closeBooking: () => void;
  showToast: (message: string) => void;
  copyToClipboard: (text: string, label: string) => Promise<void>;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export default function SiteProvider({ children }: { children: ReactNode }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preset, setPreset] = useState<BookingPreset>({});
  const [presetKey, setPresetKey] = useState(0);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openBooking = useCallback((p: BookingPreset = {}) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setPreset(p);
    setPresetKey((k) => k + 1);
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    window.setTimeout(() => returnFocus.current?.focus({ preventScroll: true }), 50);
  }, []);

  const showToast = useCallback((message: string) => {
    window.clearTimeout(toastTimer.current);
    setToastMessage(message);
    setToastVisible(true);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), 2400);
  }, []);

  const copyToClipboard = useCallback(
    async (text: string, label: string) => {
      const ok = await writeClipboard(text);
      showToast(ok ? `${label} copied to clipboard` : `Couldn't copy — ${text}`);
    },
    [showToast],
  );

  const value = useMemo(
    () => ({ openBooking, closeBooking, showToast, copyToClipboard }),
    [openBooking, closeBooking, showToast, copyToClipboard],
  );

  return (
    <SiteContext.Provider value={value}>
      {children}
      <BookingModal open={bookingOpen} session={presetKey} preset={preset} onClose={closeBooking} />
      <Toast message={toastMessage} show={toastVisible} />
    </SiteContext.Provider>
  );
}
