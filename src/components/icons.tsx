import type { SVGProps } from "react";
import type { CoinKind } from "../data/market";

type IconProps = SVGProps<SVGSVGElement>;

export function IconBolt(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.6 2 4.6 13.6h6.1L9.6 22l9.8-12.4h-6.6l.8-7.6z" />
    </svg>
  );
}

export function IconChartUp(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <rect x="3" y="14.5" width="4.2" height="7" rx="0.8" fill="currentColor" />
      <rect x="9.9" y="10.5" width="4.2" height="11" rx="0.8" fill="currentColor" />
      <rect x="16.8" y="7" width="4.2" height="14.5" rx="0.8" fill="currentColor" />
      <path
        d="M3.5 9.8 9.6 4.6l4.1 3.4 6-5.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.9 2.6h4v4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconBars(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <rect x="3" y="14" width="4.5" height="7" rx="0.8" />
      <rect x="9.75" y="9" width="4.5" height="12" rx="0.8" />
      <rect x="16.5" y="3" width="4.5" height="18" rx="0.8" />
    </svg>
  );
}

export function IconChartFrame(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3.5" />
      <path d="M7 14l3.2-3.2 2.4 2.4L17 9.4" />
      <path d="M13.8 9.4H17v3.2" />
      <path d="M7.5 17.5v-1.6M11 17.5v-2.4M14.5 17.5v-1.2" />
    </svg>
  );
}

export function IconBarsArrow(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M3 9.5 9 4l4 3.5L21 2.5" />
      <path d="M16.5 2.5H21V7" />
      <rect x="3" y="14" width="4" height="7" rx="0.6" />
      <rect x="10" y="11.5" width="4" height="9.5" rx="0.6" />
      <rect x="17" y="8.5" width="4" height="12.5" rx="0.6" />
    </svg>
  );
}

export function IconShieldCheck(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 2.6 4.4 5.4v6c0 4.9 3.2 8.8 7.6 10.2 4.4-1.4 7.6-5.3 7.6-10.2v-6L12 2.6z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m8.6 11.6 2.4 2.4 4.6-4.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconGlobe(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9.2" />
      <ellipse cx="12" cy="12" rx="4" ry="9.2" />
      <path d="M2.8 12h18.4M4.3 7.3h15.4M4.3 16.7h15.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconCube(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 2.5 21 7.3v9.4l-9 4.8-9-4.8V7.3l9-4.8z" />
      <path d="M3 7.3l9 4.8 9-4.8M12 12.1v9.4" />
    </svg>
  );
}

export function IconTarget(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" />
    </svg>
  );
}

export function CoinIcon({ kind, symbol, size = 36 }: { kind: CoinKind; symbol: string; size?: number }) {
  if (kind === "btc") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <circle cx="20" cy="20" r="20" fill="#111827" />
        <text x="20" y="26.5" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="20" fill="#fff">
          B
        </text>
        <rect x="14.6" y="8" width="1.7" height="3.2" rx="0.6" fill="#fff" />
        <rect x="17.4" y="8" width="1.7" height="3.2" rx="0.6" fill="#fff" />
        <rect x="14.6" y="29" width="1.7" height="3.2" rx="0.6" fill="#fff" />
        <rect x="17.4" y="29" width="1.7" height="3.2" rx="0.6" fill="#fff" />
      </svg>
    );
  }
  if (kind === "eth") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <path d="M20 5 10.5 20.4 20 26.2l9.5-5.8L20 5z" fill="#111827" />
        <path d="M20 28 10.5 22.2 20 35.5l9.5-13.3L20 28z" fill="#111827" opacity="0.72" />
        <path d="M20 5v21.2l9.5-5.8L20 5z" fill="#fff" opacity="0.18" />
      </svg>
    );
  }
  if (kind === "sol") {
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <g fill="#111827">
          <path d="M13 10.5h17l-4 4H9l4-4z" />
          <path d="M9 18h17l4 4H13l-4-4z" />
          <path d="M13 25.5h17l-4 4H9l4-4z" />
        </g>
      </svg>
    );
  }
  const fontSize = symbol.length >= 4 ? 11 : symbol.length === 3 ? 13 : 16;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <circle cx="20" cy="20" r="20" fill="#13213f" />
      <text
        x="20"
        y={20 + fontSize * 0.36}
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize={fontSize}
        fill="#fff"
        letterSpacing="0.4"
      >
        {symbol}
      </text>
    </svg>
  );
}
