"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { bookLink, nav } from "@/lib/content";

const HEADER_H = 72;

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      // Active section = last one whose top has passed just below the header
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= HEADER_H + 120) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    // Unlock scrolling first (mobile menu), then scroll on the next frame
    setOpen(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_H;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", href);
    });
  };

  const dark = solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        dark ? "bg-cream shadow-[0_1px_0_rgba(24,24,24,0.08)]" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-18 items-center justify-between">
        <a href="#top" onClick={(e) => go(e, "#top")} aria-label="Dedeane Ubud home" className="relative z-10">
          <Image
            src="/images/brand/logo.webp"
            alt="Dedeane Ubud"
            width={529}
            height={224}
            preload
            className={`h-12 w-auto transition-[filter] duration-500 ${dark ? "invert" : ""}`}
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-2.5 font-nav text-lg tracking-wide transition-colors hover:text-gold after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                  isActive ? "text-gold after:scale-x-100" : `${dark ? "text-ink" : "text-white"} after:scale-x-0`
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a href={bookLink()} target="_blank" rel="noopener" className="btn btn-gold !py-3">
            Book Now
          </a>
        </nav>

        {/* Phones: keep booking one tap away instead of inside the menu */}
        <div className="relative z-10 flex items-center gap-2 lg:hidden">
          {!open && (
            <a href={bookLink()} target="_blank" rel="noopener" className="btn btn-gold !px-4 !py-3.5 !text-xs">
              Book
            </a>
          )}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid size-11 place-items-center ${dark ? "text-ink" : "text-white"}`}
          >
            {open ? <X size={26} strokeWidth={1.4} /> : <Menu size={26} strokeWidth={1.4} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 flex flex-col items-center justify-center gap-6 bg-ink/97 transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => go(e, item.href)}
            className={`font-display text-4xl transition-colors hover:text-sand ${
              active === item.href.slice(1) ? "text-sand" : "text-white"
            }`}
          >
            {item.label}
          </a>
        ))}
        <a href={bookLink()} target="_blank" rel="noopener" className="btn btn-gold mt-4">
          Book Now
        </a>
      </div>
    </header>
  );
}
