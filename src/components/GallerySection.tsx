"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GalleryItem, Lang, PROFILE } from "@/data/profile";
import TiltCard3D from "./TiltCard3D";

interface GallerySectionProps {
  lang: Lang;
}

type FilterKey = "all" | "academic" | "milestones" | "campus";

export default function GallerySection({ lang }: GallerySectionProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items: GalleryItem[] =
    filter === "all"
      ? PROFILE.gallery
      : PROFILE.gallery.filter((g) => g.category === filter);

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length]);

  const filterKeys: FilterKey[] = ["all", "academic", "milestones", "campus"];

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 bg-[#F4ECE0]/70 border-t border-[#6B1D2F]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#6B1D2F] font-body-lit">
              <span className="w-8 h-[1.5px] bg-[#C4963E]" />
              {PROFILE.ui.galleryEyebrow[lang]}
            </div>
            <h2
              className={`text-3xl sm:text-4xl font-semibold text-[#1F1A17] ${
                lang === "hi" ? "font-display-hi" : "font-serif-en-display"
              }`}
            >
              {PROFILE.ui.galleryTitle[lang]}
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {filterKeys.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFilter(key);
                    setActiveIndex(null);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium font-body-lit border transition-all cursor-pointer ${
                    active
                      ? "bg-[#6B1D2F] text-[#FAF6F0] border-[#6B1D2F] shadow-sm"
                      : "bg-[#FFFDF9] text-[#4A3F38] border-[#6B1D2F]/18 hover:border-[#C4963E] hover:text-[#6B1D2F]"
                  }`}
                >
                  {PROFILE.ui.galleryFilters[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated 3D Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
              >
                <TiltCard3D intensity={7} className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group w-full h-full text-left rounded-2xl bg-[#FFFDF9] border border-[#6B1D2F]/14 p-2 shadow-[0_10px_28px_rgba(31,26,23,0.06)] hover:border-[#C4963E]/65 transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-[#EFE6D8] w-full">
                      <img
                        src={item.src}
                        alt={item.alt[lang]}
                        loading="lazy"
                        style={{ objectPosition: item.objectPosition ?? "center 25%" }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#FAF6F0]/90 backdrop-blur-sm border border-[#C4963E]/45 text-[11px] font-semibold text-[#6B1D2F] font-body-lit">
                        {item.year}
                      </span>
                      <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-[#1F1A17]/60 text-[#FAF6F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="px-2.5 pt-3 pb-2 space-y-0.5">
                      <div className="font-serif-lit text-sm font-semibold text-[#1F1A17] line-clamp-1">
                        {item.title[lang]}
                      </div>
                      <div className="font-body-lit text-xs text-[#6B5D54] line-clamp-1">
                        {item.subtitle[lang]}
                      </div>
                    </div>
                  </button>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#1F1A17]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setActiveIndex(null)}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + items.length) % items.length);
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/24 text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#C4963E]/50 shadow-2xl"
            >
              <div className="bg-[#1B1613] flex items-center justify-center max-h-[72vh] overflow-hidden">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt[lang]}
                  className="max-h-[72vh] w-auto object-contain"
                />
              </div>
              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-2 bg-[#FFFDF9]">
                <div>
                  <h3 className="font-serif-lit text-base sm:text-lg font-semibold text-[#1F1A17]">
                    {activeItem.title[lang]}
                  </h3>
                  <p className="font-body-lit text-xs sm:text-sm text-[#5C5048]">
                    {activeItem.subtitle[lang]}
                  </p>
                </div>
                <span className="font-body-lit text-xs font-semibold text-[#6B1D2F] bg-[#C4963E]/20 px-3 py-1 rounded-full">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % items.length);
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/24 text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
