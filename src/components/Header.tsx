import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LiveDot, PrimaryButton } from "./ui";
import { NAV_ITEMS, scrollToId } from "../lib/nav";
import { cn } from "../utils/cn";

interface HeaderProps {
  active: string;
  onGetStarted: () => void;
}

export function Header({ active, onGetStarted }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-300",
        scrolled && "shadow-[0_12px_30px_-18px_rgba(14,26,51,0.35)]",
      )}
    >
      <div className="relative mx-auto flex h-[76px] max-w-[1680px] items-center px-5 sm:px-8 lg:px-12 xl:h-[108px]">
        <button
          type="button"
          onClick={() => go("home")}
          aria-label="Kingsway — Arbitrage Intelligence"
          className="shrink-0 cursor-pointer self-stretch"
        >
          <span className="flex h-full items-center xl:hidden">
            <Logo variant="compact" size="sm" />
          </span>
          <span className="hidden h-full items-end pb-px xl:flex">
            <Logo />
          </span>
        </button>

        <div className="mx-10 hidden h-16 w-px self-center bg-slate-300 xl:block" />

        <nav className="ml-9 hidden items-center xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative cursor-pointer px-3 py-2.5 text-[15px] font-medium transition-colors duration-200 2xl:px-[22px] 2xl:text-[16px]",
                  isActive ? "text-white" : "text-ink-900 hover:text-ks-600",
                )}
              >
                {isActive && (
                  <span
                    className="absolute inset-y-0 -inset-x-2 rounded-full bg-ks-700 shadow-button 2xl:-inset-x-3.5"
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-5 sm:gap-6 xl:gap-9">
          <div className="hidden items-center gap-2 text-[16px] font-medium text-ink-900 xl:flex">
            <LiveDot /> Live
          </div>
          <PrimaryButton size="sm" onClick={onGetStarted} className="hidden sm:inline-flex">
            Get Started
          </PrimaryButton>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-ink-900 transition-colors hover:bg-mist-100 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-[265px] right-1/2 hidden h-[2px] bg-ks-600 xl:block" />
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 pb-5 pt-3 shadow-float xl:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className={cn(
                    "cursor-pointer rounded-xl px-4 py-3 text-left text-[16px] font-medium transition-colors",
                    isActive ? "bg-ks-700 text-white" : "text-ink-900 hover:bg-mist-100",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-[15px] font-medium text-ink-900">
              <LiveDot /> Live · 10 exchanges
            </div>
            <PrimaryButton
              size="sm"
              onClick={() => {
                setOpen(false);
                onGetStarted();
              }}
            >
              Get Started
            </PrimaryButton>
          </div>
        </div>
      )}
    </header>
  );
}
