import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { galleryData } from "../data/barbershopData";
import { Maximize2, X, ChevronLeft, ChevronRight, Compass, Camera } from "lucide-react";

export default function Gallery() {
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tags = ["all", "Fades & Trims", "Shaving Rituals", "The Ambiance", "Spa Aromatics", "The Space", "Sensory Detail"];

  const filteredItems = selectedTag === "all"
    ? galleryData
    : galleryData.filter(item => item.tag === selectedTag);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIndex = lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1;
    setLightboxIndex(prevIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIndex = lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1;
    setLightboxIndex(nextIndex);
  };

  return (
    <div className="pt-28 md:pt-36 bg-[#0B0B0B] min-h-screen">
      {/* Visual Title Header */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
          cinematic imagery &amp; studio vignettes
        </span>
        <h1 className="font-serif text-4xl sm:text-5.5xl md:text-6xl text-[#E7DCCB] font-extralight tracking-tight max-w-4xl mx-auto italic leading-tight">
          Visual Notebook
        </h1>
        <div className="h-[1.5px] w-24 bg-[#8A5A3C] mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
          An ongoing study of tactile materials, sharp geometry, and slow hospitality. Flip through authentic moments highlighting our craftsmanship, grooming artifacts, and luxury studio details.
        </p>

        {/* Filter Badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-3 pb-6 border-b border-[#231713]/30 max-w-4xl mx-auto">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 sm:px-5 py-2 rounded-lg text-[10px] md:text-xs font-mono uppercase tracking-widest transition-all focus:outline-none ${
                selectedTag === tag
                  ? "bg-[#8A5A3C] text-[#E7DCCB]"
                  : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Images Display */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer bg-[#120F0D] aspect-[4/3] sm:aspect-square border border-[#2B1D16]/20 shadow-lg"
              >
                {/* Image element with cinematic dark filters */}
                <img
                  src={item.url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover filter brightness-[75%] saturate-[45%] contrast-110 group-hover:scale-105 group-hover:brightness-[90%] transition-all duration-[800ms]"
                />

                {/* Hover glass frame details overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8" />

                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-white/5 h-8 w-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Maximize2 className="h-3.5 w-3.5 text-[#E7DCCB]" />
                </div>

                <div className="absolute bottom-6 left-6 z-10">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A5A3C] block mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-[#E7DCCB] font-light leading-snug">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Modal Carousel Backdrop */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-md flex flex-col justify-between p-6 overflow-hidden"
          >
            {/* Close action button */}
            <div className="flex items-center justify-between z-20 pb-4 max-w-7xl mx-auto w-full border-b border-white/5">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A5A3C]">
                NOIR &amp; CO. // GALLERY LIGHTBOX
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="h-10 w-10 rounded-full bg-white/5 hover:bg-[#8A5A3C] border border-white/10 flex items-center justify-center text-white transition-all"
                aria-label="Close Lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Principal Picture slider container */}
            <div className="relative flex-1 flex items-center justify-center max-w-5xl mx-auto w-full my-8">
              {/* Previous swipe */}
              <button
                onClick={handlePrev}
                className="absolute left-0 sm:-left-16 z-20 h-12 w-12 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:bg-[#8A5A3C] hover:border-transparent transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative max-h-[70vh] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
                <img
                  src={filteredItems[lightboxIndex].url}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-h-[70vh] object-contain filter brightness-[90%] saturate-[50%] contrast-[105%]"
                />
              </div>

              {/* Next swipe */}
              <button
                onClick={handleNext}
                className="absolute right-0 sm:-right-16 z-20 h-12 w-12 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:bg-[#8A5A3C] hover:border-transparent transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Metadata Footer bar info */}
            <div className="text-center z-10 pt-4 max-w-xl mx-auto w-full">
              <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#8A5A3C] block mb-2">
                {filteredItems[lightboxIndex].tag}
              </span>
              <h2 className="font-serif text-2xl text-[#E7DCCB] font-light leading-snug">
                {filteredItems[lightboxIndex].title}
              </h2>
              <p className="text-[10px] font-mono text-white/30 uppercase mt-3">
                Image {lightboxIndex + 1} of {filteredItems.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
