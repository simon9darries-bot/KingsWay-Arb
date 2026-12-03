import { CoinIcon, IconBars } from "./icons";
import { ChangeBadge, LiveDot, Sparkline } from "./ui";
import { EXCHANGES, type TickerItem } from "../data/market";
import { fmtUsd } from "../lib/format";
import { cn } from "../utils/cn";

/* Borders differ between the 2-column tablet grid and the 4-column desktop grid. */
const CELL_BORDERS = [
  "md:max-xl:border-b",
  "md:border-l md:max-xl:border-b",
  "md:border-t xl:border-t-0 xl:border-l xl:mr-6 xl:border-r",
  "border-t md:max-xl:border-t xl:border-l xl:border-t-0",
];

export function TickerBar({ items }: { items: TickerItem[] }) {
  return (
    <div className="bg-[#edf1f6]">
      <div className="mx-auto max-w-[1680px] px-5 py-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-4 rounded-[14px] border border-white/80 bg-white px-2 py-4 shadow-card md:grid-cols-2 md:gap-0 xl:grid-cols-[1fr_1fr_1fr_auto]">
          {items.map((it, i) => (
            <div
              key={it.pair.id}
              className={cn("flex items-center gap-4 border-slate-200 px-3 py-1 md:px-[22px]", CELL_BORDERS[i])}
            >
              <CoinIcon kind={it.pair.kind} symbol={it.pair.symbol} size={45} />
              <div className="min-w-0">
                <div className="text-[14px] leading-[1.3] text-ink-700">
                  {it.pair.name} ({it.pair.symbol})
                </div>
                <div className="mt-0.5 flex items-baseline gap-3">
                  <span className="text-[20px] font-bold leading-[1.2] tabular-nums text-ink-900">{fmtUsd(it.price)}</span>
                  <ChangeBadge value={it.change24h} digits={1} />
                </div>
              </div>
              <div className="ml-auto hidden w-[80px] shrink-0 min-[1640px]:block min-[1700px]:w-[112px]">
                <Sparkline data={it.spark} className="h-[50px] w-full" />
              </div>
            </div>
          ))}

          <div className="flex items-center justify-center gap-6 border-t border-slate-200 px-5 py-3 md:border-l md:border-t-0 md:pl-8">
            <div className="text-center">
              <div className="text-[20px] font-bold leading-[1.2] text-ink-900">{EXCHANGES.length} Exchanges</div>
              <div className="mt-1 flex items-center justify-center gap-2 text-[16px] leading-[1.3] text-ink-900">
                <LiveDot /> Connected
              </div>
            </div>
            <IconBars className="h-14 w-14 shrink-0 text-ks-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
