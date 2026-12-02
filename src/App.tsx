import { StrictMode, type ReactNode } from "react";
import { Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { RouteTracker, ToastProvider } from "./lib";
import { ContactPage, Landing, Privacy, RefundPolicy, Terms, ThankYou } from "./pages";

/** Same tree on the server (pre-render) and in the browser (hydration). `Router` is Browser- or StaticRouter. */
export function App({ Router }: { Router: (p: { children: ReactNode }) => JSX.Element }) {
  return (
    <StrictMode>
      <ToastProvider>
        <Router>
          <RouteTracker />
          <Analytics />
          <Routes>
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Landing />} />
          </Routes>
        </Router>
      </ToastProvider>
    </StrictMode>
  );
}
