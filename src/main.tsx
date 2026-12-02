import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import type { ReactNode } from "react";
import "./index.css";
import { captureUtms, initPixel } from "./lib";
import { App } from "./App";

captureUtms();
initPixel();

const Router = ({ children }: { children: ReactNode }) => (
  <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>{children}</BrowserRouter>
);
const root = document.getElementById("root")!;
// "/" ships pre-rendered HTML (see scripts/prerender.mjs) → hydrate it; every other route renders from scratch.
if (root.hasChildNodes()) hydrateRoot(root, <App Router={Router} />);
else createRoot(root).render(<App Router={Router} />);
