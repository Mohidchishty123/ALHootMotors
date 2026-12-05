import { BackToTop } from "@/components/BackToTop";
import { BrandMarquee } from "@/components/BrandMarquee";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Inventory } from "@/components/Inventory";
import { Navbar } from "@/components/Navbar";
import { Showroom } from "@/components/Showroom";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { WhyRatwah } from "@/components/WhyRatwah";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandMarquee />
        <Inventory />
        <WhyRatwah />
        <Showroom />
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </div>
  );
}
