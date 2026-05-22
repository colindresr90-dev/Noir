import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ServiceRitual } from "../types";
import { Clock, Sparkles, Coffee, Flame, GlassWater, Plus, Minus, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface ServicesProps {
  onSelectService: (service: ServiceRitual) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const { services, serviceImages, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"all" | "hair" | "beard" | "ritual" | "executive">("all");
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const categories = [
    { id: "all", label: t("services.catalog") },
    { id: "hair", label: t("services.hair") },
    { id: "beard", label: t("services.beard") },
    { id: "ritual", label: t("services.ritual") },
    { id: "executive", label: t("services.executive") },
  ];

  const filteredServices = services.filter(s => {
    if (activeCategory === "all") return true;
    return s.category === activeCategory;
  });

  // Get active visual metadata for the hovered or first available service in the category
  const activeHoverId = hoveredService || expandedService || filteredServices[0]?.id || "house-combo";
  const visualMeta = serviceImages[activeHoverId] || serviceImages["house-combo"];

  const handleToggleExpand = (id: string, e: React.MouseEvent) => {
    // If we click on the book button, don't toggle expand
    const target = e.target as HTMLElement;
    if (target.closest(".book-btn")) return;
    
    setExpandedService(prev => (prev === id ? null : id));
  };

  return (
    <div className="pt-28 md:pt-36 bg-bg-void min-h-screen text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden pb-24 relative">
      {/* Editorial subtle light flares */}
      <div className="absolute top-[15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent/5 filter blur-[150px] pointer-events-none mix-blend-screen opacity-40" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent/3 filter blur-[150px] pointer-events-none mix-blend-screen opacity-30" />

      {/* 1. CINEMATIC HEADER BLOCK */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-16 relative z-10">
        <div className="max-w-4xl space-y-4">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] text-accent uppercase block mb-1">
            {t("services.tagline")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7.5xl text-text-primary font-extralight tracking-tight italic leading-none">
            {t("services.title")}
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary/50 leading-relaxed max-w-2xl font-sans font-light pt-4 border-t border-border-subtle mt-6">
            {t("services.desc")}
          </p>
        </div>

        {/* Inline Luxury Category Tab Indicators */}
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-4 border-b border-border-subtle pb-6">
          {categories.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setExpandedService(null);
              }}
              className="relative py-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] transition-colors cursor-pointer text-text-secondary/60 hover:text-text-primary"
            >
              <span className="text-[9px] text-accent mr-2 font-light">0{idx + 1}</span>
              {cat.label}
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="activeCategoryMenuUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 2. DUAL-COLUMN EDITORIAL MENU LEDGER */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT SIDE: RESTAURANT-STYLE PRICE LIST */}
          <div className="lg:col-span-7 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-accent pb-3 border-b border-border-subtle mb-6">
              <span>{t("services.ledger_allocation")}</span>
              <span>{t("services.ledger_price")}</span>
            </div>

            <div className="divide-y divide-border-subtle">
              {filteredServices.map((service, index) => {
                const isExpanded = expandedService === service.id;
                const features = visualMeta.inclusions || [];

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setHoveredService(service.id)}
                    onMouseLeave={() => setHoveredService(null)}
                    onClick={(e) => handleToggleExpand(service.id, e)}
                    className="py-6 sm:py-8 cursor-pointer group transition-colors duration-300 hover:bg-white/[0.01]"
                  >
                    {/* Row Main Header */}
                    <div className="flex justify-between items-baseline gap-4">
                      <div className="flex items-baseline gap-4 flex-1">
                        <span className="text-xs font-mono text-text-muted/40 group-hover:text-accent transition-colors duration-300">
                          0{index + 1}
                        </span>
                        <div className="flex flex-col">
                          <h3 className="font-serif text-xl sm:text-2xl text-text-primary font-extralight italic tracking-tight group-hover:text-text-primary/95 transition-colors duration-300 flex items-center gap-2">
                            {service.name}
                            {service.popular && (
                              <Sparkles className="h-3 w-3 text-accent animate-pulse" />
                            )}
                          </h3>
                          <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest mt-1">
                            {service.duration} {t("services.ledger_mins")}
                          </span>
                        </div>
                      </div>

                      {/* Spacer Dots */}
                      <div className="hidden sm:block flex-1 border-b border-dashed border-border-subtle mx-4 self-center h-1" />

                      {/* Price & Expand Indicator */}
                      <div className="flex items-center gap-6">
                        <span className="font-mono text-base sm:text-lg text-text-primary font-light">
                          ${service.price}
                        </span>
                        <div className="h-8 w-8 rounded-none border border-border-subtle group-hover:border-accent/40 flex items-center justify-center transition-all">
                          {isExpanded ? (
                            <Minus className="h-3 w-3 text-text-secondary/60 group-hover:text-text-primary" />
                          ) : (
                            <Plus className="h-3 w-3 text-text-secondary/60 group-hover:text-text-primary" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expandable detailed description panel */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 sm:pt-8 space-y-6">
                            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light italic max-w-2xl">
                              &ldquo;{service.description}&rdquo;
                            </p>

                            {/* Bulleted luxury features */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border-subtle">
                              {serviceImages[service.id]?.inclusions.map((inc, i) => (
                                <div key={i} className="flex items-center gap-2 text-[11px] font-sans text-text-muted">
                                  <div className="h-1 w-1 bg-accent" />
                                  <span>{inc}</span>
                                </div>
                              ))}
                            </div>

                            {/* Booking Action inside row */}
                            <div className="pt-6 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-border-subtle">
                              <span className="text-[10px] font-mono text-text-muted/50 uppercase tracking-[0.2em] italic">
                                {t("services.ledger_reserve")}
                              </span>
                              <button
                                onClick={() => onSelectService(service)}
                                className="book-btn w-full sm:w-auto px-8 py-3.5 bg-accent hover:bg-accent-hover text-text-inverse text-[10px] font-mono uppercase tracking-[0.25em] transition-all rounded-none cursor-pointer flex items-center justify-center gap-2"
                              >
                                {t("services.ledger_secure")}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: STICKY CINEMATIC CANVAS (PREVIEW) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-32">
            <div className="relative group">
              {/* Asymmetric border coordinate */}
              <div className="absolute -inset-3 border border-accent/15 rounded-none pointer-events-none transform translate-y-2 translate-x-2" />
              
              <div className="aspect-[3/4] bg-bg-carbon border border-border-default overflow-hidden relative">
                
                {/* Dynamic image fading */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeHoverId}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    src={visualMeta.url}
                    alt="Noir & Co lookbook preview"
                    className="w-full h-full object-cover filter grayscale contrast-110 sepia-[10%] brightness-[70%]"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                {/* Info Coordinate overlay */}
                <div className="absolute bottom-8 left-8 right-8 p-6 backdrop-blur-md bg-black/60 border border-border-subtle rounded-none space-y-3">
                  <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-accent block">
                    {visualMeta.coordinates}
                  </span>
                  <div className="h-[1px] w-12 bg-accent" />
                  <p className="font-serif italic text-xs text-text-secondary leading-relaxed font-light">
                    {visualMeta.notes}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. COMPLIMENTARY EXPERIENTIAL STANDARDS */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mt-32 border-t border-border-subtle pt-24 relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block">
            {t("services.reserves_title")}
          </span>
          <h2 className="font-serif text-3xl sm:text-4.5xl text-text-primary font-light italic leading-none">
            {t("services.reserves_heading")}
          </h2>
          <div className="h-[1.5px] w-16 bg-accent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="p-8 sm:p-10 rounded-none bg-gradient-to-b from-bg-carbon to-bg-void border border-border-subtle hover:border-accent/20 transition-all duration-400 group relative">
            <div className="absolute top-6 right-6 text-white/5 font-mono text-4xl block font-extrabold select-none">I</div>
            <div className="h-10 w-10 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 text-accent">
              <Coffee className="h-4 w-4" />
            </div>
            <h3 className="font-serif text-xl text-text-primary italic mb-3">{t("services.reserves_1_title")}</h3>
            <p className="text-xs text-text-secondary/60 leading-relaxed font-sans font-light">
              {t("services.reserves_1_desc")}
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-none bg-gradient-to-b from-bg-carbon to-bg-void border border-border-subtle hover:border-accent/20 transition-all duration-400 group relative">
            <div className="absolute top-6 right-6 text-white/5 font-mono text-4xl block font-extrabold select-none">II</div>
            <div className="h-10 w-10 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 text-accent">
              <Flame className="h-4 w-4" />
            </div>
            <h3 className="font-serif text-xl text-text-primary italic mb-3">{t("services.reserves_2_title")}</h3>
            <p className="text-xs text-text-secondary/60 leading-relaxed font-sans font-light">
              {t("services.reserves_2_desc")}
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-none bg-gradient-to-b from-bg-carbon to-bg-void border border-border-subtle hover:border-accent/20 transition-all duration-400 group relative col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="absolute top-6 right-6 text-white/5 font-mono text-4xl block font-extrabold select-none">III</div>
            <div className="h-10 w-10 rounded-none bg-accent/10 border border-accent/20 flex items-center justify-center mb-6 text-accent">
              <GlassWater className="h-4 w-4" />
            </div>
            <h3 className="font-serif text-xl text-text-primary italic mb-3">{t("services.reserves_3_title")}</h3>
            <p className="text-xs text-text-secondary/60 leading-relaxed font-sans font-light">
              {t("services.reserves_3_desc")}
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
