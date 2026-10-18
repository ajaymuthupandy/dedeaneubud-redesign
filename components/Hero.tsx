"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { heroSlides } from "@/lib/content";

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative h-svh min-h-[560px] overflow-hidden bg-ink">
      {heroSlides.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            preload={i === 0}
            className={`object-cover ${i === index ? "kenburns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/60" />
      {/* Extra shade behind the header so the thin logo stays legible */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent" />

      {/* Headline centred in the visible area below the fixed header */}
      <div className="relative flex h-full flex-col items-center justify-center px-5 pt-18 text-center text-white">
        {/* Logo lettering (Segoe Script) as artwork so it looks identical on every device */}
        <h1>
          <span className="sr-only">The Hidden Gem in Ubud</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/headline-line.svg"
            alt=""
            aria-hidden
            width={1400}
            height={89}
            className="hidden h-auto w-[min(69vw,1400px)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)] lg:block"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/headline-stack.svg"
            alt=""
            aria-hidden
            width={560}
            height={188}
            className="h-auto w-[min(88vw,560px)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)] lg:hidden"
          />
        </h1>
        {/* "Dedeane" in Balinese script, taken from the logo artwork */}
        <Image
          src="/images/brand/balinese.webp"
          alt="Dedeane in Balinese script"
          width={294}
          height={87}
          preload
          className="mt-4 h-auto w-[clamp(150px,19vw,300px)] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
        />
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 grid size-11 -translate-x-1/2 place-items-center text-white/80 transition-colors hover:text-white"
      >
        <ChevronDown size={28} strokeWidth={1.2} className="scroll-cue" />
      </a>
    </section>
  );
}
