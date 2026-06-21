import { Fleet } from "@/components/Fleet";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Products } from "@/components/Products";
import { Values } from "@/components/Values";
import { WhyChoose } from "@/components/WhyChoose";
import { MissionVision } from "@/components/MissionVision";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Fleet />
        <Products />
        <Values />
        <WhyChoose />
        <MissionVision />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
