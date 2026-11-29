// Generates the 1200x630 share image. Usage: node scripts/og.mjs [outPath]
import sharp from "sharp";
const out = process.argv[2] || "public/img/og.png";
const P = "assets-src/photos/", L = "assets-src/logos/";
const D = 430; // photo circle diameter
const icon = await sharp(L + "icon-color.png").resize(96).png().toBuffer();
const photo = await sharp(P + "1.jpg").extract({ left: 200, top: 300, width: 1000, height: 1000 })
  .modulate({ brightness: 1.7, saturation: 1.05 }).linear(1.05, 6).resize(D, D).png().toBuffer();
const mask = Buffer.from(`<svg width="${D}" height="${D}"><circle cx="${D/2}" cy="${D/2}" r="${D/2}" fill="#fff"/></svg>`);
const circle = await sharp(photo).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
const cx = 890, cy = 300;
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs>
 <radialGradient id="bg" cx="80%" cy="45%" r="75%"><stop offset="0" stop-color="#1E46C0"/><stop offset=".45" stop-color="#0B1440"/><stop offset="1" stop-color="#05060A"/></radialGradient>
 <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset=".55" stop-color="#3B6BFF" stop-opacity=".55"/><stop offset="1" stop-color="#3B6BFF" stop-opacity="0"/></radialGradient>
 <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".45" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFB000"/></linearGradient>
 <linearGradient id="gold2" gradientUnits="userSpaceOnUse" x1="0" y1="306" x2="0" y2="352"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".45" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFB000"/></linearGradient>
 <linearGradient id="gold3" gradientUnits="userSpaceOnUse" x1="0" y1="376" x2="0" y2="422"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".45" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFB000"/></linearGradient>
 <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".5" stop-color="#FFB000"/><stop offset="1" stop-color="#FFD23F"/></linearGradient>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<circle cx="${cx}" cy="${cy}" r="300" fill="url(#glow)"/>
<circle cx="${cx}" cy="${cy}" r="268" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
<circle cx="${cx}" cy="${cy}" r="${D/2 + 10}" fill="none" stroke="url(#ring)" stroke-width="7"/>
<text x="168" y="98" font-family="Helvetica, Arial" font-weight="800" font-size="38" fill="#fff">NextGen</text>
<text x="170" y="128" font-family="Helvetica, Arial" font-weight="500" font-size="16" letter-spacing="7" fill="#CFE0FF">COLLECTIVE</text>
<rect x="60" y="168" width="250" height="40" rx="20" fill="#E5484D"/>
<circle cx="84" cy="188" r="6" fill="#fff"/>
<text x="100" y="195" font-family="Helvetica, Arial" font-weight="800" font-size="19" letter-spacing="1.5" fill="#fff" stroke="#fff" stroke-width=".5">LIVE · IN TAMIL</text>
<text x="60" y="282" font-family="Helvetica, Arial" font-weight="800" font-size="62" fill="#fff" stroke="#fff" stroke-width="1.6">Start 2027 with</text>
<text x="60" y="352" font-family="Helvetica, Arial" font-weight="800" font-size="62" fill="#fff" stroke="#fff" stroke-width="1.6">a <tspan fill="#FFC21A" stroke="#FFC21A">side income</tspan></text>
<text x="60" y="422" font-family="Helvetica, Arial" font-weight="800" font-size="62" fill="#FFC21A" stroke="#FFC21A" stroke-width="1.6">built on AI</text>
<rect x="60" y="468" width="470" height="76" rx="38" fill="url(#gold)"/>
<text x="295" y="517" text-anchor="middle" font-family="Helvetica, Arial" font-weight="800" font-size="28" fill="#1A1205" stroke="#1A1205" stroke-width=".8">Sat, 5 Dec · 6:30 PM IST</text>
<text x="60" y="590" font-family="Helvetica, Arial" font-weight="800" font-size="24" fill="#DDE8FF">Made for beginners</text>
<rect x="${cx - 110}" y="${cy + 196}" width="220" height="50" rx="16" fill="#0B0D14" fill-opacity=".92" stroke="#fff" stroke-opacity=".18"/>
<text x="${cx}" y="${cy + 229}" text-anchor="middle" font-family="Helvetica, Arial" font-weight="800" font-size="24" fill="#fff" stroke="#fff" stroke-width=".5">Pranav Anand</text>
<rect x="548" y="385" width="244" height="64" rx="15" fill="#0B0D14" fill-opacity=".9" stroke="#fff" stroke-opacity=".2"/>
<text x="564" y="414" font-family="Helvetica, Arial" font-weight="800" font-size="22" fill="#fff" stroke="#fff" stroke-width=".6">Founder, CEO</text>
<text x="564" y="436" font-family="Helvetica, Arial" font-weight="600" font-size="14.5" fill="#DDE8FF">Accord HQ · NextGen Collective</text>
<rect x="940" y="130" width="244" height="64" rx="15" fill="#0B0D14" fill-opacity=".9" stroke="#fff" stroke-opacity=".2"/>
<text x="956" y="159" font-family="Helvetica, Arial" font-weight="800" font-size="22" fill="#FFD23F" stroke="#FFD23F" stroke-width=".6">100+</text>
<text x="956" y="181" font-family="Helvetica, Arial" font-weight="600" font-size="14.5" fill="#DDE8FF">Businesses scaled</text>
<rect x="946" y="330" width="244" height="64" rx="15" fill="#0B0D14" fill-opacity=".9" stroke="#fff" stroke-opacity=".2"/>
<text x="962" y="359" font-family="Helvetica, Arial" font-weight="800" font-size="22" fill="#FFD23F" stroke="#FFD23F" stroke-width=".6">Multiple</text>
<text x="962" y="381" font-family="Helvetica, Arial" font-weight="600" font-size="14.5" fill="#DDE8FF">Ventures running</text>
</svg>`;
const plate = Buffer.from(svg.replace(/<rect x="\$\{cx - 150\}[\s\S]*$/, ""));
await sharp(Buffer.from(svg))
  .composite([
    { input: circle, left: cx - D / 2, top: cy - D / 2 },
    { input: Buffer.from(`<svg width="1200" height="630">${svg.slice(svg.indexOf("<rect x=\"" + (cx - 110)))}`), left: 0, top: 0 },
    { input: icon, left: 60, top: 50 },
  ])
  .png({ compressionLevel: 9 }).toFile(out);
console.log("og ->", out);
