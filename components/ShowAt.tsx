"use client";

import { ReactNode, useSyncExternalStore } from "react";

export type Viewport = "mobile" | "tablet" | "desktop";

// Same breakpoints as the Tailwind classes on the variant wrappers:
// mobile < 640px (sm), tablet 640-1023px, desktop >= 1024px.
const SM = "(min-width: 640px)";
const LG = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(SM), window.matchMedia(LG)];
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}

function getSnapshot(): Viewport {
  if (window.matchMedia(LG).matches) return "desktop";
  if (window.matchMedia(SM).matches) return "tablet";
  return "mobile";
}

// null on the server and during hydration: every variant is in the HTML.
function getServerSnapshot(): Viewport | null {
  return null;
}

/** Current viewport bucket; null on the server and during hydration. */
export function useViewport() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * The page ships a mobile, tablet and desktop layout of each section, and CSS
 * hides all but one. The server HTML keeps all of them (first paint, no-JS
 * visitors and crawlers are unaffected), but once hydrated only the variant for
 * the current viewport stays mounted, so the live DOM carries one layout
 * instead of two or three. The wrapped markup and its classes are unchanged.
 */
export default function ShowAt({
  at,
  children,
}: {
  at: readonly Viewport[];
  children: ReactNode;
}) {
  const viewport = useViewport();
  if (viewport && !at.includes(viewport)) return null;
  return children;
}
