import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import type { ReactNode } from "react";
import { App } from "./App";

/** Build-time render of the landing page ("/") – see scripts/prerender.mjs. */
export function render() {
  const Router = ({ children }: { children: ReactNode }) => <StaticRouter location="/">{children}</StaticRouter>;
  return renderToString(<App Router={Router} />);
}
