// Regenerates optimised images in /public from the originals in /assets-src.
// Run with: npm run assets
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const P = "assets-src/photos/";
const L = "assets-src/logos/";
mkdirSync("public/img", { recursive: true });
mkdirSync("public/brand", { recursive: true });

const webp = { quality: 78, effort: 6 };

// --- Photos -------------------------------------------------------------
// Brightening for the dark studio shots (lifts shadows + midtones, keeps the mood)
const brighten = (img) => img.modulate({ brightness: 1.6, saturation: 1.04 }).linear(1.05, 8);
// Hero: studio shot, hand on chin, looking at camera
await sharp(P + "hero-white.jpg").extract({ left: 30, top: 250, width: 840, height: 990 }).modulate({ brightness: 1.12, saturation: 1.03 }).resize(720).webp(webp).toFile("public/img/pranav-hero.webp");
// Mentor portrait: sofa shot, black letterbox bars removed, 4:5 crop
await sharp(P + "8.webp").extract({ left: 0, top: 400, width: 1038, height: 1297 }).resize(800).webp(webp).toFile("public/img/pranav-portrait.webp");
// Agenda module 3 (live build) – Pranav at the laptop
await sharp(P + "5.webp").extract({ left: 380, top: 380, width: 1240, height: 698 }).resize(800).webp(webp).toFile("public/img/agenda-live-build.webp");
// Agenda stock photos (Unsplash licence – free for commercial use)
for (const m of ["m1", "m2", "m4", "m5", "m6"]) {
  await sharp(`assets-src/stock/${m}.jpg`).resize(800, 450, { fit: "cover" }).webp(webp).toFile(`public/img/agenda-${m}.webp`);
}
// Community collage
await sharp(P + "community-phone.jpg").extract({ left: 0, top: 80, width: 960, height: 1200 }).resize(560).webp(webp).toFile("public/img/community-1.webp");
await sharp(P + "community-phone2.jpg").extract({ left: 0, top: 220, width: 900, height: 1040 }).resize(560).webp(webp).toFile("public/img/community-2.webp");
// Video poster
await sharp(P + "broll-poster.jpg").webp(webp).toFile("public/img/broll-poster.webp");

// --- Logos (kept as PNG/WebP – never recoloured or stretched) ----------
await sharp(L + "lockup-color-transparent-whitetext.png").resize(560).png({ compressionLevel: 9 }).toFile("public/brand/lockup-color-transparent-whitetext.png");
await sharp(L + "lockup-color-transparent-darktext.png").resize(560).png({ compressionLevel: 9 }).toFile("public/brand/lockup-color-transparent-darktext.png");
await sharp(L + "icon-color.png").resize(256).png({ compressionLevel: 9 }).toFile("public/brand/icon-color.png");
await sharp(L + "icon-white.png").resize(256).png({ compressionLevel: 9 }).toFile("public/brand/icon-white.png");
await sharp(L + "icon-color.png").resize(64).png().toFile("public/favicon.png");
await sharp(L + "icon-color.png").resize(180).flatten({ background: "#0B1533" }).png().toFile("public/apple-touch-icon.png");
await sharp(L + "accord-white.png").trim().resize(160).png().toFile("public/brand/accord-white.png");

// --- Open Graph image 1200x630 -----------------------------------------
const icon = await sharp(L + "icon-color.png").resize(110).png().toBuffer();
const hero = await brighten(sharp(P + "1.jpg").extract({ left: 250, top: 380, width: 900, height: 1100 })).resize(430, 526).png().toBuffer();
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs>
 <radialGradient id="bg" cx="85%" cy="0%" r="90%"><stop offset="0" stop-color="#1E46C0"/><stop offset=".5" stop-color="#0B1440"/><stop offset="1" stop-color="#05060A"/></radialGradient>
 <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".45" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFB000"/></linearGradient>
 <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#05060A" stop-opacity="1"/><stop offset=".35" stop-color="#05060A" stop-opacity="0"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<text x="190" y="118" font-family="Helvetica, Arial" font-weight="800" font-size="40" fill="#fff">NextGen</text>
<text x="192" y="150" font-family="Helvetica, Arial" font-weight="500" font-size="18" letter-spacing="8" fill="#CFE0FF">COLLECTIVE</text>
<text x="70" y="250" font-family="Helvetica, Arial" font-weight="800" font-size="64" fill="#fff">Start 2027 by making</text>
<text x="70" y="330" font-family="Helvetica, Arial" font-weight="800" font-size="72" fill="url(#gold)">money with AI</text>
<text x="70" y="392" font-family="Helvetica, Arial" font-weight="500" font-size="28" fill="#CFE0FF">Live webinar in Tamil · Beginner friendly</text>
<rect x="70" y="440" width="520" height="84" rx="42" fill="url(#gold)"/>
<text x="330" y="494" text-anchor="middle" font-family="Helvetica, Arial" font-weight="800" font-size="30" fill="#1A1205">Sat, 5 Dec 2026 · 6:30 PM IST</text>
<rect x="740" y="104" width="430" height="526" fill="url(#fade)"/>
</svg>`;
await sharp(Buffer.from(svg))
  .composite([
    { input: hero, left: 740, top: 104 },
    { input: Buffer.from(`<svg width="430" height="526"><defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#05060A"/><stop offset=".3" stop-color="#05060A" stop-opacity="0"/></linearGradient></defs><rect width="430" height="526" fill="url(#f)"/></svg>`), left: 740, top: 104 },
    { input: icon, left: 70, top: 55 },
  ])
  .png({ compressionLevel: 9 })
  .toFile("public/img/og.png");

console.log("assets built");
