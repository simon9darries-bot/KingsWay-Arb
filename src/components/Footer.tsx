import { Logo } from "./Logo";
import { LiveDot } from "./ui";
import { NAV_ITEMS, scrollToId } from "../lib/nav";

const PLATFORM = ["markets", "opportunities", "analytics"];
const COMPANY = ["universe", "about"];

function FooterLink({ id }: { id: string }) {
  const item = NAV_ITEMS.find((n) => n.id === id);
  if (!item) return null;
  return (
    <li>
      <button
        type="button"
        onClick={() => scrollToId(id)}
        className="cursor-pointer text-[14px] text-slate-400 transition-colors hover:text-white"
      >
        {item.label}
      </button>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-[1680px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="inline-block">
              <Logo dark />
            </div>
            <p className="mt-5 max-w-[400px] text-[14px] leading-[1.6] text-slate-400">
              Global cryptocurrency market intelligence. Real-time data, smart analysis and powerful arbitrage opportunities
              across the world&apos;s largest crypto markets.
            </p>
            <div className="mt-5 flex items-center gap-2 text-[14px] text-slate-300">
              <LiveDot /> All systems operational · 10 exchanges connected
            </div>
          </div>
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.12em] text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5">
              {PLATFORM.map((id) => (
                <FooterLink key={id} id={id} />
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.12em] text-white">Company</h4>
            <ul className="mt-4 space-y-2.5">
              {COMPANY.map((id) => (
                <FooterLink key={id} id={id} />
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] leading-[1.6] text-slate-500 md:flex-row md:items-start md:justify-between">
          <p>© {new Date().getFullYear()} Kingsway Arbitrage Intelligence. All rights reserved.</p>
          <p className="md:max-w-[640px] md:text-right">
            Market data shown on this page is simulated for demonstration purposes and does not constitute investment advice.
            Crypto assets are volatile — you may lose your capital.
          </p>
        </div>
      </div>
    </footer>
  );
}
