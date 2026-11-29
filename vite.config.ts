import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * - Injects the Meta Pixel <noscript> fallback only when VITE_META_PIXEL_ID is a real ID.
 * - Emits robots.txt (blocks /thank-you) and, when VITE_SITE_URL is set, sitemap.xml
 *   listing public pages only (never /thank-you).
 */
function seo(env: Record<string, string>): Plugin {
  const pixel = (env.VITE_META_PIXEL_ID || "").trim();
  const site = (env.VITE_SITE_URL || "").trim().replace(/\/$/, "");
  const pages = ["/", "/privacy", "/terms", "/refund-policy", "/contact"];
  return {
    name: "nextgen-seo",
    transformIndexHtml(html) {
      if (!/^\d{6,20}$/.test(pixel)) return html;
      return html.replace("<body>", `<body>\n    <noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${pixel}&ev=PageView&noscript=1" /></noscript>`);
    },
    generateBundle() {
      const robots = ["User-agent: *", "Allow: /", "Disallow: /thank-you", site ? `Sitemap: ${site}/sitemap.xml` : ""].filter(Boolean).join("\n") + "\n";
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
      if (site) {
        const urls = pages.map((p) => `  <url><loc>${site}${p}</loc></url>`).join("\n");
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "VITE_");
  return { plugins: [react(), seo(env)] };
});
