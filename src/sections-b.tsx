import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { config } from "./config";
import { dayShort, fmtDate, inr, timeShort, useInView, usePricing, Reveal } from "./lib";
import { A, CountdownBoxes, CountdownLine, CtaButton, InstagramIcon, NamePlate, Placeholder, igUrl, SectionHead, TrustChips } from "./ui";

/* ═════════════════════ GLOBAL · DEV BANNER ═════════════════════ */
export function DevBanner() {
  if (!import.meta.env.DEV || config.paymentUrl) return null;
  return <div className="bg-danger px-4 py-1.5 text-center text-xs font-bold text-white">⚠ paymentUrl not set in config.ts</div>;
}

/* ═════════════════════ GLOBAL · ANNOUNCEMENT BAR ═════════════════════ */
export function AnnouncementBar() {
  const { early, price, nextPrice, nextDay } = usePricing();
  const Y = "font-extrabold";
  return (
    <div className="sticky top-0 z-40 whitespace-nowrap px-3 py-2 text-center text-[11px] font-bold leading-snug text-on-gold md:static md:text-xs" style={{ background: "linear-gradient(180deg,#FFE47A,#FFD23F)" }}>
      {early ? (
        <>
          <span className="hidden sm:inline">Early bird extended by popular demand · </span>
          <span className="sm:hidden">Early bird extended · </span>
          {nextPrice && <s className="opacity-50">{inr(nextPrice)}</s>} <span className={Y}>{inr(config.price)}</span> till 11:59 PM tonight
          {nextPrice && <span className="hidden sm:inline"> · From {nextDay}: <span className={Y}>{inr(nextPrice)}</span></span>}
        </>
      ) : (
        <><span className="live-dot mr-1 inline-block align-middle" /><b className="text-[#DC2626]">LIVE</b> · Seats filling fast · <span className={Y}>{inr(price)}</span>{config.regularPrice && <> <s className="opacity-50">{inr(config.regularPrice)}</s></>}<span className="hidden sm:inline"> · Live on {dayShort()}, {timeShort()}</span></>
      )}
    </div>
  );
}

/* ═════════════════════ GLOBAL · STICKY BOTTOM BAR ═════════════════════ */
export function StickyBar() {
  const { price, d, h, m, s, early } = usePricing();
  const [pastHero, setPastHero] = useState(false);
  const [finalVisible, setFinalVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero-cta-wrap");
    const fin = document.getElementById("final-close");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero); ios.push(io);
    }
    if (fin) {
      const io = new IntersectionObserver(([e]) => setFinalVisible(e.isIntersecting), { threshold: 0.05 });
      io.observe(fin); ios.push(io);
    }
    return () => ios.forEach((i) => i.disconnect());
  }, []);
  const show = pastHero && !finalVisible;
  return (
    <div aria-hidden={!show} {...({ inert: show ? undefined : "" } as object)}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-navy/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <div className="mx-auto flex max-w-[480px] items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2"><span className="accent text-[22px] font-extrabold leading-none">{inr(price)}</span>{config.regularPrice && <s className="text-sm font-bold text-ink-muted-dark/80">{inr(config.regularPrice)}</s>}</div>
          <div className="mt-1 text-[11px] text-ink-muted-dark tabular-nums">
            {early ? <>⏳ Early bird ends in <b className="text-white">{d}d {h}h {m}m {s}s</b></> : <span className="inline-flex items-center gap-1.5 font-bold text-white"><span className="live-dot" />Last few seats left</span>}
          </div>
        </div>
        <CtaButton small label={early ? `Claim my ${inr(price)} seat →` : `Book my seat · ${inr(price)} →`} />
      </div>
    </div>
  );
}
/** Reserves room so the fixed bar never covers the last content (no layout shift: always present on mobile). */
export const StickySpacer = () => <div aria-hidden className="h-[84px] bg-navy md:hidden" />;

/* ═════════════════════ S9 · PRICE BLOCK ═════════════════════ */
export function PriceBlock() {
  const { price, early } = usePricing();
  return (
    <section className="section section-dark !pt-4">
      <Reveal className="wrap">
        <div className="card-dark glow-gold relative overflow-hidden !p-6 text-center">
          <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
          {config.regularPrice && <p className="relative text-sm text-ink-muted-dark">Regular price <s>{inr(config.regularPrice)}</s></p>}
          <p className="relative mt-1 text-4xl font-extrabold">Today: <A>{inr(price)}</A></p>
          <div className="relative mt-4"><CountdownBoxes /></div>
          <CtaButton className="relative mt-6" label={early ? "Claim Early-Bird Seat →" : `Book my seat · ${inr(price)} →`} />
          <TrustChips className="relative mt-4" />
        </div>
      </Reveal>
    </section>
  );
}

/* ═════════════════════ S10 · MENTOR ═════════════════════ */
export function Mentor() {
  return (
    <section className="section section-dark">
      <div className="wrap md:max-w-4xl">
        <div className="md:grid md:grid-cols-2 md:items-center md:gap-12">
          <Reveal>
            <figure className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-2xl">
              <img src={config.host.portrait} alt={`${config.host.name} teaching`} loading="lazy" decoding="async" width={800} height={1000} className="aspect-[4/5] w-full object-cover" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
              <figcaption className="absolute bottom-4 left-4 right-4"><NamePlate /></figcaption>
            </figure>
          </Reveal>
          <div className="mt-10 md:mt-0">
            <Reveal>
              <p className="kicker mb-3">Meet your mentor</p>
              <h2 className="h2">Learn from the founder who has <A>built AI Infrastructure for 100+ businesses.</A> Not from someone who just talks about it.</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted-dark">{config.host.bio}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {config.host.highlights.map((h, i, arr) => (
                  <li key={h.title} className={`rounded-2xl border border-white/10 bg-white/[.03] p-3.5 ${arr.length % 2 && i === arr.length - 1 ? "col-span-2" : ""}`}>
                    <div className="text-xl" aria-hidden>{h.icon}</div>
                    <p className="mt-1.5 text-[15px] font-extrabold leading-tight text-white">{h.title}</p>
                    <p className="mt-1 text-xs leading-snug text-ink-muted-dark">{h.text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="chip !py-2"><img src="/brand/accord-white.png" alt="" width={18} height={18} loading="lazy" decoding="async" className="h-[18px] w-auto" /> Founder, Accord HQ</span>
              </div>
              <a href={igUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#5B8CFF]/60 px-5 text-sm font-bold text-white transition hover:bg-white/5 sm:w-auto">
                <InstagramIcon /> @{config.host.instagram} <span aria-hidden>→</span>
              </a>
              {config.host.reels.length === 3 && (
                <ul className="mt-5 grid grid-cols-3 gap-2.5">
                  {config.host.reels.map((r, i) => (
                    <li key={r.url}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-2xl border border-white/10" aria-label={`Watch reel ${i + 1} on Instagram`}>
                        <img src={r.img} alt="" loading="lazy" decoding="async" className="aspect-[9/16] w-full object-cover transition group-hover:scale-105" />
                        <span aria-hidden className="absolute inset-0 grid place-items-center bg-black/20"><span className="grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white">▶</span></span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
            {config.stats.length > 2 && (
              <div className="mt-6 grid grid-cols-3 gap-2">
                {config.stats.slice(0, 3).map((s) => (
                  <div key={s.label} className="card-dark !p-3 text-center">
                    <div className="accent text-2xl font-extrabold">{s.value}</div>
                    <div className="mt-1 text-[11px] leading-tight text-ink-muted-dark">{s.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {config.host.video && <BehindTheBuild />}
        <div className="mx-auto mt-8 max-w-[480px]"><CtaButton label="Learn Live with Pranav →" /></div>
      </div>
    </section>
  );
}

/** Muted b-roll that only loads/plays while on screen. */
function BehindTheBuild() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 }, false);
  const vid = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const tryPlay = () => {
    const v = vid.current; if (!v) return;
    v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
    const p = v.play();
    if (p) p.then(() => setBlocked(false)).catch(() => setTimeout(() => setBlocked(!!vid.current?.paused), 400));
  };
  useEffect(() => { if (inView) setArmed(true); }, [inView]);
  useEffect(() => {
    const v = vid.current; if (!v || !armed) return;
    if (!inView) { v.pause(); return; }
    tryPlay();
  }, [inView, armed]);
  return (
    <Reveal className="mt-10">
      <div ref={ref} className="card-dark grid items-center gap-5 !p-4 md:grid-cols-[260px_1fr] md:!p-6">
        <div className="relative mx-auto w-[220px] overflow-hidden rounded-[22px] border border-white/10 md:w-full">
          <video ref={vid} src={armed ? config.host.video : undefined} muted autoPlay loop playsInline preload="metadata" poster={config.host.videoPoster} width={540} height={960}
            onPlaying={() => setBlocked(false)} onPause={() => { if (inView) setTimeout(() => setBlocked(!!vid.current?.paused), 400); }} className="aspect-[9/16] w-full object-cover" aria-label="Pranav at work building AI systems">
          </video>
          {blocked && (
            <button type="button" onClick={tryPlay} aria-label="Play video" className="absolute inset-0 grid place-items-center bg-black/25">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-black/60 text-xl text-white ring-1 ring-white/30">▶</span>
            </button>
          )}
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy/70 px-2.5 py-1 text-[10px] font-extrabold tracking-[1.5px] backdrop-blur">
            <span className="live-dot" /> BEHIND THE BUILD
          </span>
        </div>
        <div className="text-center md:text-left">
          <p className="kicker mb-2">A normal workday</p>
          <h3 className="text-2xl font-extrabold leading-tight">Client calls, live builds, <A>real systems</A></h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-muted-dark">
            This is what the work actually looks like: talking to business owners, then building the AI systems they asked for. On 5 December you'll see one of those builds happen live.
          </p>
        </div>
      </div>
    </Reveal>
  );
}

/* ═════════════════════ S11 · TESTIMONIALS ═════════════════════ */
export function Testimonials() {
  const list = config.testimonials;
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  if (!list.length) return null;
  const go = (i: number) => {
    const el = track.current; if (!el) return;
    const n = Math.max(0, Math.min(list.length - 1, i));
    el.scrollTo({ left: (el.children[n] as HTMLElement).offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  return (
    <section className="section section-dark">
      <div className="wrap">
        <SectionHead kicker="Real attendees. Real words." title={<>Voices from the <A>NextGen community</A></>} />
        <div ref={track} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4"
          onScroll={(e) => { const el = e.currentTarget; setIdx(Math.round(el.scrollLeft / (el.clientWidth * 0.86))); }}>
          {list.map((t) => (
            <figure key={t.name} className="card-dark w-[86%] shrink-0 snap-center">
              <div className="text-gold" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className="mt-3 text-[15px] leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-4 flex items-center gap-3">
                <img src={t.photo} alt="" loading="lazy" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="font-extrabold">{t.name}</p>
                  <p className="text-xs text-ink-muted-dark">{t.role} <span className="ml-1 rounded-full bg-success/15 px-1.5 py-0.5 font-bold text-success">✓ Attendee</span></p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <button type="button" aria-label="Previous testimonial" onClick={() => go(idx - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15">←</button>
          <div className="flex gap-1.5">{list.map((_, i) => <button key={i} type="button" aria-label={`Go to testimonial ${i + 1}`} onClick={() => go(i)} className="grid h-11 w-5 place-items-center"><span className={`h-2 rounded-full transition-all ${i === idx ? "w-5 bg-gold" : "w-2 bg-white/30"}`} /></button>)}</div>
          <button type="button" aria-label="Next testimonial" onClick={() => go(idx + 1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/15">→</button>
        </div>
        <CtaButton className="mt-6" label="Join the Next Batch — Book My Seat →" />
      </div>
    </section>
  );
}

/* ═════════════════════ S12 · COMMUNITY ═════════════════════ */
export function Community() {
  const { price } = usePricing();
  const [p1, p2] = config.communityPhotos;
  const rows = [
    ["💬", "NextGen WhatsApp community", "Zoom link, reminders and updates — all in one place."],
    ["🧭", "Guidance after the webinar", "Ask questions as you take your first real steps."],
    ["🤝", "Peers on the same journey", "Learn alongside people starting just like you."],
    ["📈", "Real work discussed", "See what's being built and pitched every week."],
  ];
  const photo = (src: string | undefined, cls: string, icon: string) =>
    src ? <img src={src} alt="" loading="lazy" decoding="async" className={`object-cover ${cls}`} /> : <Placeholder icon={icon} className={cls} />;
  return (
    <section className="section section-light">
      <div className="wrap">
        <Reveal className="relative mb-10 h-[340px]">
          <div className="absolute left-0 top-0 h-[250px] w-[62%] -rotate-2 overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/60">{photo(p1, "h-full w-full", "💬")}</div>
          <div className="absolute bottom-0 right-0 h-[260px] w-[54%] rotate-2 overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-black/60">{photo(p2, "h-full w-full", "🤝")}</div>
          <span className="absolute bottom-3 left-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-navy/90 px-3.5 py-2 text-xs font-bold text-white shadow-lg">
            <span className="green-dot" /> NextGen WhatsApp community · active daily
          </span>
        </Reveal>
        <SectionHead light title={<>You won't be <A>learning alone.</A></>} sub="Most people quit because they get stuck with no one to ask. Here, the webinar is just the beginning." />
        <div className="card-light divide-y divide-white/5 !py-2">
          {rows.map(([e, t, b]) => (
            <div key={t} className="flex gap-4 py-4">
              <div className="emoji-tile" aria-hidden>{e}</div>
              <div><h3 className="font-extrabold">{t}</h3><p className="sub-light mt-0.5 text-sm">{b}</p></div>
            </div>
          ))}
        </div>
        <CtaButton className="mt-6" label={`Join the Community — ${inr(price)} →`} />
      </div>
    </section>
  );
}

/* ═════════════════════ S13 · GUARANTEE ═════════════════════ */
export function Guarantee() {
  const { price } = usePricing();
  if (!config.refundDays) return null;
  return (
    <section className="section section-light !pt-0">
      <Reveal className="wrap card-light !p-7 text-center">
        <div className="mx-auto grid h-32 w-32 place-items-center rounded-full p-1.5 shadow-[0_10px_40px_rgba(255,176,0,.35)]" style={{ background: "conic-gradient(from 0deg,#FFF1A8,#FFB000,#FFD23F,#E08A00,#FFF1A8)" }}>
          <div className="grid h-full w-full place-items-center rounded-full border-2 border-dashed border-on-gold/30" style={{ background: "linear-gradient(180deg,#FFF1A8,#FFD23F 45%,#FFB000)" }}>
            <div className="text-on-gold"><div className="text-3xl font-extrabold leading-none">100%</div><div className="mt-1 text-[10px] font-extrabold tracking-[1.5px]">MONEY BACK</div></div>
          </div>
        </div>
        <p className="kicker mb-3 mt-6">Zero-risk promise</p>
        <h2 className="h2">Learn something new — or get <A>every rupee back</A></h2>
        <p className="sub-light mt-3 text-[15px] leading-relaxed">
          Attend the full live webinar. If you feel you didn't learn anything new, message us within {config.refundDays} days of the webinar and we'll refund your full payment, as per our <Link to="/refund-policy" className="font-bold text-blue-light underline">Refund Policy</Link>.
        </p>
        <CtaButton className="mt-6" label={`Try It Risk-Free for ${inr(price)} →`} />
        <TrustChips className="mt-4" />
      </Reveal>
    </section>
  );
}

/* ═════════════════════ S14 · FAQ ═════════════════════ */
export function Faq() {
  const faqs: [string, React.ReactNode][] = [
    ["How will I get the webinar link?", "Right after payment you'll land on a confirmation page with our WhatsApp community link. Join it: the Zoom link and reminders are shared there and sent to your email before the webinar."],
    ["When is the webinar, and how long is it?", `${fmtDate({ weekday: "long" })}, ${fmtDate({ day: "numeric" })} ${fmtDate({ month: "long" })}, ${timeShort()}, live on Zoom. It runs for about ${config.durationLabel}, including live Q&A.`],
    ["I'm a student. Is this for me?", "Yes. You'll learn a skill businesses actually pay for, and you can start building it alongside college."],
    ["I have zero knowledge of AI. Can I join?", "Yes. We start from the absolute basics and explain everything simply, in Tamil."],
    ["In which language is the webinar?", "Tamil, with technical terms in English where needed."],
    ["I have a full-time job. Can I really do this?", "Yes. The model is designed to run alongside a job, in a few focused hours a week."],
    ["Do I need to know coding?", "No. Everything uses no-code tools."],
    ["Is this a get-rich-quick scheme?", "No. It's a real skill that takes effort to apply. We show you how the model works, and results depend on you."],
    ["What do I need to attend?", "A phone or laptop with a stable internet connection and the Zoom app. A laptop is better if you want to follow along."],
    ["Is the payment secure?", "Yes. Payments go through Razorpay, India's trusted payment gateway, by UPI, card or net banking. We never see your card details."],
    ["I paid but didn't see the WhatsApp link. What now?", <>Message us on WhatsApp at <b className="text-white">{config.supportWhatsApp}</b> or email <b className="text-white">{config.supportEmail}</b> with your payment ID and we'll add you.</>],
    ["Will there be a recording?", config.recordingAnswer],
    ["What if I don't find it useful?", config.refundDays
      ? <>Attend the full live webinar. If you feel you didn't learn anything new, message us within {config.refundDays} days of the webinar for a full refund. Details in our <Link to="/refund-policy" className="font-bold text-gold underline">refund policy</Link>.</>
      : <>See our <Link to="/refund-policy" className="font-bold text-gold underline">refund policy</Link>.</>],
  ];
  const [open, setOpen] = useState(0);
  return (
    <section className="section section-dark">
      <div className="wrap">
        <SectionHead kicker="FAQ" title={<>Questions? <A>Answered.</A></>} />
        <div className="space-y-2.5">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className={`card-dark !p-0 ${isOpen ? "!border-gold/40" : ""}`}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-extrabold">
                    {q}
                    <span aria-hidden className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 text-lg text-gold transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="px-5 pb-5 text-[15px] leading-relaxed text-ink-muted-dark">{a}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════ S15 · FINAL CLOSE ═════════════════════ */
export function FinalClose() {
  const { price, early } = usePricing();
  const steps = [
    ["Book your seat", "takes under a minute on our secure checkout."],
    ["Join WhatsApp", "you'll get the Zoom link and reminders there."],
    ["Show up Saturday", "learn live, ask questions, unlock the live-attendee offer."],
  ];
  return (
    <section id="final-close" className="section section-hero overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-blue-core/25 blur-3xl" />
      <div className="wrap relative">
        <SectionHead kicker="One decision. One Saturday." title={<>This Saturday can change <A>the next 5 years</A> of your income.</>} />
        <Reveal>
          <p className="-mt-3 mb-8 text-center text-[15px] leading-relaxed text-ink-muted-dark">
            Everyone building with AI today started where you are now — zero knowledge, a few doubts, and one decision to learn. <b className="text-white">{config.durationLabel}. {inr(price)}. In Tamil.</b> That's all it takes to find out if this path is right for you.
          </p>
        </Reveal>
        <ol className="space-y-3">
          {steps.map(([t, b], i) => (
            <Reveal key={t} className="card-dark flex items-center gap-4 !border-white/10 !bg-white/[.03]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg font-extrabold text-on-gold" style={{ background: "linear-gradient(180deg,#FFF1A8,#FFD23F 45%,#FFB000)" }}>{i + 1}</span>
              <p className="text-[15px] text-ink-muted-dark"><b className="text-white">{t}</b> — {b}</p>
            </Reveal>
          ))}
        </ol>

        <div id="register" className="card-dark glow-gold mt-8 scroll-mt-6 !bg-navy !p-6 text-center">
          <p className="text-sm font-bold text-ink-muted-dark">📅 {fmtDate({ weekday: "long" })}, {fmtDate({ day: "2-digit" })} {fmtDate({ month: "short" })} {fmtDate({ year: "numeric" })} · {timeShort().replace(":00", "")} · Zoom</p>
          <div className="my-3 flex items-center justify-center gap-3">
            <span className="accent text-5xl font-extrabold">{inr(price)}</span>
            {config.regularPrice && <s className="text-xl font-bold text-ink-muted-dark">{inr(config.regularPrice)}</s>}
          </div>
          <CountdownBoxes />
          <CtaButton className="mt-6" label={early && config.priceAfterEarlyBird ? "Secure My Seat Before the Price Jumps →" : "Secure My Seat →"} />
          <TrustChips className="mt-4" />
          <CountdownLine className="mt-4 text-ink-muted-dark" />
        </div>

        {config.refundDays && (
          <div className="mt-4 rounded-2xl border border-success/40 bg-success/15 px-4 py-3 text-center text-sm font-bold text-white">
            🛡 {config.refundDays}-day money-back guarantee · attend live, learn nothing new, get a full refund
          </div>
        )}
      </div>
    </section>
  );
}

/* ═════════════════════ S16 · FOOTER ═════════════════════ */
export const DISCLAIMER = "Results are not typical and depend on individual effort and market conditions. This webinar is educational and does not guarantee any income. This site is not part of, or endorsed by, Meta or Google.";

export function Footer() {
  const links = [["/privacy", "Privacy Policy"], ["/terms", "Terms"], ["/refund-policy", "Refund Policy"], ["/contact", "Contact"]];
  return (
    <footer className="border-t border-white/10 bg-navy px-4 py-10 text-center">
      <div className="wrap">
        <img src="/brand/lockup-color-transparent-whitetext.webp" alt="NextGen Collective" width={560} height={177} loading="lazy" className="mx-auto h-10 w-auto" />
        <nav aria-label="Legal" className="mt-6 flex flex-wrap justify-center gap-x-1 text-sm font-bold">
          {links.map(([to, l], i) => (
            <span key={to} className="flex items-center">
              {i > 0 && <span aria-hidden className="text-white/30">·</span>}
              <Link to={to} className="inline-flex min-h-[44px] items-center px-2 text-ink-muted-dark hover:text-white">{l}</Link>
            </span>
          ))}
        </nav>
        <p className="mt-4 text-xs text-ink-muted-dark">© 2026 {config.brand}. All rights reserved.</p>
        <p className="mx-auto mt-4 max-w-md text-[11px] leading-relaxed text-ink-muted-dark/80">{DISCLAIMER}</p>
      </div>
    </footer>
  );
}
