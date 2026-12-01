import type { ReactNode } from "react";
import { config, RAZORPAY_URL } from "./config";
import { track, useCountdown, usePricing, useToast, withUtms, Reveal } from "./lib";

/* ───────── CTA: the ONLY component that opens the payment link ───────── */
export function CtaButton({ label, small = false, className = "", id }: { label: string; small?: boolean; className?: string; id?: string }) {
  const toast = useToast();
  const { price } = usePricing();
  const onClick = () => {
    if (!RAZORPAY_URL) {
      console.log("[CTA] payment link not set");
      document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "center" });
      toast("Registrations open shortly — check back soon");
      return;
    }
    const dest = withUtms(RAZORPAY_URL);
    // Fire InitiateCheckout first; give the beacon a moment before leaving (same tab, no new window).
    if (track("InitiateCheckout", { value: price, currency: "INR" })) setTimeout(() => window.location.assign(dest), 150);
    else window.location.assign(dest);
  };
  return (
    <button type="button" id={id} onClick={onClick} className={`btn-gold ${small ? "btn-gold-sm" : ""} ${className}`}>
      <span>{label.replace(/\s*→\s*$/, "")}</span>
      <span aria-hidden>→</span>
    </button>
  );
}

/* ───────── Countdown line ───────── */
export function CountdownLine({ className = "" }: { className?: string }) {
  const { text, earlyBirdClosed, done } = usePricing();
  if (earlyBirdClosed) return <p className={`text-center text-sm font-bold ${className}`}>⏳ Early bird closed</p>;
  if (done) return null; // deadline passed → countdown disappears
  return (
    <p className={`text-center text-sm ${className}`}>
      ⏳ Early bird ends in <b className="tabular-nums">{text}</b>
    </p>
  );
}

export function CountdownBoxes() {
  const { d, h, m, s, done } = useCountdown();
  const items: [number, string][] = [[d, "DAYS"], [h, "HRS"], [m, "MIN"], [s, "SEC"]];
  if (done) return null; // deadline passed → countdown disappears
  return (
    <>
    <p className="mb-2 text-center text-[11px] font-extrabold tracking-[2px] text-ink-muted-dark">EARLY BIRD ENDS IN</p>
    <div className="grid grid-cols-4 gap-2" role="timer" aria-label={`Early bird ends in ${d} days ${h} hours ${m} minutes`}>
      {items.map(([v, l]) => (
        <div key={l} className="rounded-2xl border border-white/10 bg-navy p-2.5 text-center shadow-[inset_0_0_0_1px_rgba(255,210,63,.15)]">
          <div className="accent text-3xl font-extrabold tabular-nums">{String(v).padStart(2, "0")}</div>
          <div className="mt-0.5 text-[10px] font-bold tracking-[2px] text-ink-muted-dark">{l}</div>
        </div>
      ))}
    </div>
    </>
  );
}

/* ───────── Trust chips ───────── */
export function TrustChips({ className = "" }: { className?: string }) {
  const chips = [
    "🔒 Secure payment",
    config.refundDays ? `🛡 ${config.refundDays}-day guarantee` : null,
    "💻 Live on Zoom",
    "🎙 Tamil",
    "🌱 Beginner-friendly",
  ].filter(Boolean) as string[];
  return (
    <ul className={`flex flex-wrap justify-center gap-2 ${className}`}>
      {chips.map((c) => <li key={c} className="chip">{c}</li>)}
    </ul>
  );
}

/* ───────── Section header ───────── */
export function SectionHead({ kicker, title, sub, light = false }: { kicker?: ReactNode; title: ReactNode; sub?: ReactNode; light?: boolean }) {
  return (
    <Reveal className="mb-8 text-center">
      {kicker && <p className="kicker mb-3">{kicker}</p>}
      <h2 className="h2">{title}</h2>
      {sub && <p className={`mx-auto mt-3 max-w-md text-[15px] leading-relaxed ${light ? "sub-light" : "sub-dark"}`}>{sub}</p>}
    </Reveal>
  );
}

export const A = ({ children }: { children: ReactNode }) => <span className="accent">{children}</span>;

export function Verified() {
  return (
    <svg aria-label="Verified" role="img" viewBox="0 0 24 24" className="inline h-[18px] w-[18px] align-[-3px]">
      <path fill="#2154E6" d="M12 1.5l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3 1 3-2.6 1.9-1 3-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3L2.6 15.8l1-3-1-3 2.6-1.9 1-3 3.2.1z" />
      <path fill="#fff" d="M10.4 15.6l-3.2-3.2 1.4-1.4 1.8 1.8 4.8-4.8 1.4 1.4z" />
    </svg>
  );
}

export function NamePlate({ className = "" }: { className?: string }) {
  return (
    <div className={`glass rounded-2xl px-4 py-2.5 ${className}`}>
      <p className="text-base font-extrabold text-white">{config.host.name} {config.host.verified && <Verified />}</p>
      <p className="text-xs text-white/85">{config.host.shortTitle}</p>
      <a href={igUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-white hover:underline">
        <InstagramIcon className="h-3.5 w-3.5" /> @{config.host.instagram}
        {config.host.instagramFollowers && <span className="font-medium text-white/70">· {config.host.instagramFollowers} followers</span>}
      </a>
    </div>
  );
}

export const igUrl = `https://instagram.com/${config.host.instagram}`;

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Branded placeholder for images that haven't been supplied yet. */
export function Placeholder({ icon, label, className = "" }: { icon: string; label?: string; className?: string }) {
  return (
    <div className={`relative grid place-items-center overflow-hidden ${className}`} style={{ background: "radial-gradient(90% 90% at 20% 10%, #5B8CFF 0%, #2154E6 45%, #0E2A8C 100%)" }} aria-hidden>
      <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
      <div className="relative text-center">
        <div className="text-5xl drop-shadow-lg">{icon}</div>
        {label && <div className="mt-2 text-xs font-bold uppercase tracking-[2px] text-white/80">{label}</div>}
      </div>
    </div>
  );
}

export const Check = ({ color = "#22C55E" }: { color?: string }) => (
  <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-extrabold" style={{ background: color + "26", color }}>✓</span>
);
export const Cross = () => (
  <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-danger/15 text-[11px] font-extrabold text-danger">✕</span>
);
