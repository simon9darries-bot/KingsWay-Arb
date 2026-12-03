import { useMemo, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import type { Opportunity } from "../data/market";
import { useNow } from "../lib/nav";
import { fmtCompact, fmtPct, fmtUsd, mean, secondsAgo } from "../lib/format";
import { cn } from "../utils/cn";
import { CoinIcon } from "./icons";
import { ExchangeMark, LiveDot, RiskBadge, SectionHeading, Segmented, Toggle } from "./ui";

const THRESHOLDS = [2, 4, 6, 8];

function StatCard({ label, value, hint, accent }: { label: string; value: string; hint?: string; accent?: boolean }) {
  return (
    <div className={cn("rounded-2xl border p-5 shadow-card", accent ? "border-ks-200 bg-ks-50" : "border-slate-200 bg-white")}>
      <div className="text-[13px] font-medium text-ink-500">{label}</div>
      <div className={cn("mt-1 text-[28px] font-bold leading-none tabular-nums", accent ? "text-ks-600" : "text-ink-900")}>
        {value}
      </div>
      {hint && <div className="mt-2 truncate text-[13px] text-ink-500">{hint}</div>}
    </div>
  );
}

function OpportunityCard({
  o,
  index,
  tracked,
  onTrack,
}: {
  o: Opportunity;
  index: number;
  tracked: boolean;
  onTrack: () => void;
}) {
  return (
    <article
      className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <CoinIcon kind={o.pair.kind} symbol={o.pair.symbol} size={38} />
          <div>
            <div className="text-[16px] font-semibold text-ink-900">{o.pair.id}</div>
            <div className="text-[12px] text-ink-500">{o.pair.name}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[24px] font-bold leading-none tabular-nums text-ks-600">{fmtPct(o.spread)}</div>
          <div className="mt-1 text-[12px] text-ink-500">gross spread</div>
        </div>
      </header>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="rounded-xl bg-mist-50 p-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-500">Buy on</div>
          <div className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-ink-900">
            <ExchangeMark id={o.buy.id} size={18} />
            {o.buy.name}
          </div>
          <div className="mt-0.5 text-[13px] tabular-nums text-ink-700">{fmtUsd(o.buyPrice)}</div>
        </div>
        <ArrowRight className="h-5 w-5 text-ks-600" strokeWidth={2.4} />
        <div className="rounded-xl bg-ks-50 p-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ks-700">Sell on</div>
          <div className="mt-1 flex items-center gap-1.5 text-[14px] font-semibold text-ink-900">
            <ExchangeMark id={o.sell.id} size={18} />
            {o.sell.name}
          </div>
          <div className="mt-0.5 text-[13px] tabular-nums text-ink-700">{fmtUsd(o.sellPrice)}</div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-[13px]">
        <div>
          <dt className="text-ink-500">Net spread</dt>
          <dd className={cn("mt-0.5 font-semibold tabular-nums", o.netSpread >= 0 ? "text-ink-900" : "text-red-500")}>
            {fmtPct(o.netSpread)}
          </dd>
        </div>
        <div>
          <dt className="text-ink-500">Profit / $10k</dt>
          <dd className={cn("mt-0.5 font-semibold tabular-nums", o.profitPer10k >= 0 ? "text-green-600" : "text-red-500")}>
            {o.profitPer10k >= 0 ? "$" : "-$"}
            {Math.abs(o.profitPer10k).toFixed(0)}
          </dd>
        </div>
        <div>
          <dt className="text-ink-500">Depth</dt>
          <dd className="mt-0.5 font-semibold tabular-nums text-ink-900">{fmtCompact(o.depth)}</dd>
        </div>
      </dl>

      <footer className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <RiskBadge risk={o.risk} />
        <button
          type="button"
          onClick={onTrack}
          aria-pressed={tracked}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors",
            tracked ? "bg-amber-50 text-amber-700" : "text-ink-500 hover:bg-mist-100 hover:text-ink-900",
          )}
        >
          <Star className={cn("h-4 w-4", tracked && "fill-amber-400 text-amber-400")} />
          {tracked ? "Tracking" : "Track"}
        </button>
      </footer>
    </article>
  );
}

export function OpportunitiesSection({ opportunities, lastUpdate }: { opportunities: Opportunity[]; lastUpdate: number }) {
  const [threshold, setThreshold] = useState(6);
  const [hideHighRisk, setHideHighRisk] = useState(false);
  const [tracked, setTracked] = useState<string[]>([]);
  const now = useNow(1000);

  const list = useMemo(
    () => opportunities.filter((o) => o.spread >= threshold && (!hideHighRisk || o.risk !== "High")),
    [opportunities, threshold, hideHighRisk],
  );
  const best = opportunities[0];
  const avgNet = mean(opportunities.map((o) => o.netSpread));

  const toggleTrack = (id: string) =>
    setTracked((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  return (
    <section id="opportunities" className="scroll-mt-[100px] bg-mist-50">
      <div className="mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading
          eyebrow="Arbitrage scanner"
          title="Opportunities"
          description="Real-time price differences between venues, ranked by gross spread. Taker fees and withdrawal costs are deducted to show what you actually keep."
          right={
            <div className="flex items-center gap-2 text-[14px] text-ink-500">
              <LiveDot /> Live · updated {secondsAgo(lastUpdate, now)}s ago
            </div>
          }
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <StatCard
            label={`Above ${threshold}% threshold`}
            value={String(list.length)}
            hint={`${opportunities.length} pairs scanned across 10 venues`}
          />
          <StatCard
            label="Best spread now"
            value={best ? fmtPct(best.spread) : "—"}
            hint={best ? `${best.pair.id} · ${best.buy.name} → ${best.sell.name}` : "Scanning…"}
            accent
          />
          <StatCard label="Average net spread" value={fmtPct(avgNet)} hint="After fees and withdrawal costs" />
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[14px] text-ink-500">Min. spread</span>
            <Segmented
              options={THRESHOLDS.map((t) => ({ value: t, label: `≥ ${t}%` }))}
              value={threshold}
              onChange={setThreshold}
            />
          </div>
          <Toggle checked={hideHighRisk} onChange={setHideHighRisk} label="Hide high-risk" />
          <div className="ml-auto flex items-center gap-2 text-[14px] text-ink-500">
            <Star className={cn("h-4 w-4", tracked.length > 0 && "fill-amber-400 text-amber-400")} />
            <span className="tabular-nums">
              {tracked.length} tracked
            </span>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <div className="text-[16px] font-semibold text-ink-900">No opportunities above {threshold}% right now</div>
            <p className="mt-1 text-[14px] text-ink-500">Spreads change every second — lower the threshold to see more.</p>
            <button
              type="button"
              onClick={() => setThreshold(2)}
              className="mt-4 inline-flex h-10 cursor-pointer items-center rounded-full bg-ks-600 px-5 text-[14px] font-semibold text-white hover:bg-ks-700"
            >
              Show spreads ≥ 2%
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {list.map((o, i) => (
              <OpportunityCard
                key={o.id}
                o={o}
                index={i}
                tracked={tracked.includes(o.id)}
                onTrack={() => toggleTrack(o.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
