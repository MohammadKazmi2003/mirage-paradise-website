"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle, Mail } from "lucide-react";
import Header from "@/components/Header";
import HeroCinematic from "@/components/HeroCinematic";
import Metrics from "@/components/Metrics";
import About from "@/components/About";
import ProjectsSection from "@/components/ProjectsSection";
import AffiliatedBand from "@/components/AffiliatedBand";
import InvestorSection from "@/components/InvestorSection";
import Gallery from "@/components/Gallery";
import GrowthStory from "@/components/GrowthStory";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative">
      <Header />
      <HeroCinematic />
      <Metrics />
      <About />
      <ProjectsSection />
      <AffiliatedBand />
      <InvestorSection />
      <Gallery />
      <GrowthStory />
      <Contact />
      <Footer />

      {/* Sticky mobile CTA */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 transform transition-transform duration-500 lg:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-3 mb-3 grid grid-cols-3 gap-2 rounded-2xl bg-[#2C1E13]/95 p-2 shadow-2xl backdrop-blur">
          <a
            href="tel:+919594935445"
            className="flex flex-col items-center gap-0.5 rounded-xl py-2 text-[#FDFBF7]"
          >
            <Phone className="h-5 w-5 text-[#C9A96A]" />
            <span className="text-[10px]">Call</span>
          </a>
          <a
            href="https://wa.me/919594935445"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 rounded-xl bg-[#25D366] py-2 text-white"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-[10px]">WhatsApp</span>
          </a>
          <a
            href="mailto:99hectors@gmail.com"
            className="flex flex-col items-center gap-0.5 rounded-xl py-2 text-[#FDFBF7]"
          >
            <Mail className="h-5 w-5 text-[#C9A96A]" />
            <span className="text-[10px]">Email</span>
          </a>
        </div>
      </div>
    </main>
  );
}
