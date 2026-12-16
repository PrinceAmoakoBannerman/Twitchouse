import { useEffect } from "react";

const SITE = "Twitchouse Africa";

/** Sets the page title and meta description for search engines and sharing. */
export function useSeo(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Experiential & Campus Marketing`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [title, description]);
}

/** Loads Google Analytics only when VITE_GA_ID is set. */
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID;
  if (!id) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
}

export function trackPage(path) {
  if (window.gtag && import.meta.env.VITE_GA_ID) {
    window.gtag("event", "page_view", { page_path: path });
  }
}
