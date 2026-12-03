import { useId, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../utils/cn";
import { CoinIcon } from "./icons";
import { EXCHANGE_MAP, type CoinKind, type Risk } from "../data/market";
import { fmtPct } from "../lib/format";

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
};

export function PrimaryButton({ className, children, size = "md", arrow = true, ...rest }: BtnProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-ks-600 font-semibold text-white shadow-button transition-all duration-200 hover:-translate-y-px hover:bg-ks-700 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ks-300/60 disabled:cursor-not-allowed disabled:opacity-60",
        size === "sm" && "h-11 px-6 text-[16px]",
        size === "md" && "h-[52px] px-[34px] text-[18px]",
        size === "lg" && "h-14 px-9 text-[18px]",
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.4} />}
    </button>
  );
}

export function SecondaryButton({
  className,
  children,
  size = "md",
  dark = false,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { size?: "sm" | "md" | "lg"; dark?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ks-300/60",
        dark
          ? "border border-white/25 bg-white/5 text-white hover:bg-white/10"
          : "border border-slate-300 bg-white text-ink-900 hover:border-ks-300 hover:text-ks-600",
        size === "sm" && "h-11 px-6 text-[15px]",
        size === "md" && "h-[52px] px-8 text-[17px]",
        size === "lg" && "h-14 px-9 text-[18px]",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function LiveDot({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-green-500 animate-pulse-dot", className)}
      aria-hidden="true"
    />
  );
}

export function ChangeBadge({
  value,
  className,
  size = "sm",
  digits = 2,
}: {
  value: number;
  className?: string;
  size?: "sm" | "md";
  digits?: number;
}) {
  const up = value >= 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-semibold tabular-nums",
        up ? "text-green-600" : "text-red-500",
        size === "sm" ? "text-[14px]" : "text-[16px]",
        className,
      )}
    >
      <span className="text-[0.7em]">{up ? "▲" : "▼"}</span>
      {fmtPct(value, digits)}
    </span>
  );
}

export function ExchangeMark({ id, size = 28 }: { id: string; size?: number }) {
  const ex = EXCHANGE_MAP[id];
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-mist-100 font-bold text-ink-900"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      aria-hidden="true"
    >
      {ex?.short ?? "?"}
    </span>
  );
}

export function CoinIconBadge({ kind, symbol, size = 32 }: { kind: CoinKind; symbol: string; size?: number }) {
  return <CoinIcon kind={kind} symbol={symbol} size={size} />;
}

export function Sparkline({
  data,
  className,
  stroke = "#1654c9",
  fill = true,
}: {
  data: number[];
  className?: string;
  stroke?: string;
  fill?: boolean;
}) {
  const id = "sp" + useId().replace(/[^a-zA-Z0-9]/g, "");
  if (!data || data.length < 2) return null;
  const W = 120;
  const H = 48;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * W, 4 + (1 - (v - min) / range) * (H - 8)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={area} fill={`url(#${id})`} />}
      <path
        d={line}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function SectionHeading({
  title,
  description,
  eyebrow,
  right,
  className,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-[680px]">
        <div className="h-[3px] w-[56px] bg-ks-500" />
        {eyebrow && (
          <div className="mt-5 text-[13px] font-bold uppercase tracking-[0.12em] text-ks-600">{eyebrow}</div>
        )}
        <h2 className="mt-5 font-serif text-[34px] font-bold leading-[1.1] text-ink-900 lg:text-[42px]">{title}</h2>
        {description && <p className="mt-3 text-[16px] leading-[1.6] text-ink-500 lg:text-[17px]">{description}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  className,
  dark = false,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "inline-flex rounded-full border p-1",
        dark ? "border-white/15 bg-white/5" : "border-slate-200 bg-mist-100",
        className,
      )}
      role="tablist"
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors duration-200",
              active
                ? dark
                  ? "bg-white text-navy-900"
                  : "bg-ks-600 text-white shadow-sm"
                : dark
                  ? "text-slate-300 hover:text-white"
                  : "text-ink-700 hover:text-ks-600",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

const RISK_STYLES: Record<Risk, string> = {
  Low: "bg-green-50 text-green-700 ring-green-200",
  Medium: "bg-amber-50 text-amber-700 ring-amber-200",
  High: "bg-red-50 text-red-700 ring-red-200",
};

export function RiskBadge({ risk, className }: { risk: Risk; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ring-1 ring-inset",
        RISK_STYLES[risk],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {risk} risk
    </span>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-ink-700"
    >
      <span
        className={cn(
          "relative h-6 w-11 rounded-full transition-colors duration-200",
          checked ? "bg-ks-600" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200",
            checked ? "translate-x-[22px]" : "translate-x-0.5",
          )}
        />
      </span>
      {label}
    </button>
  );
}
