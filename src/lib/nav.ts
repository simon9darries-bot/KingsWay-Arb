import { useEffect, useState } from "react";

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "markets", label: "Markets" },
  { id: "opportunities", label: "Opportunities" },
  { id: "universe", label: "Market Universe" },
  { id: "analytics", label: "Analytics" },
  { id: "about", label: "About" },
] as const;

export const NAV_IDS: readonly string[] = NAV_ITEMS.map((n) => n.id);

export const HEADER_OFFSET = 100;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top =
    id === "home"
      ? 0
      : el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 1;
  window.scrollTo({ top, behavior: "smooth" });
}

/** Tracks which section is currently in view (for the active nav pill). */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const marker = window.scrollY + HEADER_OFFSET + window.innerHeight * 0.35;
      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && ids.length) current = ids[ids.length - 1];
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [ids]);

  return active;
}

export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}
