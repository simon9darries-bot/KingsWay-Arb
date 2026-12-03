import { useEffect, useMemo, useState } from "react";
import { mean } from "../lib/format";

export type CoinKind = "btc" | "eth" | "sol" | "token";
export type QuoteCcy = "USDT" | "USDC";
export type Risk = "Low" | "Medium" | "High";

export interface Pair {
  id: string;
  symbol: string;
  name: string;
  quote: QuoteCcy;
  basePrice: number;
  volatility: number;
  kind: CoinKind;
  rank: number;
}

export interface Exchange {
  id: string;
  name: string;
  short: string;
  region: string;
  pairs: number;
  volume24h: number;
  takerFee: number;
  bias: number;
  liquidity: number;
}

export interface Quote {
  key: string;
  pairId: string;
  symbol: string;
  exchange: string;
  price: number;
  change24h: number;
  volume24h: number;
  bid: number;
  ask: number;
  spark: number[];
}

export interface Opportunity {
  id: string;
  pair: Pair;
  buy: Exchange;
  sell: Exchange;
  buyPrice: number;
  sellPrice: number;
  spread: number;
  netSpread: number;
  profitPer10k: number;
  risk: Risk;
  depth: number;
}

export interface TickerItem {
  pair: Pair;
  price: number;
  change24h: number;
  spark: number[];
}

export const EXCHANGES: Exchange[] = [
  { id: "binance", name: "Binance", short: "BN", region: "Global", pairs: 287, volume24h: 18.4e9, takerFee: 0.001, bias: 0, liquidity: 0.98 },
  { id: "coinbase", name: "Coinbase", short: "CB", region: "United States", pairs: 164, volume24h: 4.1e9, takerFee: 0.0012, bias: 0.008, liquidity: 0.9 },
  { id: "kraken", name: "Kraken", short: "KR", region: "United States", pairs: 141, volume24h: 1.3e9, takerFee: 0.0016, bias: 0.013, liquidity: 0.82 },
  { id: "okx", name: "OKX", short: "OK", region: "Seychelles", pairs: 212, volume24h: 3.6e9, takerFee: 0.001, bias: -0.004, liquidity: 0.9 },
  { id: "bybit", name: "Bybit", short: "BB", region: "United Arab Emirates", pairs: 236, volume24h: 5.2e9, takerFee: 0.001, bias: -0.006, liquidity: 0.88 },
  { id: "bitget", name: "Bitget", short: "BG", region: "Seychelles", pairs: 198, volume24h: 1.9e9, takerFee: 0.001, bias: 0.02, liquidity: 0.74 },
  { id: "kucoin", name: "KuCoin", short: "KC", region: "Seychelles", pairs: 224, volume24h: 1.1e9, takerFee: 0.001, bias: 0.026, liquidity: 0.7 },
  { id: "gateio", name: "Gate.io", short: "GT", region: "Cayman Islands", pairs: 312, volume24h: 1.4e9, takerFee: 0.0009, bias: 0.036, liquidity: 0.66 },
  { id: "htx", name: "HTX", short: "HX", region: "Singapore", pairs: 205, volume24h: 0.9e9, takerFee: 0.0012, bias: 0.03, liquidity: 0.62 },
  { id: "mexc", name: "MEXC", short: "MX", region: "Seychelles", pairs: 346, volume24h: 1.6e9, takerFee: 0.0008, bias: -0.011, liquidity: 0.72 },
];

export const EXCHANGE_MAP: Record<string, Exchange> = Object.fromEntries(
  EXCHANGES.map((e) => [e.id, e]),
);

const BASE: Array<[string, string, number, number, CoinKind]> = [
  ["BTC", "Bitcoin", 96430.21, 1, "btc"],
  ["ETH", "Ethereum", 3627.17, 1.25, "eth"],
  ["SOL", "Solana", 142.32, 1.7, "sol"],
  ["BNB", "BNB", 612.4, 0.9, "token"],
  ["XRP", "XRP", 2.318, 1.5, "token"],
  ["ADA", "Cardano", 0.912, 1.6, "token"],
  ["DOGE", "Dogecoin", 0.3184, 1.9, "token"],
  ["AVAX", "Avalanche", 38.76, 1.8, "token"],
  ["LINK", "Chainlink", 21.45, 1.5, "token"],
  ["DOT", "Polkadot", 7.12, 1.4, "token"],
  ["TON", "Toncoin", 5.42, 1.6, "token"],
  ["SUI", "Sui", 4.186, 2.1, "token"],
  ["LTC", "Litecoin", 104.2, 1.2, "token"],
  ["BCH", "Bitcoin Cash", 468.3, 1.4, "token"],
  ["NEAR", "NEAR Protocol", 5.08, 1.8, "token"],
  ["APT", "Aptos", 8.94, 1.9, "token"],
  ["ARB", "Arbitrum", 0.784, 2, "token"],
  ["OP", "Optimism", 1.92, 1.9, "token"],
  ["PEPE", "Pepe", 0.0000182, 2.6, "token"],
  ["SHIB", "Shiba Inu", 0.0000224, 2.2, "token"],
];

const USDC_PAIRS = new Set(["BTC", "ETH", "SOL", "BNB", "XRP", "ADA", "DOGE", "LINK"]);

export const PAIRS: Pair[] = BASE.flatMap(([symbol, name, basePrice, volatility, kind], i) => {
  const quotes: QuoteCcy[] = USDC_PAIRS.has(symbol) ? ["USDT", "USDC"] : ["USDT"];
  return quotes.map((q) => ({
    id: `${symbol}/${q}`,
    symbol,
    name,
    quote: q,
    basePrice,
    volatility,
    kind,
    rank: i,
  }));
});

export const PAIR_MAP: Record<string, Pair> = Object.fromEntries(PAIRS.map((p) => [p.id, p]));
export const USDT_PAIR_IDS = PAIRS.filter((p) => p.quote === "USDT").map((p) => p.id);
export const TICKER_PAIR_IDS = ["BTC/USDT", "ETH/USDT", "SOL/USDT"];

export const SPARK_LEN = 28;
export const TOTAL_PAIRS = EXCHANGES.reduce((s, e) => s + e.pairs, 0);
export const TOTAL_VOLUME = EXCHANGES.reduce((s, e) => s + e.volume24h, 0);

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Values shown in the hero ticker on first paint. */
const PRESET_CHANGE: Record<string, number> = { "BTC/USDT": 2.8, "ETH/USDT": 1.9, "SOL/USDT": 3.1 };

function buildQuotes(): Quote[] {
  const rnd = mulberry32(20260107);
  const out: Quote[] = [];
  for (const pair of PAIRS) {
    const baseVol = 32e9 * Math.pow(0.72, pair.rank) * (pair.quote === "USDC" ? 0.14 : 1);
    const row: Quote[] = [];
    for (const ex of EXCHANGES) {
      const tail = rnd() < 0.09 ? 0.02 + rnd() * 0.06 : rnd() * 0.014;
      const sign = rnd() < 0.5 ? -1 : 1;
      const mis = sign * tail;
      const price = pair.basePrice * (1 + ex.bias + mis);
      const change24h = PRESET_CHANGE[pair.id] ?? (rnd() - 0.42) * 2 * pair.volatility * 2.4;
      const volume24h = baseVol * (ex.volume24h / TOTAL_VOLUME) * (0.6 + rnd() * 0.8);
      const half = pair.basePrice * (0.0004 + rnd() * 0.0006);
      const start = price * (1 - change24h / 100);
      const spark: number[] = [];
      let p = start;
      for (let i = 0; i < SPARK_LEN - 1; i++) {
        p = p + (price - p) * 0.1 + (rnd() - 0.5) * price * 0.006 * pair.volatility;
        spark.push(p);
      }
      spark.push(price);
      row.push({
        key: `${pair.id}|${ex.id}`,
        pairId: pair.id,
        symbol: pair.symbol,
        exchange: ex.id,
        price,
        change24h,
        volume24h,
        bid: price - half,
        ask: price + half,
        spark,
      });
    }
    /* Normalise so the cross-exchange mean equals the reference price. */
    const factor = pair.basePrice / mean(row.map((q) => q.price));
    for (const q of row) {
      q.price *= factor;
      q.bid *= factor;
      q.ask *= factor;
      q.spark = q.spark.map((v) => v * factor);
    }
    out.push(...row);
  }
  return out;
}

function tickQuote(q: Quote): Quote {
  const pair = PAIR_MAP[q.pairId];
  const dp = (Math.random() - 0.5) * 0.0022 * pair.volatility;
  const price = q.price * (1 + dp);
  const half = (q.ask - q.bid) / 2;
  return {
    ...q,
    price,
    change24h: q.change24h + dp * 100,
    bid: price - half,
    ask: price + half,
    volume24h: q.volume24h * (1 + (Math.random() - 0.5) * 0.003),
    spark: [...q.spark.slice(1), price],
  };
}

export function findOpportunities(quotes: Quote[]): Opportunity[] {
  const groups = new Map<string, Quote[]>();
  for (const q of quotes) {
    const list = groups.get(q.pairId);
    if (list) list.push(q);
    else groups.set(q.pairId, [q]);
  }
  const out: Opportunity[] = [];
  for (const [pairId, list] of groups) {
    let low = list[0];
    let high = list[0];
    for (const q of list) {
      if (q.ask < low.ask) low = q;
      if (q.bid > high.bid) high = q;
    }
    if (!low || !high || low.exchange === high.exchange) continue;
    const spread = ((high.bid - low.ask) / low.ask) * 100;
    if (spread <= 0) continue;
    const buy = EXCHANGE_MAP[low.exchange];
    const sell = EXCHANGE_MAP[high.exchange];
    const fees = (buy.takerFee + sell.takerFee + 0.001) * 100;
    const netSpread = spread - fees;
    const liq = Math.min(buy.liquidity, sell.liquidity);
    const risk: Risk = liq >= 0.85 ? "Low" : liq >= 0.7 ? "Medium" : "High";
    const depth = Math.min(low.volume24h, high.volume24h) * 0.003 * liq;
    out.push({
      id: pairId,
      pair: PAIR_MAP[pairId],
      buy,
      sell,
      buyPrice: low.ask,
      sellPrice: high.bid,
      spread,
      netSpread,
      profitPer10k: (10000 * netSpread) / 100,
      risk,
      depth,
    });
  }
  return out.sort((a, b) => b.spread - a.spread);
}

export function buildTicker(quotes: Quote[], ids: string[] = TICKER_PAIR_IDS): TickerItem[] {
  return ids.map((id) => {
    const list = quotes.filter((q) => q.pairId === id);
    const price = mean(list.map((q) => q.price));
    const change24h = mean(list.map((q) => q.change24h));
    const spark = list[0] ? list[0].spark.map((_, i) => mean(list.map((q) => q.spark[i]))) : [];
    return { pair: PAIR_MAP[id], price, change24h, spark };
  });
}

export function exchangePremium(quotes: Quote[], exchangeId: string): number {
  const xs = quotes
    .filter((q) => q.exchange === exchangeId)
    .map((q) => (q.price / PAIR_MAP[q.pairId].basePrice - 1) * 100);
  return mean(xs);
}

export function useMarketData(intervalMs = 1500) {
  const [quotes, setQuotes] = useState<Quote[]>(() => buildQuotes());
  const [lastUpdate, setLastUpdate] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setQuotes((qs) => qs.map(tickQuote));
      setLastUpdate(Date.now());
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  const opportunities = useMemo(() => findOpportunities(quotes), [quotes]);
  const ticker = useMemo(() => buildTicker(quotes), [quotes]);

  return { quotes, opportunities, ticker, lastUpdate };
}
