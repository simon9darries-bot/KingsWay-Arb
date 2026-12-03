import heroGlobe from "../assets/hero-globe.jpg";
import { IconBolt, IconChartFrame, IconGlobe, IconShieldCheck } from "./icons";
import { PrimaryButton } from "./ui";
import { cn } from "../utils/cn";

const FEATURES = [
  { Icon: IconBolt, label: "Real-Time\nScanning" },
  { Icon: IconChartFrame, label: "Cross-Exchange\nOpportunities" },
  { Icon: IconShieldCheck, label: "Risk Management" },
  { Icon: IconGlobe, label: "Global Coverage" },
];

export function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section id="home" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f8fc_100%)]">
      <div className="pointer-events-none absolute inset-0 xl:bg-[radial-gradient(46%_60%_at_72%_45%,rgba(170,194,240,0.32),rgba(255,255,255,0)_72%)]" />
      <img
        src={heroGlobe}
        alt=""
        draggable={false}
        className="pointer-events-none absolute top-1/2 left-[59%] hidden w-[46%] max-w-[1200px] -translate-y-[69%] select-none mix-blend-multiply [mask-image:linear-gradient(to_right,transparent_0%,black_20%)] md:block lg:left-[53%] lg:w-[54%] xl:top-0 xl:left-[41.5%] xl:w-[60.5%] xl:-translate-y-[19%]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#edf1f6] to-transparent" />

      <div className="relative mx-auto max-w-[1680px] px-5 pb-10 pt-10 sm:px-8 lg:px-12 xl:pb-[30px] xl:pt-[46px]">
        <div className="max-w-[820px]">
          <h1 className="font-serif text-[44px] font-bold leading-[1.05] text-ink-900 sm:text-[50px] md:text-[44px] lg:text-[54px] xl:text-[length:clamp(52px,4.72vw,80px)]">
            Welcome to <span className="text-ks-500">Kingsway.</span>
          </h1>
          <p className="mt-1 text-[20px] font-bold leading-[1.25] text-ink-900 sm:text-[22px] md:max-w-[500px] lg:max-w-[520px] xl:max-w-none xl:text-[length:clamp(22px,1.675vw,28px)]">
            Global cryptocurrency market intelligence.
            <br className="hidden sm:block" /> Discover opportunities across exchanges.
          </p>
          <p className="mt-7 max-w-[620px] text-[17px] leading-[1.35] text-ink-700 xl:text-[18px]">
            Real-time data. Smart analysis. Powerful arbitrage opportunities
            <br className="hidden sm:block" /> in the world&apos;s largest crypto markets.
          </p>
          <div className="mt-7">
            <PrimaryButton onClick={onGetStarted}>Get Started</PrimaryButton>
          </div>
        </div>

        <ul className="mt-9 flex flex-wrap items-center gap-y-5">
          {FEATURES.map((f, i) => (
            <li
              key={f.label}
              className={cn(
                "flex items-center gap-3 sm:mr-7 sm:pr-7",
                i < FEATURES.length - 1 && "sm:border-r sm:border-slate-300",
              )}
            >
              <f.Icon className="h-9 w-9 shrink-0 text-ks-600" />
              <span className="whitespace-pre-line text-[15px] leading-[1.3] text-ink-900">{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
