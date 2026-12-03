import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { EXCHANGES, EXCHANGE_MAP, PAIR_MAP, type Quote, type QuoteCcy } from "../data/market";
import { fmtClock, fmtCompact, fmtPct, fmtUsd } from "../lib/format";
import { cn } from "../utils/cn";
import { CoinIcon } from "./icons";
import { ChangeBadge, ExchangeMark, LiveDot, SectionHeading, Segmented, Sparkline } from "./ui";

type SortKey = "pair" | "exchange" | "price" | "change24h" | "volume24h" | "spread";
type SortDir = 1 | -1;
type QuoteFilter = "ALL" | QuoteCcy;

const PAGE_SIZE = 10;

const COLUMNS: { key: SortKey; label: string; align: "left" | "right" }[] = [
  { key: "exchange", label: "Exchange", align: "left" },
  { key: "price", label: "Price", align: "right" },
  { key: "change24h", label: "24h", align: "right" },
  { key: "volume24h", label: "Volume (24h)", align: "right" },
  { key: "spread", label: "Bid–Ask spread", align: "right" },
];

const QUOTE_OPTIONS: { value: QuoteFilter; label: string }[] = [
  { value: "ALL", label: "All quotes" },
  { value: "USDT", label: "USDT" },
  { value: "USDC", label: "USDC" },
];

const spreadOf = (q: Quote) => ((q.ask - q.bid) / q.price) * 100;

interface Props {
  quotes: Quote[];
  exchangeFilter: string;
  onExchangeFilter: (id: string) => void;
  lastUpdate: number;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors duration-200",
        active
          ? "border-ks-600 bg-ks-600 text-white shadow-sm"
          : "border-slate-200 bg-white text-ink-700 hover:border-ks-300 hover:text-ks-600",
      )}
    >
      {children}
    </button>
  );
}

export function MarketsSection({ quotes, exchangeFilter, onExchangeFilter, lastUpdate }: Props) {
  const [query, setQuery] = useState("");
  const [quoteFilter, setQuoteFilter] = useState<QuoteFilter>("ALL");
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: "volume24h", dir: -1 });
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const q = query.trim().toUpperCase();
    const list = quotes.filter((row) => {
      if (exchangeFilter !== "all" && row.exchange !== exchangeFilter) return false;
      const pair = PAIR_MAP[row.pairId];
      if (quoteFilter !== "ALL" && pair.quote !== quoteFilter) return false;
      if (!q) return true;
      return row.pairId.includes(q) || row.symbol.includes(q) || pair.name.toUpperCase().includes(q);
    });
    const dir = sort.dir;
    return [...list].sort((a, b) => {
      switch (sort.key) {
        case "pair":
          return a.pairId.localeCompare(b.pairId) * dir;
        case "exchange":
          return EXCHANGE_MAP[a.exchange].name.localeCompare(EXCHANGE_MAP[b.exchange].name) * dir;
        case "price":
          return (a.price - b.price) * dir;
        case "change24h":
          return (a.change24h - b.change24h) * dir;
        case "volume24h":
          return (a.volume24h - b.volume24h) * dir;
        case "spread":
          return (spreadOf(a) - spreadOf(b)) * dir;
        default:
          return 0;
      }
    });
  }, [quotes, query, exchangeFilter, quoteFilter, sort]);

  useEffect(() => {
    setPage(1);
  }, [query, exchangeFilter, quoteFilter, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = rows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleSort = (key: SortKey) =>
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === 1 ? -1 : 1 }
        : { key, dir: key === "pair" || key === "exchange" ? 1 : -1 },
    );

  const sortIcon = (key: SortKey) =>
    sort.key === key ? (
      sort.dir === 1 ? (
        <ArrowUp className="h-3.5 w-3.5" />
      ) : (
        <ArrowDown className="h-3.5 w-3.5" />
      )
    ) : (
      <ArrowUpDown className="h-3.5 w-3.5 opacity-40" />
    );

  return (
    <section id="markets" className="scroll-mt-[100px] bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <SectionHeading
          eyebrow="Live prices"
          title="Markets"
          description="Last traded prices across all ten connected exchanges. Search a pair, filter by venue and sort by any column."
          right={
            <div className="flex items-center gap-2 text-[14px] text-ink-500">
              <LiveDot /> Live · updated {fmtClock(lastUpdate)}
            </div>
          }
        />

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:w-[340px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pair, e.g. BTC or Solana"
              aria-label="Search pairs"
              className="h-11 w-full rounded-full border border-slate-200 bg-mist-50 pl-11 pr-10 text-[15px] text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-ks-400 focus:bg-white focus:ring-4 focus:ring-ks-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-ink-500 hover:bg-mist-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Segmented options={QUOTE_OPTIONS} value={quoteFilter} onChange={setQuoteFilter} />
            <span className="text-[14px] tabular-nums text-ink-500">{rows.length} markets</span>
          </div>
        </div>

        <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2">
          <Chip active={exchangeFilter === "all"} onClick={() => onExchangeFilter("all")}>
            All exchanges
          </Chip>
          {EXCHANGES.map((ex) => (
            <Chip key={ex.id} active={exchangeFilter === ex.id} onClick={() => onExchangeFilter(ex.id)}>
              <ExchangeMark id={ex.id} size={20} />
              {ex.name}
            </Chip>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-[14px]">
              <thead>
                <tr className="bg-mist-50 text-left text-[12px] uppercase tracking-[0.08em] text-ink-500">
                  <th className="px-5 py-3.5 font-semibold">
                    <button
                      type="button"
                      onClick={() => toggleSort("pair")}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1 uppercase tracking-[0.08em] transition-colors hover:text-ks-600",
                        sort.key === "pair" && "text-ks-600",
                      )}
                    >
                      Pair {sortIcon("pair")}
                    </button>
                  </th>
                  {COLUMNS.map((c) => (
                    <th key={c.key} className={cn("px-5 py-3.5 font-semibold", c.align === "right" && "text-right")}>
                      <button
                        type="button"
                        onClick={() => toggleSort(c.key)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1 uppercase tracking-[0.08em] transition-colors hover:text-ks-600",
                          sort.key === c.key && "text-ks-600",
                        )}
                      >
                        {c.label}
                        {sortIcon(c.key)}
                      </button>
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-right font-semibold">Trend</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((q) => {
                  const pair = PAIR_MAP[q.pairId];
                  const sp = spreadOf(q);
                  return (
                    <tr key={q.key} className="border-t border-slate-100 transition-colors hover:bg-ks-50/60">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <CoinIcon kind={pair.kind} symbol={q.symbol} size={30} />
                          <div>
                            <div className="font-semibold text-ink-900">{q.pairId}</div>
                            <div className="text-[12px] text-ink-500">{pair.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <ExchangeMark id={q.exchange} size={24} />
                          <span className="text-ink-700">{EXCHANGE_MAP[q.exchange].name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right font-semibold tabular-nums text-ink-900">{fmtUsd(q.price)}</td>
                      <td className="px-5 py-3 text-right">
                        <ChangeBadge value={q.change24h} />
                      </td>
                      <td className="px-5 py-3 text-right tabular-nums text-ink-700">{fmtCompact(q.volume24h)}</td>
                      <td className="px-5 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <span className="h-1.5 w-16 overflow-hidden rounded-full bg-mist-200">
                            <span
                              className="block h-full rounded-full bg-ks-500"
                              style={{ width: `${Math.min(100, sp * 400)}%` }}
                            />
                          </span>
                          <span className="w-14 tabular-nums text-ink-700">{fmtPct(sp, 2, false)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="ml-auto w-[96px]">
                          <Sparkline data={q.spark} className="h-8 w-full" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {visible.length === 0 && (
              <div className="py-16 text-center">
                <div className="text-[16px] font-semibold text-ink-900">No markets match your filters</div>
                <p className="mt-1 text-[14px] text-ink-500">Try a different pair, quote currency or venue.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setQuoteFilter("ALL");
                    onExchangeFilter("all");
                  }}
                  className="mt-4 inline-flex h-10 cursor-pointer items-center rounded-full bg-ks-600 px-5 text-[14px] font-semibold text-white hover:bg-ks-700"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 bg-mist-50 px-5 py-3 text-[14px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
            <span className="tabular-nums">
              Showing {rows.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(rows.length, safePage * PAGE_SIZE)} of {rows.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-ink-700 transition-colors hover:border-ks-300 hover:text-ks-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 tabular-nums">
                Page {safePage} of {pageCount}
              </span>
              <button
                type="button"
                disabled={safePage >= pageCount}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                aria-label="Next page"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-ink-700 transition-colors hover:border-ks-300 hover:text-ks-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
