import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
const metadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "A kinder tomorrow",
    description:
      "Discover Vimaan Suan Foundation and explore ways to get involved.",
  },
  "/about": {
    title: "About VSF",
    description: "Get to know Vimaan Suan Foundation and its focus on dogs.",
  },
  "/adopt": {
    title: "Adopt",
    description:
      "Explore adoption through VSF and preview an adoption enquiry. No enquiries are submitted in demo mode.",
  },
  "/cats": {
    title: "Our cat welfare partner",
    description:
      "A dedicated space for Project ROAM’s independent cat welfare partner. Official partner details are pending.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Explore ways to connect with Vimaan Suan Foundation. Contact form submissions are disabled in this prototype.",
  },
  "/donate": {
    title: "Donate",
    description:
      "Explore USD donation options for Vimaan Suan Foundation. Payment processing is unavailable in this prototype.",
  },
};
export function RouteEffects() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    const page = metadata[pathname] ?? {
      title: "Page not found",
      description:
        "This page could not be found. Return to Vimaan Suan Foundation’s homepage.",
    };
    document.title = `Vimaan Suan Foundation — ${page.title}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    if (previous.current !== pathname) {
      document.getElementById("main")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
      previous.current = pathname;
    }
    if (hash) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    }
  }, [pathname, hash]);
  return null;
}
