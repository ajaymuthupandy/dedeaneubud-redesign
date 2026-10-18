import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "./SocialIcons";
import { bookLink, contact, nav } from "@/lib/content";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer id="contact" data-no-fab className="relative overflow-hidden bg-ink text-white">
      {/* CTA and footer share one dark surface so they read as a single closing section */}
      <div className="absolute inset-x-0 top-0 h-[560px] md:h-[620px]">
        <Image
          src="/images/gallery/DSC00228.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_30%] opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-ink/50 to-ink" />
      </div>

      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center px-5 pt-24 pb-16 text-center md:pt-32 md:pb-20">
        <h2 className="font-display text-5xl leading-tight md:text-7xl">The Healing Has Begun&hellip;</h2>
        <p className="mt-4 font-quatt text-lg text-white/75">A serene sanctuary inspired by Tri Mandala.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={bookLink()} target="_blank" rel="noopener" className="btn btn-gold">
            Reserve Your Retreat
          </a>
          <a href={contact.whatsapp} target="_blank" rel="noopener" className="btn btn-line">
            Chat on WhatsApp
          </a>
        </div>
      </Reveal>

      <div className="wrap relative grid grid-cols-2 gap-x-6 gap-y-9 border-t border-white/10 py-12 lg:grid-cols-[1.3fr_1fr_1.4fr_1fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Image src="/images/brand/logo.webp" alt="Dedeane Ubud" width={529} height={224} className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Hotel &amp; yoga retreat in Ubud, blending tranquillity, comfort and spiritual renewal.
          </p>
        </div>

        <div>
          <h3 className="font-nav text-xl text-sand">Explore</h3>
          <ul className="mt-2 grid grid-cols-1 gap-x-6 font-nav text-lg tracking-wide text-white/70">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-block py-1.5 transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 row-start-3 lg:col-span-1 lg:row-start-auto">
          <h3 className="font-nav text-xl text-sand">Contact</h3>
          <ul className="mt-2 space-y-1 text-base text-white/70">
            <li>
              <a href={contact.phoneHref} className="flex gap-3 py-2 hover:text-white">
                <Phone size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex gap-3 py-2 break-all hover:text-white">
                <Mail size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" /> {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.maps} target="_blank" rel="noopener" className="flex gap-3 py-2 hover:text-white">
                <MapPin size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold" /> {contact.address}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-nav text-xl text-sand">Follow Us</h3>
          <div className="mt-4 flex gap-3">
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="grid size-11 place-items-center rounded-full bg-gold transition-colors hover:bg-white hover:text-ink"
            >
              <InstagramIcon />
            </a>
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              className="grid size-11 place-items-center rounded-full bg-gold transition-colors hover:bg-white hover:text-ink"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-5 py-5 text-center text-xs tracking-wide text-white/40">
        © Dedeane Hotel &amp; Yoga Retreat, Ubud, Bali
      </div>
    </footer>
  );
}
