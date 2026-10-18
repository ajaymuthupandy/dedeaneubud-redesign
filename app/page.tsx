import Experiences from "@/components/Experiences";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Retreat from "@/components/Retreat";
import Reviews from "@/components/Reviews";
import Ribbon from "@/components/Ribbon";
import Rooms from "@/components/Rooms";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Experiences />
        <Ribbon />
        <Rooms />
        <Retreat />
        <Reviews />
        <Gallery />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
