"use client";

import { useEffect, useState } from "react";
import { Lang, PROFILE } from "@/data/profile";

interface ScrollProgressAndGuideProps {
  lang: Lang;
}

export default function ScrollProgressAndGuide({ lang }: ScrollProgressAndGuideProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("top");

  const chapters = [
    { id: "top", label: lang === "hi" ? "आरंभ" : "Home" },
    { id: "about", label: PROFILE.nav.about[lang] },
    { id: "influences", label: PROFILE.nav.influences[lang] },
    { id: "journey", label: PROFILE.nav.journey[lang] },
    { id: "achievements", label: PROFILE.nav.achievements[lang] },
    { id: "gallery", label: PROFILE.nav.gallery[lang] },
    { id: "contact", label: PROFILE.nav.contact[lang] },
  ];

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);

      const triggerY = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= triggerY) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  });

  return (
    <>
      {/* Top Antique-Gold Ink Progress Line */}
      <div
        aria-hidden="true"
        className="no-print fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#6B1D2F] via-[#C4963E] to-[#6B1D2F] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Subtle Floating Chapter Navigator (Desktop XL+) */}
      <nav
        aria-label="Chapter guide"
        className="no-print hidden xl:flex fixed right-3.5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {chapters.map((ch) => {
          const active = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              aria-label={ch.label}
              className="group flex items-center gap-2.5 py-0.5"
            >
              <span
                className={`font-body-lit text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shadow-xs transition-all duration-200 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 ${
                  active
                    ? "bg-[#6B1D2F] text-[#FAF6F0] border-[#6B1D2F]"
                    : "bg-[#FFFDF9] text-[#4A3F38] border-[#6B1D2F]/20"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`rounded-full transition-all duration-200 ${
                  active
                    ? "w-3 h-3 bg-[#6B1D2F] ring-4 ring-[#C4963E]/30"
                    : "w-2 h-2 bg-[#6B1D2F]/28 group-hover:bg-[#C4963E] group-hover:scale-125"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
