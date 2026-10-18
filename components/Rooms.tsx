"use client";

import Image from "next/image";
import { useState } from "react";
import { AirVent, Bath, Trees, Wifi } from "lucide-react";
import { bookLink, rooms } from "@/lib/content";

const amenities = [
  { Icon: AirVent, label: "A/C" },
  { Icon: Bath, label: "Private Bath" },
  { Icon: Trees, label: "Garden" },
  { Icon: Wifi, label: "Wi-Fi" },
];

export default function Rooms() {
  const [active, setActive] = useState(0);
  const room = rooms[active];

  return (
    <section id="rooms" className="flex bg-cream py-12 md:py-14 lg:h-[calc(100svh-4.5rem)] lg:min-h-[540px] lg:py-10">
      <div className="wrap grid gap-6 lg:h-full lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        {/* Selected room photo */}
        <div className="relative aspect-[4/3] overflow-hidden bg-ink/5 lg:aspect-auto lg:h-full">
          {rooms.map((r, i) => (
            <Image
              key={r.image}
              src={r.image}
              alt={`${r.no} – ${r.name}`}
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              className={`object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>

        {/* Details + room picker */}
        <div className="flex min-h-0 flex-col gap-5">
          <div>
            <h2 className="font-serif text-4xl text-ink md:text-5xl">Our Rooms</h2>
            <p className="mt-2 text-[15px] text-ink/65">Garden, pool and patio rooms with Balinese charm.</p>
          </div>

          <div className="border-y border-ink/10 py-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-gold-dark">
                  {room.no} · {room.bed} · {room.feature}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-ink">{room.name}</h3>
                <p className="mt-1 text-sm text-ink/65">{room.text}</p>
              </div>
              <a href={bookLink(`${room.no} – ${room.name}`)} target="_blank" rel="noopener" className="btn btn-gold shrink-0">
                Book This Room
              </a>
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.12em] text-ink/70">
              {amenities.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-1.5">
                  <Icon size={15} strokeWidth={1.4} className="text-gold" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8 lg:min-h-0 lg:flex-1 lg:grid-cols-4 lg:grid-rows-4">
            {rooms.map((r, i) => (
              <li key={r.image} className="lg:min-h-0">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${r.no} – ${r.name}`}
                  aria-pressed={i === active}
                  className={`relative block aspect-square w-full overflow-hidden lg:aspect-auto lg:h-full outline-offset-2 transition ${
                    i === active ? "outline-2 outline-gold" : "opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={r.image} alt="" fill sizes="(min-width: 1024px) 10vw, 25vw" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
