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

// --- Open Graph image 1200x630 (see scripts/og.mjs) -----------------
await import("./og.mjs");

console.log("assets built");
