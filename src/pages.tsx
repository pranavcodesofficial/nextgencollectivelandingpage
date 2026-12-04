import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { config } from "./config";
import { dateLong, timeShort, track, usePageMeta, webinarDate } from "./lib";
import { Agenda, BeHonest, Comparison, Hero, Myths, PictureDecember, Stack, WatchVideo, WhoFor } from "./sections-a";
import { AnnouncementBar, Community, DevBanner, DISCLAIMER, Faq, FinalClose, Footer, Guarantee, Mentor, PriceBlock, StickyBar, StickySpacer, Testimonials } from "./sections-b";

const usePageTitle = (t: string) => useEffect(() => { document.title = t; window.scrollTo(0, 0); }, [t]);

/* ═════════════════════ / ═════════════════════ */
export function Landing() {
  usePageTitle("Start 2027 by making money with AI · Live Tamil webinar · NextGen Collective");
  return (
    <>
      <DevBanner />
      <AnnouncementBar />
      <main>
        <Hero />
        <WatchVideo />
        <BeHonest />
        <Myths />
        <PictureDecember />
        <Comparison />
        <WhoFor />
        <Agenda />
        <Stack />
        <PriceBlock />
        <Mentor />
        <Testimonials />
        <Community />
        <Guarantee />
        <Faq />
        <FinalClose />
      </main>
      <Footer />
      <StickySpacer />
      <StickyBar />
    </>
  );
}

/* ═════════════════════ /thank-you ═════════════════════ */
const waLink = (num: string, text?: string) => `https://wa.me/${num.replace(/[^\d]/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/* ═════════════════════ /thank-you  (never linked from the site · noindex) ═════════════════════ */
const CAL = {
  title: "NextGen Collective, Live AI Masterclass",
  details: "Zoom link will be shared in the WhatsApp community and by email.",
  location: "Online (Zoom)",
};

function calendarTimes() {
  const start = webinarDate; // 2026-12-05 18:30 IST
  const end = new Date(start.getTime() + config.durationMinutes * 60000); // 20:30 IST
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); // UTC "…Z" – unambiguous in every calendar
  return { s: z(start), e: z(end) };
}

const googleCalUrl = () => {
  const { s, e } = calendarTimes();
  const q = new URLSearchParams({ action: "TEMPLATE", text: CAL.title, dates: `${s}/${e}`, details: CAL.details, location: CAL.location, ctz: "Asia/Kolkata" });
  return `https://calendar.google.com/calendar/render?${q}`;
};

export function buildIcs() {
  const { s, e } = calendarTimes();
  const esc = (t: string) => t.replace(/([,;\\])/g, "\\$1");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NextGen Collective//Masterclass//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT", `UID:masterclass-${s}@nextgencollective`, `DTSTAMP:${s}`, `DTSTART:${s}`, `DTEND:${e}`,
    `SUMMARY:${esc(CAL.title)}`, `DESCRIPTION:${esc(CAL.details)}`, `LOCATION:${esc(CAL.location)}`,
    "BEGIN:VALARM", "TRIGGER:-PT1H", "ACTION:DISPLAY", "DESCRIPTION:Masterclass starts in 1 hour", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR", ""].join("\r\n");
}

function downloadIcs() {
  const url = URL.createObjectURL(new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = "nextgen-ai-masterclass.ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

const WhatsAppIcon = () => <img src="/brand/whatsapp.svg" alt="" aria-hidden width={24} height={24} className="h-6 w-6 shrink-0" />;

export function ThankYou() {
  usePageMeta("You're in! | NextGen Collective", "noindex, nofollow");
  useEffect(() => { window.scrollTo(0, 0); }, []);

  // Purchase fires exactly once per browser session (guards StrictMode, re-renders and refreshes).
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    let already = false;
    try { already = sessionStorage.getItem("ng_purchase_tracked") === "1"; } catch { /* storage blocked */ }
    if (already) return;
    // Pixel script may still be loading – fbq queues the call either way.
    if (track("Purchase", { value: Date.now() >= new Date(config.earlyBirdEndsISO).getTime() && config.priceAfterEarlyBird ? config.priceAfterEarlyBird : config.price, currency: "INR", content_name: "NextGen AI Masterclass" })) {
      try { sessionStorage.setItem("ng_purchase_tracked", "1"); } catch { /* ignore */ }
    }
  }, []);

  const details = [
    ["📅", "Saturday, 5 December 2026"],
    ["⏰", `${timeShort()} · ${config.durationLabel}`],
    ["💻", "Live on Zoom · Taught in Tamil"],
  ];

  return (
    <div className="flex min-h-screen flex-col bg-navy">
      <main className="section-hero relative flex-1 overflow-hidden px-4 pb-16 pt-8">
        <div className="wrap relative text-center md:max-w-[520px]">
          <img src="/brand/lockup-color-transparent-whitetext.webp" alt="NextGen Collective" width={560} height={177} className="mx-auto h-10 w-auto" />

          <div className="ty-check mx-auto mt-10 grid h-24 w-24 place-items-center rounded-full shadow-[0_0_60px_rgba(33,84,230,.55)]"
            style={{ background: "linear-gradient(160deg,#5B8CFF 0%,#2154E6 55%,#0E2A8C 100%)" }}>
            <svg aria-hidden viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path className="ty-tick" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>

          <h1 className="h1 mt-6">You're in! <span aria-hidden>🎉</span></h1>
          <p className="mx-auto mt-3 max-w-sm text-base leading-relaxed text-ink-muted-dark">
            Your seat for the {config.eventName} is confirmed.
          </p>

          <ul className="card-light mt-8 space-y-3 text-left">
            {details.map(([icon, text]) => (
              <li key={text} className="flex items-center gap-3 text-[16px] font-bold">
                <span aria-hidden className="emoji-tile !h-10 !w-10 !text-xl">{icon}</span>{text}
              </li>
            ))}
          </ul>

          <p className="kicker mt-10">Step 1 of 1, don't skip this</p>
          <a href={config.whatsappGroupUrl} target="_blank" rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full border border-blue-light/60 px-6 text-[17px] font-extrabold text-white shadow-[0_0_40px_rgba(33,84,230,.55),inset_0_1px_0_rgba(255,255,255,.35),inset_0_-3px_0_rgba(0,0,0,.25)] transition-transform active:translate-y-px"
            style={{ background: "linear-gradient(180deg,#5B8CFF 0%,#2154E6 55%,#0E2A8C 100%)" }}>
            <WhatsAppIcon /> Join the WhatsApp community <span aria-hidden>→</span>
          </a>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted-dark">
            The Zoom link and all reminders will be shared inside the community and sent to your email before the session. Join now so you don't miss it.
          </p>
          <p className="tamil mt-2 text-[14px] font-bold text-white/90">Community-la join pannunga, Zoom link anga dhan share pannuvom.</p>

          <div className="mt-10">
            <p className="text-[11px] font-bold tracking-[2px] text-ink-muted-dark">ADD TO CALENDAR</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <a href={googleCalUrl()} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold hover:border-white/50 hover:bg-white/5">
                📅 Google Calendar
              </a>
              <button type="button" onClick={downloadIcs}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold hover:border-white/50 hover:bg-white/5">
                🍎 Apple / Outlook (.ics)
              </button>
            </div>
          </div>

          <p className="mt-10 text-sm leading-relaxed text-ink-muted-dark">
            Didn't get in or facing an issue? WhatsApp us at{" "}
            <a href={waLink(config.supportWhatsApp)} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-bold text-white underline underline-offset-4">{config.supportWhatsApp}</a>{" "}
            or email<br />
            <a href={`mailto:${config.supportEmail}`} className="font-bold text-white underline underline-offset-4">{config.supportEmail}</a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

/* ═════════════════════ Policy pages (TEMPLATES – review before going live) ═════════════════════ */
const BIZ = "NextGen Collective (proprietorship, Udyam-registered MSME)";

function PolicyLayout({ title, children }: { title: string; children: ReactNode }) {
  usePageTitle(`${title} · NextGen Collective`);
  return (
    <div className="min-h-screen bg-surface-light text-ink">
      <header className="bg-navy px-4 py-4">
        <div className="mx-auto max-w-2xl"><Link to="/"><img src="/brand/lockup-color-transparent-whitetext.webp" alt="NextGen Collective — home" width={560} height={177} className="h-9 w-auto" /></Link></div>
      </header>
      <main className="section-light mx-auto max-w-2xl px-4 py-10">
        <div className="mb-6 rounded-xl border border-amber-400 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900">
          ⚠ TEMPLATE — review with a professional and edit before relying on it.
        </div>
        <h1 className="text-3xl font-extrabold">{title}</h1>
        <p className="mt-1 text-sm text-ink-muted">Last updated: 25 November 2026</p>
        <div className="prose-policy mt-6 space-y-4 text-[15px] leading-relaxed text-ink-muted [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_a]:font-bold [&_a]:text-blue-core [&_a]:underline">
          {children}
        </div>
        <p className="mt-10"><Link to="/" className="inline-flex min-h-[44px] items-center font-bold text-blue-core underline">← Back to the webinar</Link></p>
      </main>
      <Footer />
    </div>
  );
}

const Contact = () => (
  <>Email <a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a> or WhatsApp <a href={waLink(config.supportWhatsApp)} target="_blank" rel="noopener noreferrer">{config.supportWhatsApp}</a>.</>
);

export function Privacy() {
  return (
    <PolicyLayout title="Privacy Policy">
      <p>This Privacy Policy explains how {BIZ} (“we”, “us”) collects and uses your information when you visit this website or register for our webinar.</p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you give at checkout (name, email, phone number). Payments are processed by Razorpay; we never see or store your card, UPI or bank details.</li>
        <li>Your phone number, to add you to our WhatsApp group and send webinar reminders.</li>
        <li>Basic usage data (pages visited, device, ad campaign parameters) via cookies and the Meta Pixel, to measure our advertising.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To deliver the webinar, send the Zoom link and reminders, and provide support.</li>
        <li>To process refunds and meet legal and tax obligations.</li>
        <li>To understand which ads work. We do not sell your personal data.</li>
      </ul>
      <h2>Sharing</h2>
      <p>We share data only with service providers needed to run the webinar (Razorpay, Zoom, WhatsApp/Meta, our hosting provider), or when required by law.</p>
      <h2>Retention & your rights</h2>
      <p>We keep data only as long as needed for these purposes or as required by law. You can ask us to access, correct or delete your data, or to stop marketing messages, at any time. We handle personal data in line with India's Digital Personal Data Protection Act, 2023.</p>
      <h2>Contact</h2>
      <p><Contact /></p>
    </PolicyLayout>
  );
}

export function Terms() {
  return (
    <PolicyLayout title="Terms & Conditions">
      <p>These terms govern your use of this website and your purchase of a seat in the live webinar offered by {BIZ}.</p>
      <h2>The webinar</h2>
      <ul>
        <li>“{config.webinarTitle}” is a live, educational online session of about {config.durationLabel}, held on {dateLong()} at {timeShort()} on Zoom, in {config.language}.</li>
        <li>Your seat is personal and may not be shared or resold. Recording or redistributing the session is not permitted.</li>
        <li>If we must reschedule, we will tell you on WhatsApp and email, and you may attend the new date or request a full refund.</li>
      </ul>
      <h2>Price & payment</h2>
      <p>The price shown at checkout is final and inclusive of any applicable taxes. Payments are processed securely by Razorpay.</p>
      <h2>No income guarantee</h2>
      <p>{DISCLAIMER}</p>
      <h2>Conduct</h2>
      <p>We may remove anyone who is abusive or disrupts the session or the community, without a refund.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, our total liability for any claim relating to the webinar is limited to the amount you paid for it.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Courts in Chennai, Tamil Nadu have exclusive jurisdiction.</p>
      <h2>Contact</h2>
      <p><Contact /></p>
    </PolicyLayout>
  );
}

export function RefundPolicy() {
  return (
    <PolicyLayout title="Refund & Cancellation Policy">
      {config.refundDays ? (
        <>
          <h2>{config.refundDays}-day money-back guarantee</h2>
          <p>If you attend the full live webinar and feel we didn't teach you anything new, you can ask for a full refund within {config.refundDays} days of the webinar.</p>
          <h2>How to request a refund</h2>
          <ul>
            <li>Contact us within {config.refundDays} days of the webinar with your name, phone number and payment ID. <Contact /></li>
            <li>Approved refunds are made to the original payment method within 5–7 working days. Your bank may take longer to show it.</li>
          </ul>
          <h2>When refunds don't apply</h2>
          <ul>
            <li>Requests made more than {config.refundDays} days after the webinar.</li>
            <li>If you did not attend the live webinar, unless we cancelled or rescheduled it.</li>
          </ul>
        </>
      ) : (
        <p>Seats are non-refundable except where we cancel or reschedule the webinar. <Contact /></p>
      )}
      <h2>Cancellation by us</h2>
      <p>If we cancel the webinar, you will receive a full refund automatically. If we reschedule it, you can attend the new date or ask for a full refund.</p>
      <p>Business: {BIZ}, Chennai, Tamil Nadu.</p>
    </PolicyLayout>
  );
}

export function ContactPage() {
  return (
    <PolicyLayout title="Contact Us">
      <p>Questions about the webinar, payments or refunds? We usually reply within one working day.</p>
      <ul>
        <li>Email: <a href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a></li>
        <li>WhatsApp: <a href={waLink(config.supportWhatsApp)} target="_blank" rel="noopener noreferrer">{config.supportWhatsApp}</a></li>
        <li>Instagram: <a href={`https://instagram.com/${config.host.instagram}`} target="_blank" rel="noopener noreferrer">@{config.host.instagram}</a></li>
      </ul>
      <h2>Business details</h2>
      <p>{BIZ}<br />Chennai, Tamil Nadu, India</p>
    </PolicyLayout>
  );
}
