"use client";

import { useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import { reviews } from "@/lib/content";

function Stars({ size = 14 }: { size?: number }) {
  return (
    <div className="flex gap-0.5 text-gold" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Reviews() {
  const loop = [...reviews, ...reviews];
  const [paused, setPaused] = useState(false);

  return (
    <section id="reviews" className="grid bg-cream lg:grid-cols-[calc(var(--gutter)+22rem)_1fr]">
      <div className="pl-gutter flex flex-col justify-center bg-ink py-12 pr-6 text-white md:pr-12 lg:py-14">
        <h2 className="font-serif text-4xl md:text-5xl">Guests Say</h2>
        <div className="mt-6 flex items-end gap-4">
          <span className="font-display text-7xl leading-none">4.7</span>
          <div className="pb-1.5">
            <Stars size={16} />
            <p className="mt-1.5 text-sm text-white/60">115 Google reviews</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden py-10 md:py-12">
        {/* Tapping a card also pauses, so touch users can read */}
        <div
          className={`marquee flex w-max gap-4 pl-4 ${paused ? "is-paused" : ""}`}
          onClick={() => setPaused((p) => !p)}
        >
          {loop.map((r, i) => (
            <figure
              key={i}
              aria-hidden={i >= reviews.length}
              className="flex w-[300px] shrink-0 cursor-pointer flex-col justify-between bg-white p-6 md:w-[340px]"
            >
              <div>
                <Stars />
                <blockquote className="mt-4 font-serif text-[17px] leading-relaxed text-ink">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-5 text-xs uppercase tracking-[0.16em] text-ink/60">{r.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-cream" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-cream" />
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play reviews" : "Pause reviews"}
          aria-pressed={paused}
          className="absolute right-3 bottom-1 grid size-11 place-items-center text-ink/60 transition-colors hover:text-ink md:bottom-1.5"
        >
          {paused ? <Play size={16} strokeWidth={1.6} /> : <Pause size={16} strokeWidth={1.6} />}
        </button>
      </div>
    </section>
  );
}
