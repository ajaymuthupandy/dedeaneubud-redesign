"use client";

import { useEffect, useState } from "react";
import { contact } from "@/lib/content";

// Hides while a [data-no-fab] element (gold band, footer) passes behind it,
// and while the visitor scrolls down to read; reappears on scroll up.
export default function WhatsAppFab() {
  const [covered, setCovered] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const hidden = covered || scrollingDown;

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) < 8) return;
      setScrollingDown(y > lastY && y > 200);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-no-fab]");
    const covering = new Set<Element>();
    let io: IntersectionObserver | undefined;

    const observe = () => {
      io?.disconnect();
      covering.clear();
      // Watch only the bottom band of the viewport where the button sits
      const top = Math.max(window.innerHeight - 96, 0);
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) covering.add(e.target);
            else covering.delete(e.target);
          }
          setCovered(covering.size > 0);
        },
        { rootMargin: `-${top}px 0px 0px 0px` }
      );
      targets.forEach((t) => io!.observe(t));
    };

    observe();
    window.addEventListener("resize", observe);
    return () => {
      io?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-4 bottom-4 z-40 grid size-12 place-items-center md:right-5 md:bottom-5 md:size-14 rounded-full bg-gold-dark text-white shadow-lg shadow-black/20 transition-[opacity,transform] duration-300 hover:scale-105 ${
        hidden ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-6 md:size-7" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.95-3.48-.22-.36A9.42 9.42 0 0 1 2.6 12C2.6 6.8 6.84 2.56 12.05 2.56c2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.2-4.23 9.44-9.43 9.44zm8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.8.7.7 5.78.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.03-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02z" />
      </svg>
    </a>
  );
}
