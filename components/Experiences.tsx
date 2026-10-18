import Image from "next/image";
import { Flower2, Sun, Waves } from "lucide-react";
import { bookLink, experiences } from "@/lib/content";
import Lotus from "./Lotus";
import Reveal from "./Reveal";

const highlights = [
  { Icon: Sun, label: "Daily classes" },
  { Icon: Flower2, label: "Balinese spa" },
  { Icon: Waves, label: "2 pools" },
];

export default function Experiences() {
  return (
    <section id="experiences" className="bg-white">
      <Reveal className="wrap flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:gap-8 lg:py-8">
        <h2 className="shrink-0 font-serif text-4xl text-ink md:text-5xl">Move, Breathe, and Restore</h2>

        <div className="hidden flex-1 items-center gap-3 text-gold lg:flex" aria-hidden>
          <span className="h-px flex-1 bg-gold/40" />
          <Lotus className="w-12" />
          <span className="h-px flex-1 bg-gold/40" />
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <ul className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {highlights.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-ink/75 sm:text-[13px] sm:tracking-[0.12em]">
                <Icon size={18} strokeWidth={1.3} className="text-gold" />
                {label}
              </li>
            ))}
          </ul>
          <a href={bookLink("a yoga or spa session")} target="_blank" rel="noopener" className="btn btn-gold">
            Book a Session
          </a>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-3">
        {experiences.map((e) => (
          <article key={e.title} className="group relative h-72 overflow-hidden sm:h-[48vh] sm:min-h-[340px] md:h-[70vh]">
            <Image
              src={e.image}
              alt={e.title}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-10">
              <h3 className="font-display text-5xl">{e.title}</h3>
              <p className="mt-2 min-h-[3em] max-w-xs md:min-h-[4.5em] xl:min-h-[3em] text-[15px] leading-normal text-white/80">{e.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
