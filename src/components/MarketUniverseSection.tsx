import { useMemo } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { EXCHANGES, TOTAL_PAIRS, TOTAL_VOLUME, exchangePremium, type Quote } from "../data/market";
import { fmtCompact, fmtInt, fmtPct } from "../lib/format";
import { cn } from "../utils/cn";
import { ExchangeMark, LiveDot, SectionHeading } from "./ui";

const SHARE_COLORS = [
  "#0c2c63",
  "#103a84",
  "#1243a3",
  "#1654c9",
  "#1f5fe3",
  "#3b6ff0",
  "#5183f4",
  "#8badff",
  "#94a3b8",
  "#cbd5e1",
];

const R = 54;
const CIRC = 2 * Math.PI * R;

export function MarketUniverseSection({ quotes, onSelectExchange }: { quotes: Quote[]; onSelectExchange: (id: string) => void }) {
  const premiums = useMemo(
    () => Object.fromEntries(EXCHANGES.map((e) => [e.id, exchangePremium(quotes, e.id)])) as Record<string, number>,
    [quotes],
  );

  let acc = 0;
  const segments = EXCHANGES.map((e, i) => {
    const frac = e.volume24h / TOTAL_VOLUME;
    const start = acc;
    acc += frac;
    return { e, frac, start, color: SHARE_COLORS[i % SHARE_COLORS.length] };
  });

  return (
    <section id="universe" className="scroll-mt-[100px] bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading
          eyebrow="Coverage"
          title="Market Universe"
          description="Ten venues, one view. Kingsway normalises order books, fees and settlement times so every exchange is comparable side by side."
          right={
            <div className="grid grid-cols-3 gap-6 text-center">
              {[
                { v: "10", l: "Exchanges" },
                { v: fmtInt(TOTAL_PAIRS), l: "Listed pairs" },
                { v: fmtCompact(TOTAL_VOLUME), l: "Volume 24h" },
              ].map((s) => (
                <div key={s.l} className="min-w-[96px]">
                  <div className="text-[26px] font-bold leading-none tabular-nums text-ink-900">{s.v}</div>
                  <div className="mt-1.5 text-[13px] text-ink-500">{s.l}</div>
                </div>
              ))}
            </div>
          }
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-12">
          <div className="self-start rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:sticky lg:top-[124px]">
            <h3 className="text-[16px] font-semibold text-ink-900">Volume share (24h)</h3>
            <p className="mt-1 text-[13px] text-ink-500">Click a venue to filter the Markets table</p>
            <div className="relative mx-auto mt-6 h-[220px] w-[220px]">
              <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
                <circle cx="70" cy="70" r={R} fill="none" stroke="#eef2f7" strokeWidth="16" />
                {segments.map((s) => (
                  <circle
                    key={s.e.id}
                    cx="70"
                    cy="70"
                    r={R}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="16"
                    strokeDasharray={`${s.frac * CIRC} ${CIRC}`}
                    strokeDashoffset={-s.start * CIRC}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[24px] font-bold tabular-nums text-ink-900">{fmtCompact(TOTAL_VOLUME)}</span>
                <span className="text-[12px] text-ink-500">24h volume</span>
              </div>
            </div>
            <ul className="mt-6 space-y-0.5">
              {segments.map((s) => (
                <li key={s.e.id}>
                  <button
                    type="button"
                    onClick={() => onSelectExchange(s.e.id)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors hover:bg-mist-50"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
                    <span className="flex-1 text-ink-900">{s.e.name}</span>
                    <span className="tabular-nums text-ink-500">{(s.frac * 100).toFixed(1)}%</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {EXCHANGES.map((ex) => {
              const prem = premiums[ex.id] ?? 0;
              return (
                <article
                  key={ex.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-ks-200 hover:shadow-float"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ExchangeMark id={ex.id} size={40} />
                      <div>
                        <div className="text-[16px] font-semibold text-ink-900">{ex.name}</div>
                        <div className="flex items-center gap-1 text-[12px] text-ink-500">
                          <MapPin className="h-3 w-3" />
                          {ex.region}
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[12px] font-semibold text-green-700">
                      <LiveDot /> Live
                    </span>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[13px]">
                    <div>
                      <dt className="text-ink-500">Pairs listed</dt>
                      <dd className="font-semibold tabular-nums text-ink-900">{ex.pairs}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">Volume 24h</dt>
                      <dd className="font-semibold tabular-nums text-ink-900">{fmtCompact(ex.volume24h)}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">Taker fee</dt>
                      <dd className="font-semibold tabular-nums text-ink-900">{(ex.takerFee * 100).toFixed(2)}%</dd>
                    </div>
                    <div>
                      <dt className="text-ink-500">Avg premium vs index</dt>
                      <dd className={cn("font-semibold tabular-nums", prem >= 0 ? "text-green-600" : "text-ks-600")}>
                        {fmtPct(prem)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-[12px] text-ink-500">
                      <span>Liquidity score</span>
                      <span className="tabular-nums">{Math.round(ex.liquidity * 100)}/100</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-mist-200">
                      <div className="h-full rounded-full bg-ks-500" style={{ width: `${ex.liquidity * 100}%` }} />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectExchange(ex.id)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-semibold text-ks-600 transition-colors hover:text-ks-700"
                  >
                    View markets
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
