import darkWaves from "../assets/dark-waves.jpg";
import { IconBarsArrow, IconCube, IconGlobe, IconTarget } from "./icons";
import { PrimaryButton } from "./ui";
import { scrollToId } from "../lib/nav";
import { cn } from "../utils/cn";

const STATS = [
  { Icon: IconGlobe, value: "10", label: "Exchanges" },
  { Icon: IconCube, value: "1000+", label: "Trading Pairs" },
  { Icon: IconTarget, value: "6%+", label: "Threshold" },
  { Icon: IconBarsArrow, value: "Real-Time", label: "Insights" },
];

export function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <img
        src={darkWaves}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] w-full select-none object-cover object-bottom opacity-90 [mask-image:linear-gradient(to_top,black_40%,transparent)]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900/75 to-navy-900/10" />

      <div className="relative mx-auto grid max-w-[1680px] items-center gap-12 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-[minmax(0,600px)_1fr] lg:gap-16 lg:px-12 lg:pt-7">
        <div>
          <div className="h-[3px] w-[115px] bg-ks-500" />
          <h2 className="mt-2.5 text-[32px] font-bold leading-[1.15]">Unlock Global Opportunities</h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.4] text-slate-100">
            Kingsway scans 10 exchanges, analyses 1000+ trading pairs,
            <br className="hidden sm:block" /> and finds the most profitable opportunities for you.
          </p>
          <div className="mt-4">
            <PrimaryButton onClick={() => scrollToId("markets")}>Explore Markets</PrimaryButton>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0 lg:-mt-12">
          {STATS.map((s, i) => (
            <li
              key={s.label}
              className={cn(
                "flex flex-col items-center px-2 py-8 text-center",
                i > 0 && "border-slate-500/60 sm:border-l",
                i === 1 && "border-l",
              )}
            >
              <s.Icon className="h-10 w-10 text-white" />
              <div className="mt-2.5 whitespace-nowrap text-[28px] font-bold leading-none tabular-nums 2xl:text-[32px]">{s.value}</div>
              <div className="mt-1.5 text-[16px] leading-none text-slate-100">{s.label}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
