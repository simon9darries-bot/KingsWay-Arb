import { cn } from "../utils/cn";

interface LogoProps {
  variant?: "full" | "compact";
  size?: "md" | "sm";
  dark?: boolean;
  className?: string;
}

export function Logo({ variant = "full", size = "md", dark = false, className }: LogoProps) {
  const sm = size === "sm";
  return (
    <div
      className={cn(
        "flex select-none flex-col items-center leading-none",
        dark ? "text-white" : "text-ink-900",
        className,
      )}
    >
      {/* Wire-dome: ellipses are centred below the viewBox so only the upper arcs show. */}
      <svg
        viewBox="0 0 120 54"
        style={{ width: sm ? 104 : 130 }}
        fill="none"
        stroke="currentColor"
        strokeWidth={sm ? 1 : 0.9}
        aria-hidden="true"
        className={sm ? "-mb-5" : "-mb-[24px]"}
      >
        <ellipse cx="60" cy="66" rx="56" ry="62" />
        <ellipse cx="60" cy="66" rx="56" ry="48" />
        <ellipse cx="60" cy="66" rx="56" ry="34" />
        <ellipse cx="60" cy="66" rx="56" ry="20" />
        <ellipse cx="60" cy="66" rx="56" ry="8" />
        <ellipse cx="60" cy="66" rx="40" ry="62" />
        <ellipse cx="60" cy="66" rx="24" ry="62" />
        <ellipse cx="60" cy="66" rx="10" ry="62" />
        <ellipse cx="60" cy="36" rx="58" ry="10" transform="rotate(-12 60 36)" />
      </svg>
      <span
        className={cn(
          "inline-block font-sans font-black italic leading-none tracking-[-0.03em]",
          sm ? "text-[22px]" : "text-[27px]",
        )}
        style={{ transform: "scaleX(0.88)" }}
      >
        KINGSWAY
      </span>
      {variant === "full" && (
        <span
          className={cn(
            "font-sans font-bold uppercase tracking-[0.02em]",
            sm ? "mt-2.5 text-[11px]" : "mt-[18px] text-[13px]",
            dark ? "text-ks-300" : "text-ks-600",
          )}
        >
          Arbitrage Intelligence
        </span>
      )}
    </div>
  );
}
