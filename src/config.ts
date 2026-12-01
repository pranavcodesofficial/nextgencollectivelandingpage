// ─────────────────────────────────────────────────────────────────────────────
//  NextGen Collective · webinar landing page – EVERYTHING EDITABLE LIVES HERE
//  Change a value, save, redeploy. No component edits needed.
// ─────────────────────────────────────────────────────────────────────────────

export type Stat = { value: string; label: string };
export type Testimonial = { quote: string; name: string; role: string; photo: string };

/** THE early-bird deadline (IST). Change it here only – countdown, bar, prices and CTAs all follow it. */
export const EARLY_BIRD_DEADLINE = "2026-12-02T23:59:59+05:30";

export const config = {
  brand: "NextGen Collective",
  webinarTitle: "Start a side income by building AI systems",
  dateISO: "2026-12-05T18:30:00+05:30", // Sat 5 Dec 2026, 6:30 PM IST
  durationLabel: "2 hours",
  durationMinutes: 120, // agenda time pills are scaled to this
  platform: "Live on Zoom",
  language: "Tamil",
  price: 199,
  regularPrice: null as number | null, // only set if a real higher price exists and will actually be charged later
  earlyBirdEndsISO: EARLY_BIRD_DEADLINE, // set via the constant above
  priceAfterEarlyBird: 299 as number | null, // e.g. 299 – once decided. Null → "Early bird closed" after 1 Dec
  seatsCap: null as number | null, // e.g. 300 – enables the "seats left" bar only when set
  seatsTaken: null as number | null, // update manually; bar hidden if null
  paymentUrl: "https://rzp.io/rzp/oadpT0k", // Razorpay Payment Page – every CTA reads this (RAZORPAY_URL below)
  whatsappGroupUrl: "https://chat.whatsapp.com/La1a0u2yzbDLkgWYOwIUMa", // community invite shown on /thank-you
  supportWhatsApp: "+91 79044 77409",
  supportEmail: "founder@accordhq.in",
  // Set VITE_META_PIXEL_ID in Vercel env vars (or .env). Empty → pixel fully disabled, no requests.
  metaPixelId: (import.meta.env.VITE_META_PIXEL_ID as string | undefined)?.trim() || "1483560953739843",
  eventName: "NextGen Collective Live AI Masterclass",
  refundDays: 7 as number | null, // set to null to hide the guarantee section
  bonusWorth: null as number | null, // optional "worth ₹X" on the live-attendee bonus card
  recordingAnswer: "Attend live — the live-attendee offer and Q&A are only for those present.",
  host: {
    name: "Pranav Anand",
    title: "Founder of Accord HQ, NextGen Collective",
    shortTitle: "Founder, Accord HQ · NextGen Collective",
    instagram: "pranavanandd",
    instagramFollowers: "" as string, // e.g. "12.4K" – real number only; empty hides the count
    // Reel thumbnails in /public/ig/ + their URLs. Empty list hides the grid.
    reels: [] as { img: string; url: string }[], // e.g. { img: "/ig/reel1.jpg", url: "https://www.instagram.com/reel/..." }
    verified: true,
    photo: "/img/pranav-hero.webp",
    portrait: "/img/pranav-portrait.webp",
    video: "/video/broll.mp4", // muted b-roll loop in the mentor section; "" to hide
    videoPoster: "/img/broll-poster.webp",
    // Mentor section copy. Keep every claim TRUE – ad platforms and consumer law penalise inflated claims.
    bio: "Pranav Anand is the founder of Accord HQ, which has scaled 100+ businesses across multiple countries by building their entire AI infrastructure. He doesn't just teach this; he runs a business on it every day. NextGen Collective is how he hands you that exact playbook — in Tamil, from zero. The core motive behind NextGen Collective is to empower Tamil Nadu's tech and entrepreneurial scene by giving people immense value and guidance.",
    highlights: [
      { icon: "🏢", title: "Founder, Accord HQ", text: "AI Infrastructure for Enterprises and Founders" },
      { icon: "📈", title: "100+ businesses scaled", text: "Across the globe" },
      { icon: "⚡", title: "Runs ventures with AI", text: "What you learn is what's working right now" },
      { icon: "🎙", title: "Teaches in Tamil", text: "From zero — no jargon, no coding" },
    ],
  },
  stats: [{ value: "100+", label: "Businesses scaled" }, { value: "🚀 Multiple", label: "Ventures running" }] as Stat[], // real, provable numbers only, e.g. { value: "50+", label: "Businesses automated" } – hidden if empty
  testimonials: [] as Testimonial[], // real people only – section hidden if empty
  // Agenda/community images: set to "" to show the branded placeholder instead
  agendaImages: ["/img/agenda-m1.webp", "/img/agenda-m2.webp", "/img/agenda-live-build.webp", "/img/agenda-m4.webp", "/img/agenda-m5.webp", "/img/agenda-m6.webp"],
  communityPhotos: ["/img/community-1.webp", "/img/community-2.webp"],
};

/** Single source for the checkout link. */
export const RAZORPAY_URL = config.paymentUrl;
