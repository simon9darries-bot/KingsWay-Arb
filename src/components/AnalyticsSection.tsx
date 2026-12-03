import { useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Activity, BarChart3, Layers, Wallet } from "lucide-react";
import {
  EXCHANGES,
  TOTAL_VOLUME,
  USDT_PAIR_IDS,
  buildTicker,
  exchangePremium,
  mulberry32,
  type Opportunity,
  type Quote,
} from "../data/market";
import { fmtCompact, fmtPct, fmtUsd, mean } from "../lib/format";
import { cn } from "../utils/cn";
import { CoinIcon } from "./icons";
import { ChangeBadge, SectionHeading, Segmented, Sparkline } from "./ui";

type Range = "24H" | "7D" | "30D";
const RANGE_OPTIONS: { value: Range; label: string }[] = [
  { value: "24H", label: "24H" },
  { value: "7D", label: "7D" },
  { value: "30D", label: "30D" },
];

function genSeries(seed: number, n: number, start: number, drift: number, vol: number): number[] {
  const rnd = mulberry32(seed);
  const out: number[] = [start];
  let v = start;
  for (let i = 1; i < n; i++) {
    v = v * (1 + drift + (rnd() - 0.5) * vol);
    out.push(v);
  }
  return out;
}

const SERIES: Record<Range, number[]> = {
  "24H": genSeries(7, 48, 100, 0.0009, 0.014),
  "7D": genSeries(19, 56, 94, 0.0013, 0.018),
  "30D": genSeries(31, 60, 86, 0.0022, 0.022),
};

function labelFor(range: Range, i: number, n: number): string {
  const stepMin = range === "24H" ? 30 : range === "7D" ? 180 : 720;
  const d = new Date(Date.now() - (n - 1 - i) * stepMin * 60000);
  if (range === "24H") return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  if (range === "7D") {
    return `${d.toLocaleDateString("en-GB", { weekday: "short" })} ${d.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function IndexChart({ data, labels }: { data: number[]; labels: string[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const W = 600;
  const H = 220;
  const n = data.length;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const x = (i: number) => (i / (n - 1)) * W;
  const y = (v: number) => 8 + (1 - (v - min) / range) * (H - 16);
  const line = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    const t = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setHover(Math.round(t * (n - 1)));
  };

  const hi = hover ?? n - 1;
  const pct = (hi / (n - 1)) * 100;

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="relative cursor-crosshair select-none">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-[220px] w-full">
        <defs>
          <linearGradient id="idx-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1654c9" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1654c9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#e1e7ef" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill="url(#idx-grad)" />
        <path d={line} fill="none" stroke="#1654c9" strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="pointer-events-none absolute inset-y-0 w-px bg-slate-400/70" style={{ left: `${pct}%` }} />
      <div
        className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-ks-600 shadow"
        style={{ left: `${pct}%`, top: `${(y(data[hi]) / H) * 100}%` }}
      />
      <div
        className="pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-lg bg-navy-900 px-2.5 py-1.5 text-[12px] font-medium text-white shadow-float"
        style={{
          left: `${Math.min(90, Math.max(10, pct))}%`,
          top: Math.max(4, (y(data[hi]) / H) * 220 - 44),
        }}
      >
        {labels[hi]} · <span className="tabular-nums">{data[hi].toFixed(1)}</span>
      </div>
      <div className="pointer-events-none absolute right-2 top-1 text-[11px] tabular-nums text-ink-300">{max.toFixed(1)}</div>
      <div className="pointer-events-none absolute bottom-1 right-2 text-[11px] tabular-nums text-ink-300">{min.toFixed(1)}</div>
    </div>
  );
}

function ChartCard({ title, subtitle, right, children, className }: { title: string; subtitle?: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-white p-6 shadow-card", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-semibold text-ink-900">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[13px] text-ink-500">{subtitle}</p>}
        </div>
        {right}
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}

export function AnalyticsSection({ opportunities, quotes }: { opportunities: Opportunity[]; quotes: Quote[] }) {
  const [range, setRange] = useState<Range>("24H");
  const series = SERIES[range];
  const labels = useMemo(() => series.map((_, i) => labelFor(range, i, series.length)), [series, range]);
  const first = series[0];
  const last = series[series.length - 1];
  const change = ((last - first) / first) * 100;

  const premiums = useMemo(() => EXCHANGES.map((e) => ({ e, v: exchangePremium(quotes, e.id) })), [quotes]);
  const maxAbs = Math.max(0.5, ...premiums.map((p) => Math.abs(p.v)));

  const buckets = useMemo(() => {
    const names = ["<2%", "2–4%", "4–6%", "6–8%", "8%+"];
    const counts = [0, 0, 0, 0, 0];
    for (const o of opportunities) counts[Math.min(4, Math.floor(o.spread / 2))]++;
    return names.map((label, i) => ({ label, count: counts[i] }));
  }, [opportunities]);
  const maxCount = Math.max(1, ...buckets.map((b) => b.count));

  const movers = useMemo(
    () =>
      buildTicker(quotes, USDT_PAIR_IDS)
        .sort((a, b) => Math.abs(b.change24h) - Math.abs(a.change24h))
        .slice(0, 6),
    [quotes],
  );

  const best = opportunities[0];
  const kpis = [
    { Icon: Activity, label: "Opportunities live", value: String(opportunities.length), hint: "pairs with a positive spread" },
    { Icon: BarChart3, label: "Best spread", value: best ? fmtPct(best.spread) : "—", hint: best ? `${best.pair.id} · ${best.buy.name} → ${best.sell.name}` : "Scanning…" },
    { Icon: Layers, label: "Avg net spread", value: fmtPct(mean(opportunities.map((o) => o.netSpread))), hint: "after fees & withdrawal costs" },
    { Icon: Wallet, label: "Volume tracked (24h)", value: fmtCompact(TOTAL_VOLUME), hint: "across 10 exchanges" },
  ];

  return (
    <section id="analytics" className="scroll-mt-[100px] bg-mist-50">
      <div className="mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading
          eyebrow="Analytics"
          title="Where the market is moving"
          description="A live read on pricing dislocations: how spreads are trending, which venues trade rich or cheap, and which pairs are moving the most."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <div className="text-[13px] font-medium text-ink-500">{k.label}</div>
                <k.Icon className="h-5 w-5 text-ks-600" strokeWidth={1.8} />
              </div>
              <div className="mt-2 text-[28px] font-bold leading-none tabular-nums text-ink-900">{k.value}</div>
              <div className="mt-2 truncate text-[13px] text-ink-500">{k.hint}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <ChartCard
            className="lg:col-span-7"
            title="Opportunity Index"
            subtitle="Average gross spread across monitored pairs, indexed to 100"
            right={
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-[20px] font-bold leading-none tabular-nums text-ink-900">{last.toFixed(1)}</div>
                  <ChangeBadge value={change} className="mt-1 text-[13px]" />
                </div>
                <Segmented options={RANGE_OPTIONS} value={range} onChange={setRange} />
              </div>
            }
          >
            <IndexChart data={series} labels={labels} />
            <div className="mt-2 flex justify-between text-[11px] text-ink-300">
              <span>{labels[0]}</span>
              <span>{labels[Math.floor(series.length / 2)]}</span>
              <span>{labels[series.length - 1]}</span>
            </div>
          </ChartCard>

          <ChartCard className="lg:col-span-5" title="Spread distribution" subtitle="Live opportunities by gross spread bucket">
            <div className="flex h-[220px] items-end gap-3">
              {buckets.map((b) => (
                <div key={b.label} className="flex h-full flex-1 flex-col items-center justify-end">
                  <div className="mb-1.5 text-[13px] font-semibold tabular-nums text-ink-900">{b.count}</div>
                  <div
                    className={cn("w-full rounded-t-lg transition-all duration-500", b.label === "8%+" ? "bg-ks-600" : "bg-ks-400/80")}
                    style={{ height: `${Math.max(4, (b.count / maxCount) * 100)}%` }}
                  />
                  <div className="mt-2 text-[12px] text-ink-500">{b.label}</div>
                </div>
              ))}
            </div>
          </ChartCard>

          <ChartCard className="lg:col-span-7" title="Venue pricing vs index" subtitle="Average premium across all pairs — positive means the venue trades rich">
            <ul className="space-y-3">
              {premiums.map(({ e, v }) => {
                const w = (Math.abs(v) / maxAbs) * 50;
                return (
                  <li key={e.id} className="grid grid-cols-[120px_1fr_72px] items-center gap-3 text-[13px]">
                    <span className="truncate text-ink-700">{e.name}</span>
                    <div className="relative h-6 rounded-md bg-mist-100">
                      <div className="absolute inset-y-0 left-1/2 w-px bg-slate-300" />
                      {v >= 0 ? (
                        <div className="absolute inset-y-0.5 left-1/2 rounded-r-md bg-ks-600" style={{ width: `${w}%` }} />
                      ) : (
                        <div className="absolute inset-y-0.5 right-1/2 rounded-l-md bg-ks-300" style={{ width: `${w}%` }} />
                      )}
                    </div>
                    <span className={cn("text-right font-semibold tabular-nums", v >= 0 ? "text-ink-900" : "text-ks-600")}>{fmtPct(v)}</span>
                  </li>
                );
              })}
            </ul>
          </ChartCard>

          <ChartCard className="lg:col-span-5" title="Top movers (24h)" subtitle="Largest index moves across USDT pairs">
            <ul className="divide-y divide-slate-100">
              {movers.map((m) => (
                <li key={m.pair.id} className="flex items-center gap-3 py-2.5">
                  <CoinIcon kind={m.pair.kind} symbol={m.pair.symbol} size={30} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold text-ink-900">{m.pair.id}</div>
                    <div className="text-[12px] tabular-nums text-ink-500">{fmtUsd(m.price)}</div>
                  </div>
                  <div className="w-[88px]">
                    <Sparkline data={m.spark} className="h-8 w-full" stroke={m.change24h >= 0 ? "#16a34a" : "#dc2626"} />
                  </div>
                  <ChangeBadge value={m.change24h} className="w-[72px] justify-end" />
                </li>
              ))}
            </ul>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}


