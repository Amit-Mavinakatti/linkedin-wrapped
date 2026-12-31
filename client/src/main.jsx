import "./story-scenes.css";
import { Analytics } from "@vercel/analytics/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "./index.css";
import App from "./App.jsx";

function VisitNotification() {
  const location = useLocation();

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    const userAgent = navigator.userAgent || "";
    if (navigator.webdriver || /bot|crawler|spider|headless/i.test(userAgent)) return;

    fetch(`${apiUrl}/api/visit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page: location.pathname,
        referrer: document.referrer || "Direct / unavailable"
      }),
      keepalive: true
    }).catch(() => {});
  }, [location.pathname]);

  return null;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Analytics />
    </BrowserRouter>
  </StrictMode>
);
