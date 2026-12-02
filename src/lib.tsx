import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { config } from "./config";

/* ───────────────────────── Countdown (one shared ticker) ───────────────── */
const listeners = new Set<(n: number) => void>();
let timer: number | undefined;
function subscribe(fn: (n: number) => void) {
  listeners.add(fn);
  if (!timer) timer = window.setInterval(() => { const n = Date.now(); listeners.forEach((l) => l(n)); }, 1000);
  return () => { listeners.delete(fn); if (!listeners.size) { clearInterval(timer); timer = undefined; } };
}

export function useCountdown(targetISO = config.earlyBirdEndsISO) {
  // During pre-render + hydration use the build timestamp so server and browser HTML match; real time right after.
  const [now, setNow] = useState(() => (globalThis as { __PRERENDER_NOW?: number }).__PRERENDER_NOW ?? Date.now());
  useEffect(() => { setNow(Date.now()); return subscribe(setNow); }, []);
  const ms = Math.max(0, new Date(targetISO).getTime() - now);
  const d = Math.floor(ms / 864e5), h = Math.floor((ms / 36e5) % 24), m = Math.floor((ms / 6e4) % 60), s = Math.floor((ms / 1e3) % 60);
  return { d, h, m, s, done: ms === 0, text: `${d}d ${h}h ${m}m ${s}s` };
}

/** Price that applies right now, after the real early-bird deadline. */
export function usePricing() {
  const c = useCountdown();
  const price = c.done && config.priceAfterEarlyBird ? config.priceAfterEarlyBird : config.price;
  const earlyBirdClosed = c.done && !config.priceAfterEarlyBird;
  const early = !c.done; // early-bird window still open
  const nextPrice = config.priceAfterEarlyBird; // price after the deadline (struck-through while early)
  // Day the higher price starts, e.g. "3 Dec" (IST)
  const nextDay = new Date(new Date(config.earlyBirdEndsISO).getTime() + 1000).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
  return { ...c, price, earlyBirdClosed, early, nextPrice, nextDay };
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/* ───────────────────────── Dates (always IST) ──────────────────────────── */
const IST = "Asia/Kolkata";
export const webinarDate = new Date(config.dateISO);
export const fmtDate = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { timeZone: IST, ...o }).format(webinarDate);
export const dateLong = () => `${fmtDate({ day: "2-digit" })} ${fmtDate({ month: "short" })} ${fmtDate({ year: "numeric" })} (${fmtDate({ weekday: "short" })})`;
export const timeShort = () => fmtDate({ hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s?(am|pm)/i, (x) => " " + x.trim().toUpperCase()) + " IST";
export const dayShort = () => `${fmtDate({ weekday: "short" })}, ${fmtDate({ day: "numeric" })} ${fmtDate({ month: "short" })}`;

/* ───────────────────────── Meta Pixel ──────────────────────────────────── */
type Fbq = ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }

/** True only when a real numeric Pixel ID is configured – otherwise the pixel stays fully off. */
export const pixelEnabled = /^\d{6,20}$/.test(config.metaPixelId);

/** Loads the Meta Pixel base code once (PageView for the first page is sent by <RouteTracker/>). */
export function initPixel() {
  if (!pixelEnabled || window.fbq) return;
  const f: Fbq = function (...args: unknown[]) { f.callMethod ? f.callMethod(...args) : f.queue!.push(args); } as Fbq;
  f.queue = []; f.loaded = true; f.version = "2.0"; f.push = f;
  window.fbq = f; window._fbq = f;
  const s = document.createElement("script");
  s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  f("init", config.metaPixelId);
}
/** Returns true if the event was sent to the pixel. */
export const track = (event: string, params?: Record<string, unknown>) => {
  if (!pixelEnabled || !window.fbq) return false;
  window.fbq("track", event, params);
  return true;
};

/** Fires PageView on first load and on every client-side route change. */
export function RouteTracker() {
  const { pathname } = useLocation();
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (last.current === pathname) return; // StrictMode double-effect guard
    const first = last.current === null;
    last.current = pathname;
    // index.html's <head> already sent the first PageView (pixel starts before the app loads)
    if (first && (window as { __fbHeadPV?: boolean }).__fbHeadPV) return;
    track("PageView");
  }, [pathname]);
  return null;
}

/** Sets a page's <title> and optional robots meta while it is mounted. */
export function usePageMeta(title: string, robots?: string) {
  useEffect(() => {
    document.title = title;
    if (!robots) return;
    const m = document.createElement("meta");
    m.name = "robots"; m.content = robots;
    document.head.appendChild(m);
    return () => m.remove();
  }, [title, robots]);
}

/* ───────────────────────── UTM passthrough ─────────────────────────────── */
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
export function captureUtms() {
  try {
    const q = new URLSearchParams(location.search);
    const found: Record<string, string> = {};
    UTM_KEYS.forEach((k) => { const v = q.get(k); if (v) found[k] = v; });
    if (Object.keys(found).length) sessionStorage.setItem("ng_utm", JSON.stringify(found));
  } catch { /* storage blocked – fine */ }
}
export function withUtms(url: string) {
  try {
    const u = new URL(url);
    const live = new URLSearchParams(location.search);
    let saved: Record<string, string> = {};
    try { saved = JSON.parse(sessionStorage.getItem("ng_utm") || "{}"); } catch { /* ignore */ }
    UTM_KEYS.forEach((k) => { const v = live.get(k) || saved[k]; if (v && !u.searchParams.has(k)) u.searchParams.set(k, v); });
    return u.toString();
  } catch { return url; }
}

/* ───────────────────────── Toast ───────────────────────────────────────── */
const ToastCtx = createContext<(msg: string) => void>(() => {});
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const t = useRef<number>();
  const show = useCallback((m: string) => { setMsg(m); clearTimeout(t.current); t.current = window.setTimeout(() => setMsg(null), 3000); }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4">
        {msg && (
          <div className="pointer-events-auto rounded-full border border-white/15 bg-navy/95 px-5 py-3 text-sm font-bold text-white shadow-2xl backdrop-blur">
            {msg}
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);

/* ───────────────────────── In-view helpers ─────────────────────────────── */
export function useInView<T extends Element>(opts: IntersectionObserverInit = { threshold: 0.15 }, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (e.isIntersecting && once) io.disconnect();
    }, opts);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, inView] as const;
}

export function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  return <Tag ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`}>{children}</Tag>;
}
