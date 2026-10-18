import Image from "next/image";
import { mandala, stats } from "@/lib/content";
import Lotus from "./Lotus";
import Reveal from "./Reveal";

export default function Intro() {
  return (
    <section id="about" className="grid bg-cream md:grid-cols-2">
      <div className="relative min-h-[340px] md:min-h-full">
        <Image
          src="/images/gallery/DSC00048.webp"
          alt="Sound healing session in the Dedeane wellness hall"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="relative flex flex-col justify-center overflow-hidden px-6 py-14 md:px-12 md:py-16 lg:px-20">
        <Lotus className="pointer-events-none absolute top-5 right-5 hidden w-44 text-gold/30 xl:block 2xl:w-52" />
        <Reveal className="xl:pr-40 2xl:pr-48">
          <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">
            Yoga Retreat &amp; Healing
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/70">
            Built across three levels, following the Balinese philosophy of Tri Mandala.
          </p>
        </Reveal>

        <ol className="relative mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {mandala.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 100} className="flex items-baseline gap-5 py-4">
              <span className="w-9 shrink-0 font-display text-2xl tabular-nums text-gold">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-xl text-ink">{m.name}</h3>
                <p className="text-sm text-ink/65">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <dl className="relative mt-8 grid grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col border-l border-gold/40 pl-4 first:border-l-0 first:pl-0">
              <dt className="order-2 text-xs uppercase tracking-[0.16em] text-ink/70">{s.label}</dt>
              <dd className="font-display text-4xl text-ink md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
