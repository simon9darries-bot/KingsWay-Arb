import darkWaves from "../assets/dark-waves.jpg";
import { IconBolt, IconChartFrame, IconGlobe, IconShieldCheck } from "./icons";
import { PrimaryButton, SecondaryButton, SectionHeading } from "./ui";
import { scrollToId } from "../lib/nav";

const FEATURES = [
  {
    Icon: IconBolt,
    title: "Real-Time Scanning",
    text: "Order books are refreshed every 1.5 seconds across every connected venue, so you see dislocations the moment they appear.",
  },
  {
    Icon: IconChartFrame,
    title: "Cross-Exchange Opportunities",
    text: "Every pair is compared venue by venue. We surface the cheapest place to buy and the most profitable place to sell — in one glance.",
  },
  {
    Icon: IconShieldCheck,
    title: "Risk Management",
    text: "Each opportunity is scored for liquidity depth, counterparty risk and settlement time before it ever reaches your screen.",
  },
  {
    Icon: IconGlobe,
    title: "Global Coverage",
    text: "From Binance and Coinbase to regional venues across Asia and the Middle East — one normalised view of the whole market.",
  },
];

const STEPS = [
  {
    title: "Connect the venues",
    text: "Kingsway monitors public order books on ten exchanges, normalising pairs, fees and settlement times into one comparable view.",
  },
  {
    title: "Scan and score",
    text: "Every 1.5 seconds we compare 1,000+ pairs, net out taker fees and withdrawal costs, then rank the spreads by what you keep.",
  },
  {
    title: "Act with confidence",
    text: "Set your threshold — 6% or more for most traders — and act only on opportunities that pass the liquidity and risk checks.",
  },
];

const FACTS = [
  { v: "2021", l: "Founded" },
  { v: "10", l: "Venues connected" },
  { v: "24/7", l: "Market coverage" },
];

export function AboutSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section id="about" className="scroll-mt-[100px] bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About"
              title="Built for traders who care about execution"
              description="Kingsway is a market-intelligence platform that watches every major venue simultaneously, so you never miss a dislocation."
            />
            <div className="mt-6 space-y-4 text-[16px] leading-[1.65] text-ink-700">
              <p>
                Founded in 2021 by former market-makers and quantitative researchers, Kingsway began as an internal tool for
                tracking price differences between spot exchanges. Today it scans ten venues and more than a thousand trading
                pairs every second, scoring each opportunity by net spread, available depth and settlement risk.
              </p>
              <p>
                Our thesis is simple: the crypto market never sleeps, and neither does pricing friction. Kingsway turns that
                friction into a clear, ranked list of opportunities you can act on — with the risk controls a professional
                would expect.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {FACTS.map((f) => (
                <div key={f.l} className="rounded-2xl border border-slate-200 bg-mist-50 p-4">
                  <dd className="text-[24px] font-bold leading-none tabular-nums text-ink-900">{f.v}</dd>
                  <dt className="mt-1.5 text-[13px] text-ink-500">{f.l}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-float"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ks-50">
                  <f.Icon className="h-7 w-7 text-ks-600" />
                </div>
                <h3 className="mt-4 text-[18px] font-semibold text-ink-900">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-700">{f.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="h-[3px] w-[56px] bg-ks-500" />
          <h3 className="mt-5 font-serif text-[30px] font-bold leading-[1.1] text-ink-900 lg:text-[36px]">How it works</h3>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-slate-200 bg-mist-50 p-6">
                <span className="font-serif text-[40px] font-bold leading-none text-ks-200">0{i + 1}</span>
                <h4 className="mt-3 text-[18px] font-semibold text-ink-900">{s.title}</h4>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-700">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative overflow-hidden bg-navy-900 text-white">
        <img
          src={darkWaves}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] w-full select-none object-cover object-bottom [mask-image:linear-gradient(to_top,black_45%,transparent)]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900/70 to-transparent" />
        <div className="relative mx-auto flex max-w-[1680px] flex-col gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <div className="mb-6 h-[3px] w-[110px] bg-ks-500" />
            <h2 className="text-[30px] font-bold leading-[1.15] lg:text-[36px]">Start spotting opportunities today</h2>
            <p className="mt-3 max-w-[560px] text-[17px] leading-[1.45] text-slate-300">
              Join traders who use Kingsway to monitor 10 exchanges and 1000+ pairs in real time.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton size="lg" onClick={onGetStarted}>
              Get Started
            </PrimaryButton>
            <SecondaryButton size="lg" dark onClick={() => scrollToId("markets")}>
              Explore Markets
            </SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
