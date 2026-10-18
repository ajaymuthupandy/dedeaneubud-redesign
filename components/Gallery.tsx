import Image from "next/image";
import { InstagramIcon } from "./SocialIcons";
import { contact, gallery } from "@/lib/content";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="grid grid-flow-dense auto-rows-[44vw] grid-cols-2 sm:auto-rows-[30vw] md:auto-rows-[22vw] md:grid-cols-4 xl:auto-rows-[18vw]"
    >
      <div className="pl-gutter flex flex-col justify-center bg-cream py-5 pr-4 md:py-8 md:pr-6">
        <h2 className="font-serif text-2xl leading-tight text-ink md:text-3xl xl:text-5xl">
          A Glimpse Into Paradise
        </h2>
        <a
          href={contact.instagram}
          target="_blank"
          rel="noopener"
          className="mt-1 inline-flex items-center gap-2 py-3.5 text-xs uppercase tracking-[0.18em] text-gold-dark hover:text-ink"
        >
          <InstagramIcon size={16} /> @dedeane.ubud
        </a>
      </div>

      {gallery.map((g) => (
        <div
          key={g.src}
          className={`group relative overflow-hidden ${g.big ? "col-span-2 row-span-2" : ""} ${g.mobileHidden ? "hidden md:block" : ""}`}
        >
          <Image
            src={g.src}
            alt={g.alt}
            fill
            sizes={g.big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </div>
      ))}
    </section>
  );
}
