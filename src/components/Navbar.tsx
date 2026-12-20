"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";

interface NavbarProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  onOpenCv: () => void;
}

export default function Navbar({ lang, onToggleLang, onOpenCv }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: PROFILE.nav.about[lang] },
    { href: "#influences", label: PROFILE.nav.influences[lang] },
    { href: "#journey", label: PROFILE.nav.journey[lang] },
    { href: "#achievements", label: PROFILE.nav.achievements[lang] },
    { href: "#gallery", label: PROFILE.nav.gallery[lang] },
    { href: "#contact", label: PROFILE.nav.contact[lang] },
  ];

  return (
    <header
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF6F0]/92 backdrop-blur-md border-b border-[#6B1D2F]/12 shadow-[0_6px_24px_rgba(31,26,23,0.06)] py-3"
          : "bg-[#FAF6F0]/45 backdrop-blur-sm border-b border-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="flex items-center gap-3 group min-w-0"
          onClick={() => setMenuOpen(false)}
        >
          <span className="w-10 h-10 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] border border-[#C4963E]/55 flex items-center justify-center font-display-hi text-lg shadow-sm group-hover:bg-[#4F1422] transition-colors shrink-0">
            {PROFILE.monogram[lang]}
          </span>
          <div className="min-w-0">
            <div className="font-serif-lit font-semibold text-sm sm:text-base text-[#1F1A17] leading-normal py-0.5 truncate">
              {PROFILE.name[lang]}
            </div>
            <div className="font-body-lit text-xs text-[#6B1D2F] leading-snug truncate">
              {PROFILE.currentCollegeShort[lang]}
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body-lit text-sm font-medium text-[#3C312B] hover:text-[#6B1D2F] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C4963E] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: CV Button + Bilingual Switch + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold font-body-lit bg-[#FFFDF9] border border-[#C4963E]/55 text-[#6B1D2F] hover:bg-[#6B1D2F] hover:text-[#FAF6F0] hover:border-[#6B1D2F] transition-colors cursor-pointer"
          >
            {lang === "hi" ? "परिचय-पत्र" : "CV"}
          </button>
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center rounded-full p-0.5 bg-[#FFFDF9] border border-[#6B1D2F]/20 shadow-xs"
          >
            <button
              type="button"
              onClick={() => onToggleLang("hi")}
              className={`px-3 py-1 rounded-full text-xs font-medium font-body-lit transition-all cursor-pointer ${
                lang === "hi"
                  ? "bg-[#6B1D2F] text-[#FAF6F0] shadow-xs"
                  : "text-[#5C5048] hover:text-[#6B1D2F]"
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`px-3 py-1 rounded-full text-xs font-medium font-body-lit transition-all cursor-pointer ${
                lang === "en"
                  ? "bg-[#6B1D2F] text-[#FAF6F0] shadow-xs"
                  : "text-[#5C5048] hover:text-[#6B1D2F]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden p-2 rounded-lg border border-[#6B1D2F]/20 bg-[#FFFDF9] text-[#1F1A17] hover:bg-[#F2E9DC] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#FAF6F0]/98 backdrop-blur-lg border-b border-[#6B1D2F]/15 px-5 pt-2 pb-5 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg font-body-lit text-sm font-medium text-[#1F1A17] hover:bg-[#6B1D2F]/8 hover:text-[#6B1D2F] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenCv();
              }}
              className="mt-1 py-2.5 px-3 rounded-lg font-body-lit text-sm font-semibold text-left text-[#6B1D2F] bg-[#6B1D2F]/8 hover:bg-[#6B1D2F]/14 transition-colors cursor-pointer"
            >
              {PROFILE.ui.viewCv[lang]}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
