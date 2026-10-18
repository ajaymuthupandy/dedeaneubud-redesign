import Image from "next/image";
import {
  Bed,
  Dumbbell,
  Flower2,
  Landmark,
  Leaf,
  Plane,
  Salad,
  Sparkles,
  Users,
} from "lucide-react";
import { bookLink, retreat } from "@/lib/content";
import Reveal from "./Reveal";

const icons = [Dumbbell, Flower2, Salad, Landmark, Bed, Plane, Sparkles, Users, Leaf];

export default function Retreat() {
  return (
    <section id="retreat" className="grid bg-white lg:grid-cols-[1fr_1.1fr]">
      <div className="relative min-h-[360px] lg:order-2 lg:min-h-full">
        <Image
          src={retreat.image}
          alt="Retreat guests in meditation with flower garlands"
          fill
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="pl-gutter flex flex-col justify-center py-14 pr-5 md:py-16 md:pr-12 lg:pr-16 xl:pr-20">
        <Reveal>
          <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">7-Night Yoga Retreat</h2>
          <p className="mt-4 text-[15px] text-ink/70">
            An intimate, all-inclusive week of healing in Ubud. No hidden fees.
          </p>
        </Reveal>

        <ul className="mt-8 grid grid-cols-2 gap-px bg-ink/10 sm:grid-cols-3">
          {retreat.includes.map((item, i) => {
            const Icon = icons[i];
            return (
              <li key={item} className="flex items-center gap-3 bg-white px-3 py-4 last:col-span-2 sm:last:col-span-1 sm:flex-col sm:items-start sm:gap-2 sm:px-4">
                <Icon size={20} strokeWidth={1.3} className="shrink-0 text-gold" />
                <span className="text-sm leading-snug text-ink">{item}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 bg-ink px-6 py-6 text-white md:px-8">
          <div>
            <p className="font-display text-5xl leading-none">
              {retreat.price}
              <span className="ml-2 font-sans text-sm text-white/60">/ 7-day package</span>
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.18em] text-sand">{retreat.facts.join("  ·  ")}</p>
            <p className="mt-1.5 text-xs text-white/60">Reserve on WhatsApp – we confirm your start date.</p>
          </div>
          <a href={bookLink("the 7-day yoga retreat")} target="_blank" rel="noopener" className="btn btn-gold">
            Book Your Spot
          </a>
        </div>
      </div>
    </section>
  );
}
