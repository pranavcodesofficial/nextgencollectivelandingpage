import { useEffect, useState } from "react";
import { config } from "./config";
import { dateLong, dayShort, inr, timeShort, track, useInView, usePricing, Reveal } from "./lib";
import { A, Check, CountdownLine, Cross, CtaButton, NamePlate, Placeholder, SectionHead } from "./ui";

/* ═════════════════════ S1 · HERO ═════════════════════ */
export function Hero() {
  const { price, text, earlyBirdClosed, early, nextPrice } = usePricing();
  const showSeats = config.seatsCap != null && config.seatsTaken != null;
  const pct = showSeats ? Math.min(100, Math.round((config.seatsTaken! / config.seatsCap!) * 100)) : 0;

  return (
    <header className="section-hero relative overflow-hidden px-4 pb-14 pt-5 md:pb-20">
      {/* Tamil strip */}
      <div aria-hidden className="pointer-events-none absolute -right-[42px] top-[18px] z-10 w-[160px] rotate-45 py-1 text-center shadow-lg md:-right-[40px] md:top-[34px]"
        style={{ background: "linear-gradient(180deg,#FFF1A8,#FFD23F 45%,#FFB000)" }}>
        <span className="tamil text-[13px] font-black text-on-gold">தமிழில்</span>
      </div>
      {/* soft light orbs */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-blue-core/25 blur-3xl" />

      <div className="relative mx-auto max-w-[480px] md:grid md:max-w-6xl md:grid-cols-[1fr_440px] md:items-start md:gap-14">
        <div>
          {/* top row */}
          <div className="mb-6 flex items-center justify-between gap-2 pr-[64px] md:pr-16">
            <img src="/brand/lockup-color-transparent-whitetext.webp" alt="NextGen Collective" width={560} height={177} className="h-9 w-auto min-[380px]:h-10 md:h-12" />
            <span className="inline-flex items-center gap-2 rounded-full border border-danger/50 bg-danger/15 shrink-0 px-2.5 py-1.5 text-[10px] font-extrabold tracking-[1.2px]">
              <span className="live-dot" /> LIVE WEBINAR
            </span>
          </div>

          <ul className="mb-5 flex flex-wrap gap-2">
            <li className="chip">🎙 Live in <span className="text-gold">Tamil</span></li>
            <li className="chip">🎓 Students &amp; professionals</li>
            <li className="chip">🌱 Beginner friendly</li>
            <li className="chip">⏱ {config.durationLabel.replace(" hours", "-hour")} masterclass</li>
          </ul>

          <h1 className="h1 md:!text-[60px]">Start 2027 by making <A>money with AI</A></h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted-dark md:text-lg">
            Learn to build AI systems that businesses pay for — and <b className="text-white">build a side income while you study or work</b>. Bonus: the same skills <b className="text-white">future-proof your career</b>. No coding, no experience needed. Taught in Tamil.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <InfoCard icon="📅" label="DATE" value={dateLong()} />
            <InfoCard icon="🕕" label="TIME" value={timeShort()} />
            <InfoCard icon="💻" label="WHERE" value={config.platform} wide />
          </div>

          {early && (
            <p className="mt-6 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-extrabold tracking-[2px] text-gold">⚡ EARLY-BIRD PRICE</span>
            </p>
          )}
          <div className={`${early ? "mt-2" : "mt-6"} flex flex-wrap items-center justify-center gap-3 md:justify-start`}>
            {early ? (
              <>
                <span className="text-[44px] font-extrabold leading-none text-[#FFD23F]">{inr(price)}</span>
                {nextPrice && <s className="text-xl font-bold text-ink-muted-dark/80">{inr(nextPrice)}</s>}
                <span className="flex w-full flex-col text-center text-xs font-bold leading-tight text-ink-muted-dark sm:w-auto sm:text-left">Final day of early bird<span className="mt-0.5 font-semibold opacity-80">(extended due to popular demand)</span></span>
              </>
            ) : (
              <>
                <span className="text-[44px] font-extrabold leading-none text-[#FFD23F]">{inr(price)}</span>
                {config.regularPrice && <s className="text-xl font-bold text-ink-muted-dark/80">{inr(config.regularPrice)}</s>}
              </>
            )}
          </div>
          {!early && (
            <p className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-white md:justify-start">
              <span className="live-dot" /> Last few seats left · Live on {dayShort()}
            </p>
          )}

          <div className="mt-5" id="hero-cta-wrap">
            <CtaButton label={early ? `Claim my ${inr(price)} seat →` : `Book my seat · ${inr(price)} →`} />
          </div>
          <p className="mt-3 text-center text-xs text-ink-muted-dark md:text-left">Secure payment · {config.refundDays}-day money-back guarantee</p>

          {showSeats && (
            <div className="card-dark mt-5 !bg-navy/60 backdrop-blur">
              <div className="flex items-center justify-between text-sm font-bold">
                <span>🔥 Seats filling fast</span><span className="text-gold">{pct}% booked</span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#FFD23F,#FFB000,#F97316)" }} />
              </div>
              <p className="mt-3 text-xs text-ink-muted-dark">
                {earlyBirdClosed ? "⚡ Early bird closed" : <>⚡ Early-bird {inr(config.price)} ends in <b className="tabular-nums text-white">{text}</b>{config.priceAfterEarlyBird && <> · then {inr(config.priceAfterEarlyBird)}</>}</>}
              </p>
            </div>
          )}
        </div>

        <div className="mt-10 md:mt-2">
          <HostCard />
        </div>
      </div>
    </header>
  );
}

function InfoCard({ icon, label, value, wide }: { icon: string; label: string; value: string; wide?: boolean }) {
  return (
    <div className={`rounded-2xl border border-white/15 bg-navy/35 p-4 backdrop-blur-sm ${wide ? "col-span-2" : ""}`}>
      <p className="text-[11px] font-bold tracking-[2px] text-ink-muted-dark"><span aria-hidden>{icon}</span> {label}</p>
      <p className="mt-1 text-[17px] font-extrabold">{value}</p>
    </div>
  );
}

function HostCard() {
  const badgePos = ["left-3 top-6", "right-3 top-24", "left-3 top-48", "right-3 top-64"];
  return (
    <figure className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 shadow-2xl shadow-black/60"
      style={{ background: "radial-gradient(60% 50% at 50% 40%, rgba(33,84,230,.75) 0%, rgba(14,42,140,.45) 45%, #07080C 100%)" }}>
      {/* gold ring + photo medallion */}
      <div className="absolute left-1/2 top-[44%] aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute -inset-3 rounded-full border border-gold/60 shadow-[0_0_60px_rgba(255,210,63,.25)]" />
        <div className="absolute -inset-7 rounded-full border border-white/10" />
        <img src={config.host.photo} alt={`${config.host.name}, your host`} width={720} height={851} {...{ fetchpriority: "high" }}
          className="h-full w-full rounded-full object-cover object-[50%_18%] shadow-2xl" />
      </div>
      {config.stats.slice(0, 4).map((s, i) => (
        <div key={s.label} className={`glass floaty absolute rounded-xl px-3 py-2 text-left ${badgePos[i]}`} style={{ animationDelay: `${i * 0.8}s` }}>
          <div className="text-lg font-extrabold text-gold">{s.value}</div>
          <div className="text-[10px] font-bold text-white/90">{s.label}</div>
        </div>
      ))}
      <figcaption className="absolute bottom-4 left-4 right-4"><NamePlate /></figcaption>
    </figure>
  );
}

/* ═════════════════════ S2 · BE HONEST ═════════════════════ */
export function BeHonest() {
  const items = [
    ["😟", "Stuck with one income source?", "Layoffs and price rises don't send a warning. One pay cheque — or pocket money — leaves you exposed."],
    ["🔁", "Your 9–5 isn't building wealth?", "Your job pays the bills, but it isn't giving you the freedom you want."],
    ["🎓", "Degree, but no real skill?", "College teaches theory. Businesses pay for skills you can actually use — and nobody's teaching those."],
    ["🎯", <>Want a <i>real</i> side income?</>, "Not random gigs — a skill businesses actually pay for, that you control."],
  ] as const;
  return (
    <section className="section section-light">
      <div className="wrap">
        <SectionHead light kicker="Be honest with yourself" title={<>Is your salary or pocket money your <A>only income?</A></>} sub="If any of these sound familiar, this webinar was built for you." />
        <div className="space-y-3">
          {items.map(([e, t, b], i) => (
            <Reveal key={i} className="card-light">
              <div className="emoji-tile" aria-hidden>{e}</div>
              <h3 className="mt-3 text-lg font-extrabold">{t}</h3>
              <p className="sub-light mt-1 text-[15px] leading-relaxed">{b}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="card-dark glow-gold mt-5 !bg-navy text-center text-white">
          <p className="text-[17px] font-bold leading-relaxed">If you said ‘yes’ even once — <A>AI systems</A> could be your way out. Let us show you how, live, in Tamil.</p>
          <CtaButton className="mt-5" label="Yes, I want a second income →" />
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════════════════ S3 · MYTHS ═════════════════════ */
export function Myths() {
  const myths = [
    ["I need to know coding", "You'll build with no-code tools, step by step"],
    ["I need big money to start", "Start with free and low-cost tools you already have"],
    ["Businesses won't pay a beginner", "Local businesses pay for results — we show you which ones and how to pitch"],
    ["AI is too technical for me", "Everything explained simply, in Tamil"],
  ];
  return (
    <section className="section section-dark">
      <div className="wrap">
        <SectionHead kicker="What's holding most people back" title={<>AI income is <A>not</A> only for coders</>} sub={`These four myths stop most people from starting. In ${config.durationLabel}, we'll break every one of them.`} />
        <div className="grid gap-3">
          {myths.map(([m, t], i) => (
            <Reveal key={m} className="card-dark">
              <p className="text-[11px] font-bold tracking-[2px] text-ink-muted-dark">MYTH #{i + 1}</p>
              <p className="mt-2 flex gap-2.5 text-[15px] text-ink-muted-dark"><Cross /><s className="decoration-danger/70">{m}</s></p>
              <div className="my-3 h-px bg-white/10" />
              <p className="flex gap-2.5 text-[15px] font-bold"><Check />{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════ S4 · PICTURE DECEMBER 2027 ═════════════════════ */
export function PictureDecember() {
  const nothing = ["Same salary, same monthly worries — one layoff away from stress", "Still waiting for the ‘right time’ and the ‘right idea’", "AI stays something ‘other people’ earn from", "Scrolling past stories of people who started — wondering ‘what if?’"];
  const join = ["You understand exactly how AI systems for businesses work", "You know which businesses to approach and what to charge", "You're part of a community building the same thing", "You're building a second income — on your own terms"];
  return (
    <section className="section section-light">
      <div className="wrap">
        <SectionHead light kicker="Picture December 2027" title={<>A year from now, you'll be <A>somewhere.</A> The only question is where.</>} />
        <Reveal>
          <p className="sub-light -mt-2 mb-8 text-center text-[15px] leading-relaxed">
            Think about this time next year. The same twelve months will pass either way — the same salary credits, the same appraisals, the same weekends. The difference is <b className="text-white">what you decide to learn on 5 December</b>. A couple of hours can be the moment you stop <i>thinking</i> about a side income and start <i>building</i> one.
          </p>
        </Reveal>
        <Reveal className="card-light">
          <h3 className="text-lg font-extrabold">If you do nothing</h3>
          <ul className="mt-3 space-y-2.5">{nothing.map((x) => <li key={x} className="sub-light flex gap-2.5 text-[15px]"><Cross />{x}</li>)}</ul>
        </Reveal>
        <div className="relative z-10 -my-3 flex justify-center" aria-hidden>
          <span className="grid h-14 w-14 place-items-center rounded-full border-4 border-[#0F1117] text-sm font-extrabold text-on-gold shadow-lg" style={{ background: "linear-gradient(180deg,#FFF1A8,#FFD23F 45%,#FFB000)" }}>VS</span>
        </div>
        <Reveal className="card-dark glow-gold !bg-navy text-white">
          <h3 className="text-lg font-extrabold">If you join on <A>5 December</A></h3>
          <ul className="mt-3 space-y-2.5">{join.map((x) => <li key={x} className="flex gap-2.5 text-[15px]"><Check color="#FFD23F" />{x}</li>)}</ul>
        </Reveal>
        <CtaButton className="mt-6" label="Start My AI Journey This Saturday →" />
        <p className="sub-light mt-3 text-center text-sm">📲 Your Zoom link will be sent to you on WhatsApp.</p>
      </div>
    </section>
  );
}

/* ═════════════════════ S5 · JOB VS JOB + AI ═════════════════════ */
export function Comparison() {
  const rows = [
    ["Income sources", "Just one", "Two — and growing"],
    ["Who controls growth", "Your employer & appraisals", "You — more clients, more income"],
    ["If layoffs hit", "Your only income is at risk", "A second stream to lean on"],
    ["Income ceiling", "Fixed yearly increments", "Grows with every client"],
    ["Your market", "One company", "Every local business around you"],
    ["Time needed", "9+ hours a day", "A few focused hours a week"],
    ["Skill you build", "Specific to one job", "AI skills every business needs"],
    ["Your job in the AI era", "Falling behind as AI changes work", "You're the one at work who knows AI"],
  ];
  return (
    <section className="section section-dark">
      <div className="wrap">
        <SectionHead kicker="Job vs job + AI" title={<>Keep your job. <A>Add a second income.</A></>} sub="You don't have to quit anything — and the AI skills make you more valuable in the job you already have. Here's how life looks with one stream versus two." />
        <Reveal className="overflow-hidden rounded-[20px] border border-white/10 bg-lift">
          <table className="w-full table-fixed text-left text-[13.5px]">
            <caption className="sr-only">Salary only compared with salary plus AI systems</caption>
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="w-1/2 p-4 font-bold text-ink-muted-dark">Salary only</th>
                <th scope="col" className="w-1/2 bg-gold/[.06] p-4 font-extrabold text-gold">
                  Salary + AI systems <span className="ml-1 inline-block rounded-full bg-gold px-1.5 py-0.5 align-middle text-[9px] font-extrabold tracking-wider text-on-gold">SMART</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([l, a, b]) => (
                <tr key={l} className="border-b border-white/5 last:border-0">
                  <td className="p-4 align-top">
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-ink-muted-dark/80">{l}</div>
                    <div className="flex gap-2 text-ink-muted-dark"><Cross />{a}</div>
                  </td>
                  <td className="bg-gold/[.06] p-4 align-top">
                    <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-transparent" aria-hidden>{l}</div>
                    <div className="flex gap-2 font-bold"><Check />{b}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-muted-dark">Side income isn't guaranteed — it depends on your effort and your market. The webinar shows how the model works so you can decide with clarity.</p>
        <CtaButton className="mt-6" label="Show Me How to Add AI Income →" />
        <CountdownLine className="mt-3 text-ink-muted-dark" />
      </div>
    </section>
  );
}

/* ═════════════════════ S6 · WHO IT'S FOR ═════════════════════ */
export function WhoFor() {
  const items = [
    ["👔", "Salaried professionals", "Add an income stream — and become the AI person at work."],
    ["🎓", "Students", "Build a real skill and earn before you graduate."],
    ["🏪", "Business owners", "Learn to automate your own business — or sell it to others."],
    ["🌱", "Absolute beginners", "Zero knowledge? Perfect. We start from the absolute basics."],
  ];
  return (
    <section className="section section-light">
      <div className="wrap">
        <SectionHead light kicker="Who is this webinar for?" title={<>Anyone ready to take their <A>first step</A></>} />
        <div className="grid grid-cols-2 gap-3">
          {items.map(([e, t, b]) => (
            <Reveal key={t} className="card-light !p-4">
              <div className="emoji-tile" aria-hidden>{e}</div>
              <h3 className="mt-3 text-[15px] font-extrabold leading-snug">{t}</h3>
              <p className="sub-light mt-1 text-[13.5px] leading-relaxed">{b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════ S7 · AGENDA ═════════════════════ */
const MODULES = [
  { mins: 20, icon: "📈", title: "The AI money shift", desc: "Why businesses are paying for AI right now, and why it's still early.", inside: ["What's changed in 2026", "Which local businesses are spending on AI", "Why beginners can still enter"], walk: "A clear picture of the opportunity." },
  { mins: 20, icon: "🧠", title: "AI basics, from zero", desc: "ChatGPT, Claude and Gemini: what they can and can't do, plus prompting that actually works.", inside: ["What each tool is good (and bad) at", "The anatomy of a prompt that works", "Prompts you can reuse for business tasks"], walk: "Your own prompt sheet." },
  { mins: 25, icon: "⚙️", title: "Live build: an AI system businesses pay for", desc: "See how a real AI system is actually built, live — step by step, with no code.", inside: ["The business problem the system solves", "Building it step by step with no-code tools", "Testing it like a real customer would"], walk: "You've seen exactly how it works." },
  { mins: 20, icon: "💰", title: "Who pays, and how much", desc: "Which businesses to target, what to charge (setup + monthly), how to package it.", inside: ["Which businesses to target first", "Setup fee + monthly retainer pricing", "How to package your offer"], walk: "A simple pricing model." },
  { mins: 20, icon: "🤝", title: "Your first client", desc: "Where to find leads, a Tamil outreach script, and what to say on the first call.", inside: ["Where to find your first leads", "A Tamil outreach script", "What to say on the first call"], walk: "A script you can send tomorrow." },
  { mins: 15, icon: "🎤", title: "Q&A + what's next", desc: "Your questions answered live, and how the 3-week program takes you further.", inside: ["Your questions, answered live", "How the 3-week program takes you further"], walk: "A clear next step." },
];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m % 60)).padStart(2, "0")}`;

export function Agenda() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  useEffect(() => { if (inView) track("ViewContent", { content_name: "agenda" }); }, [inView]);
  const total = MODULES.reduce((a, m) => a + m.mins, 0);
  const scale = config.durationMinutes / total;
  let t = 0;
  const timed = MODULES.map((m) => { const start = t; t += m.mins * scale; return { ...m, start, end: t }; });

  return (
    <section ref={ref} id="agenda" className="section section-dark">
      <div className="wrap">
        <SectionHead kicker={`${config.durationLabel.replace(" hours", "-hour")} agenda · tap any module`} title={<>Here's exactly <A>what you'll learn</A></>} sub="A minute-by-minute roadmap — from understanding AI to pitching your first business. Tap a module to see what's inside." />
        <div className="space-y-4">
          {timed.map((m, i) => <Module key={m.title} m={m} i={i} total={timed.length} />)}
        </div>
        <CtaButton className="mt-8" label="Yes, I Want the AI Roadmap →" />
        <CountdownLine className="mt-3 text-ink-muted-dark" />
      </div>
    </section>
  );
}

function Module({ m, i, total }: { m: (typeof MODULES)[number] & { start: number; end: number }; i: number; total: number }) {
  const [open, setOpen] = useState(false);
  const id = `mod-${i}`;
  const img = config.agendaImages[i];
  return (
    <Reveal className={`card-dark !p-3 transition-colors ${open ? "glow-gold" : ""}`}>
      {img ? (
        <img src={img} alt="" loading="lazy" decoding="async" width={800} height={450} className="aspect-video w-full rounded-2xl object-cover" />
      ) : (
        <Placeholder icon={m.icon} label={`Module ${i + 1}`} className="aspect-video w-full rounded-2xl" />
      )}
      <div className="px-2 pb-2 pt-4">
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-gold/50 bg-gold/10 px-3 py-1 text-xs font-extrabold tabular-nums text-gold">⏱ {hhmm(m.start)} – {hhmm(m.end)}</span>
          <span className="text-xs font-bold text-ink-muted-dark">Module {i + 1}/{total}</span>
        </div>
        <h3 className="mt-3 text-lg font-extrabold leading-snug">{m.title}</h3>
        <p className="mt-1 line-clamp-2 text-[15px] leading-relaxed text-ink-muted-dark">{m.desc}</p>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
          className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-extrabold text-gold">
          <span aria-hidden className={`grid h-6 w-6 place-items-center rounded-full bg-gold/15 transition-transform ${open ? "rotate-45" : ""}`}>+</span>
          {open ? "Hide details" : "See what's inside"}
        </button>
        <div id={id} hidden={!open} className="pt-2">
          <p className="text-[11px] font-bold tracking-[2px] text-ink-muted-dark">INSIDE THIS MODULE</p>
          <ul className="mt-2 space-y-2">{m.inside.map((x) => <li key={x} className="flex gap-2.5 text-[15px]"><span className="text-gold" aria-hidden>→</span>{x}</li>)}</ul>
          <div className="mt-4 rounded-xl border border-success/30 bg-success/10 p-3 text-sm">
            <b className="text-[11px] tracking-[1.5px] text-success">✅ YOU'LL WALK AWAY WITH:</b>
            <p className="mt-1 font-bold">{m.walk}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ═════════════════════ S8 · EVERYTHING YOU GET ═════════════════════ */
export function Stack() {
  const { price } = usePricing();
  const items = [
    ["🎙", `Live ${config.durationLabel.replace(" hours", "-hour")} masterclass in Tamil, with ${config.host.name}`, "Learn live, step by step, in the language you think in."],
    ["🤖", "Live build of a real AI system", "See how a real AI system is actually built — step by step, with no code."],
    ["🛡", "Future-proof your job", "Use the same AI skills at work to get more done — and stay ahead as AI changes every role."],
    ["🗺", "Your complete AI roadmap", "A clear, step-by-step path from zero to your first paying client — so you know exactly what to do after the session."],
    ["📱", "WhatsApp community + live Q&A", "Zoom link, reminders and answers in one place."],
  ];
  return (
    <section className="section section-light">
      <div className="wrap">
        <SectionHead light kicker="Everything you get" title={<>Your {inr(price)} seat unlocks <A>all of this</A></>} sub="This isn't just a talk. It's a complete starter kit to understand, plan and start your AI side income." />
        <div className="space-y-3">
          {items.map(([e, t, b], i) => (
            <Reveal key={t} className="card-light relative flex gap-4">
              <div className="emoji-tile-gold" aria-hidden>{e}</div>
              <div className="min-w-0 pr-16">
                <p className="text-[10px] font-bold tracking-[2px] text-blue-light">PART {i + 1} OF YOUR SEAT</p>
                <h3 className="mt-1 text-[15.5px] font-extrabold leading-snug">{t}</h3>
                <p className="sub-light mt-1 text-sm">{b}</p>
              </div>
              <span className="absolute right-4 top-4 rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-extrabold text-success">Included</span>
            </Reveal>
          ))}
        </div>
        <Reveal className="card-dark glow-gold mt-4 !bg-navy text-white">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gold/15 text-2xl" aria-hidden>🎁</div>
            <div>
              <p className="kicker !text-gold">Live attendees only</p>
              <h3 className="mt-1 text-xl font-extrabold">Exclusive offer for live attendees</h3>
              <p className="mt-1 text-[15px] text-ink-muted-dark">Revealed only to live attendees at the end of the webinar. Stay till the end to unlock it.</p>
              {config.bonusWorth && <p className="mt-2 font-bold text-gold">Worth {inr(config.bonusWorth)}</p>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═════════════════════ S1b · WATCH (tap-to-play ad video) ═════════════════════ */
// Only the poster loads with the page; the 4.8 MB video downloads when someone taps play.
export function WatchVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="section section-dark !py-10">
      <div className="wrap text-center">
        <p className="kicker mb-2">Watch before you book</p>
        <h2 className="h2">See exactly what you'll learn, <A>in 46 seconds</A></h2>
        <div className="relative mx-auto mt-6 aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-3xl border border-white/10 bg-navy shadow-[0_20px_60px_rgba(0,0,0,.5)]">
          {playing ? (
            <video src="/video/ad.mp4" poster="/img/ad-poster.webp" controls autoPlay playsInline preload="auto" className="h-full w-full object-cover"
              onPlay={() => track("ViewContent", { content_name: "ad_video" })} />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} aria-label="Play the 46-second video" className="group absolute inset-0">
              <img src="/img/ad-poster.webp" alt="" width={540} height={960} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/15">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-2xl text-on-gold shadow-[0_8px_30px_rgba(255,210,63,.5)]">▶</span>
              </span>
              <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold text-white">🔊 0:46</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
