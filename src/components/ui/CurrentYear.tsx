"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Renders the current year on the client without touching `Date` during prerender. */
export default function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => "",
  );
  return <>{year}</>;
}
