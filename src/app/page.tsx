import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Positioning from "@/components/Positioning";
import Services from "@/components/Services";
import Specialisms from "@/components/Specialisms";
import Approach from "@/components/Approach";
import Industries from "@/components/Industries";
import FoundingPartners from "@/components/FoundingPartners";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Positioning />
        <Services />
        <Specialisms />
        <Approach />
        <Industries />
        <FoundingPartners />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ThemeSwitcher />
    </>
  );
}
