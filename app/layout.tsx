import type { Metadata, Viewport } from "next";
import {
  Gilda_Display,
  Libre_Caslon_Display,
  Outfit,
  Playfair_Display,
  Quattrocento,
} from "next/font/google";
import "./globals.css";

const caslon = Libre_Caslon_Display({ variable: "--font-caslon", weight: "400", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const gilda = Gilda_Display({ variable: "--font-gilda", weight: "400", subsets: ["latin"] });
const quattrocento = Quattrocento({ variable: "--font-quattrocento", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://dedeaneubud.com"),
  alternates: { canonical: "/" },
  title: "Dedeane Ubud | Hotel & Yoga Retreat in Ubud, Bali",
  description:
    "A boutique hotel and yoga retreat in Ubud, Bali, built on the Balinese philosophy of Tri Mandala. Yoga, spa, pool and 26 rooms surrounded by tropical gardens.",
  openGraph: {
    title: "Dedeane Ubud | Hotel & Yoga Retreat",
    description: "The hidden gem in Ubud: yoga, healing and peaceful stays in Bali.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Pool and garden at Dedeane Ubud" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#181818",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${caslon.variable} ${playfair.variable} ${outfit.variable} ${gilda.variable} ${quattrocento.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
