import { useEffect, useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { Logo } from "./Logo";
import { PrimaryButton } from "./ui";
import { scrollToId } from "../lib/nav";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-mist-50 px-4 text-[15px] text-ink-900 outline-none transition placeholder:text-ink-300 focus:border-ks-400 focus:bg-white focus:ring-4 focus:ring-ks-100";

export function GetStartedModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    setDone(false);
    setError(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setDone(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="get-started-title"
    >
      <div
        className="relative w-full max-w-[480px] rounded-3xl bg-white p-8 shadow-float animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-mist-100 hover:text-ink-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-block">
          <Logo variant="compact" />
        </div>

        {done ? (
          <div className="mt-6">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-green-600">
              <Check className="h-7 w-7" strokeWidth={2.5} />
            </div>
            <h2 id="get-started-title" className="mt-4 font-serif text-[30px] font-bold leading-[1.1] text-ink-900">
              You&apos;re in, {name.trim()}.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink-700">
              We&apos;ve sent a confirmation link to <span className="font-semibold text-ink-900">{email.trim()}</span>. Your
              workspace will scan all 10 exchanges with a 6% threshold by default.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryButton
                onClick={() => {
                  onClose();
                  scrollToId("markets");
                }}
              >
                Explore Markets
              </PrimaryButton>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-[52px] cursor-pointer items-center rounded-full px-6 text-[16px] font-semibold text-ink-700 transition-colors hover:bg-mist-100"
              >
                Back to page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-6">
            <h2 id="get-started-title" className="font-serif text-[30px] font-bold leading-[1.1] text-ink-900">
              Create your Kingsway account
            </h2>
            <p className="mt-2 text-[15px] leading-[1.6] text-ink-700">
              Get real-time arbitrage alerts across 10 exchanges and 1000+ trading pairs.
            </p>
            <label className="mt-6 block text-[13px] font-semibold text-ink-900">
              Full name
              <input
                className={`${inputClass} mt-1.5 font-normal`}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                autoComplete="name"
              />
            </label>
            <label className="mt-4 block text-[13px] font-semibold text-ink-900">
              Work email
              <input
                className={`${inputClass} mt-1.5 font-normal`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@fund.com"
                autoComplete="email"
              />
            </label>
            {error && <p className="mt-3 text-[13px] font-medium text-red-500">{error}</p>}
            <div className="mt-6">
              <PrimaryButton type="submit" className="w-full">
                Create free account
              </PrimaryButton>
            </div>
            <p className="mt-3 text-center text-[12px] text-ink-500">No credit card required. Cancel anytime.</p>
          </form>
        )}
      </div>
    </div>
  );
}
