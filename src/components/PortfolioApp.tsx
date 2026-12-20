"use client";

import { useEffect, useState } from "react";
import { Lang } from "@/data/profile";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutAndQuoteSection from "./AboutAndQuoteSection";
import LiteraryInfluencesSection from "./LiteraryInfluencesSection";
import JourneyTimeline from "./JourneyTimeline";
import GallerySection from "./GallerySection";
import ContactAndFooter from "./ContactAndFooter";
import ScrollProgressAndGuide from "./ScrollProgressAndGuide";
import AcademicCvModal from "./AcademicCvModal";

export default function PortfolioApp() {
  const [lang, setLang] = useState<Lang>("hi");
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("pushpanjali-lang");
    if (saved === "hi" || saved === "en") {
      setLang(saved);
    }
  }, []);

  const handleToggleLang = (next: Lang) => {
    setLang(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("pushpanjali-lang", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="paper-bg min-h-screen text-[#1F1A17]">
      <ScrollProgressAndGuide lang={lang} />
      <Navbar lang={lang} onToggleLang={handleToggleLang} onOpenCv={() => setCvOpen(true)} />
      <main>
        <HeroSection lang={lang} onOpenCv={() => setCvOpen(true)} />
        <AboutAndQuoteSection lang={lang} />
        <LiteraryInfluencesSection lang={lang} />
        <JourneyTimeline lang={lang} />
        <GallerySection lang={lang} />
        <ContactAndFooter lang={lang} />
      </main>
      <AcademicCvModal open={cvOpen} onClose={() => setCvOpen(false)} lang={lang} />
    </div>
  );
}
