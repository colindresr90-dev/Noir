import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { servicesData } from "../data/barbershopData";
import { ServiceRitual } from "../types";
import { Clock, Sparkles, Compass, Flame, ShieldAlert, Award, Coffee, GlassWater } from "lucide-react";

interface ServicesProps {
  onSelectService: (service: ServiceRitual) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | "hair" | "beard" | "ritual" | "executive">("all");
  const [hoveredSelf, setHoveredSelf] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "The Catalog" },
    { id: "hair", label: "Hair Sculpting" },
    { id: "beard", label: "Beard Architecture" },
    { id: "ritual", label: "Towel Shave Rituals" },
    { id: "executive", label: "Executive Combos" },
  ];

  // The premium ultimate ritual combo is spotlighted at the top of the menu!
  const spotlightService = servicesData.find(s => s.id === "house-combo") || servicesData[4];

  const filteredServices = servicesData.filter(s => {
    // If we select all, we show everything.
    if (activeCategory === "all") return true;
    return s.category === activeCategory;
  });

  return (
    <div className="pt-28 md:pt-36 bg-[#0B0B0B] min-h-screen text-[#E7DCCB] selection:bg-[#8A5A3C] selection:text-white overflow-hidden pb-16">
      
      {/* 1. CINEMATIC EDITORIAL HERO BANNER */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-2"
          >
            — the sacred craft of masculine restoration
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5.5xl md:text-7xl text-[#E7DCCB] font-extralight tracking-tight italic leading-none"
          >
            The Curation Menu
          </motion.h1>
          
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-[1.5px] bg-[#8A5A3C] mx-auto mt-6"
          />
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-2xl mx-auto font-sans font-light pt-2"
          >
            Uncompromising straight razor draftsmanship, customized hair architecture, and volcanic steam treatments. Choose a singular ritual below or select an unhurried executive curation to reclaim your time.
          </motion.p>
        </div>

        {/* Dynamic Navigational Filter Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 flex flex-wrap justify-center gap-2 sm:gap-3 border-b border-[#231713]/35 pb-8 max-w-4xl mx-auto px-4"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`relative px-5 sm:px-7 py-3 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-widest transition-all duration-300 focus:outline-none cursor-pointer ${
                activeCategory === cat.id
                  ? "text-[#E7DCCB] bg-[#8A5A3C] shadow-lg shadow-[#8A5A3C]/10 border border-[#8A5A3C]/40"
                  : "text-white/45 bg-white/[0.02] border border-white/5 hover:text-white hover:bg-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>
      </section>

      {/* 2. THE SIGNATURE RITUAL SPOTLIGHT */}
      {activeCategory === "all" && spotlightService && (
        <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-24 relative">
          <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-[#8A5A3C]/5 filter blur-[150px] pointer-events-none mix-blend-screen opacity-50" />
          
          <div className="border border-[#8A5A3C]/25 bg-gradient-to-br from-[#1B1714] via-[#120F0D] to-[#0B0B0B] rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 relative">
            
            {/* Spotlight Banner Header */}
            <div className="absolute top-0 left-12 right-12 h-[2.5px] bg-gradient-to-r from-transparent via-[#8A5A3C] to-transparent" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Image & Atmosphere Graphic */}
              <div className="lg:col-span-5 relative group">
                <div className="absolute -inset-2 border border-[#8A5A3C]/20 rounded-2xl pointer-events-none transform translate-y-1.5 translate-x-1.5" />
                <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] rounded-xl overflow-hidden bg-black relative shadow-2xl">
                  <picture>
                    <img
                      src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=900"
                      alt="Noir and Co custom service room leather and steam"
                      className="w-full h-full object-cover filter brightness-[60%] saturate-[30%] contrast-[110%] group-hover:scale-103 transition-transform duration-[3000ms] ease-out"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120F0D] via-transparent to-transparent opacity-80" />
                  
                  {/* Overlay sensory indicators */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 backdrop-blur-md bg-black/65 border border-white/5 rounded-xl">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#8A5A3C] block mb-1">Sensory Experience Context</span>
                    <p className="font-serif italic text-xs text-white/70">Single-malt whiskey, dual warm oils, botanical volcanic stones.</p>
                  </div>
                </div>
              </div>

              {/* Textual Narrative Details */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1.5 bg-[#8A5A3C]/15 border border-[#8A5A3C]/30 rounded-full text-[9px] font-mono tracking-widest text-[#E7DCCB] uppercase flex items-center gap-1">
                    <Sparkles className="h-3 w-3 text-[#E7DCCB]" /> House Masterpiece
                  </span>
                  <span className="text-xs font-mono text-white/30 uppercase tracking-wider">
                    {spotlightService.category} curation
                  </span>
                </div>

                <div>
                  <h2 className="font-serif text-3xl sm:text-4.5xl text-[#E7DCCB] font-extralight tracking-tight leading-none italic uppercase">
                    {spotlightService.name}
                  </h2>
                  <div className="h-[1px] w-20 bg-[#8A5A3C] my-4" />
                </div>

                <p className="text-sm sm:text-base text-[#E7DCCB]/80 leading-relaxed font-sans font-light italic">
                  &ldquo;{spotlightService.description}&rdquo;
                </p>

                {/* Characteristics and values */}
                <div className="grid grid-cols-2 gap-6 pt-3 border-t border-white/5">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#8A5A3C] uppercase tracking-wider block">Duration Allocation</span>
                    <p className="text-xs text-white/50 font-sans font-light flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#8A5A3C]/60" /> {spotlightService.duration} Minutes of Respite
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-[#8A5A3C] uppercase tracking-wider block">Patron Investment</span>
                    <p className="text-sm text-[#E7DCCB] font-mono font-bold">
                      ${spotlightService.price} <span className="text-[10px] font-mono text-white/30 tracking-normal font-light">USD (Inclusive)</span>
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center">
                  <button
                    onClick={() => onSelectService(spotlightService)}
                    className="w-full sm:w-auto px-10 py-4.5 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.25em] transition-all rounded-lg shadow-xl cursor-pointer"
                  >
                    SELECT RITUAL & SECURE APPOINTMENT
                  </button>
                  <span className="text-xs font-mono text-white/35 uppercase tracking-wider italic">
                    — Includes private decanter access
                  </span>
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 3. FLUID & COMPREHENSIVE SERVICE DIRECTORY */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-24 relative z-10">
        
        {/* Dynamic header title based on state */}
        <div className="flex items-center justify-between mb-10 pb-4 border-b border-[#231713]/20">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8A5A3C]">
            Showing {filteredServices.length} {activeCategory === "all" ? "Curated Selections" : `${activeCategory} Curations`}
          </span>
          <span className="text-[10px] font-mono text-white/20 select-none">
            CURATED CATALOG • NOIR & CO
          </span>
        </div>

        {/* The Grid - structured to avoid any container cuts off */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const isSpotlightHighlighted = service.id === "house-combo";
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.98, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  key={service.id}
                  onMouseEnter={() => setHoveredSelf(service.id)}
                  onMouseLeave={() => setHoveredSelf(null)}
                  className={`group relative rounded-2xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 overflow-hidden border min-h-[360px] ${
                    isSpotlightHighlighted 
                      ? "bg-gradient-to-b from-[#1E1714] to-[#120F0D] border-[#8A5A3C]/40 shadow-[0_12px_40px_rgba(138,90,60,0.12)]" 
                      : "bg-[#131110] border-white/5 hover:border-[#8A5A3C]/35 hover:bg-[#181514]"
                  }`}
                >
                  {/* Subtle inner linear gradient highlight */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Feature Accent Flag */}
                  {service.popular && (
                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-[#8A5A3C] text-[#E7DCCB] text-[8.5px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/5">
                      <Sparkles className="h-2.5 w-2.5" />
                      Popular Ritual
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Header values */}
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-[9px] font-mono text-white/25 uppercase tracking-widest">
                        0{index + 1} / {service.category} craft
                      </span>
                      <div className="font-mono text-lg text-[#E7DCCB] font-bold">
                        ${service.price} <span className="text-[9px] text-white/30 font-light">USD</span>
                      </div>
                    </div>

                    {/* Service Name */}
                    <h3 className="font-serif text-2xl sm:text-2.5xl text-[#E7DCCB] font-extralight tracking-tight group-hover:text-white transition-colors duration-300">
                      {service.name}
                    </h3>

                    {/* Splitter */}
                    <div className="h-[1px] w-12 bg-[#8A5A3C]/40" />

                    {/* Time breakdown inside box */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/[0.02] border border-white/5 rounded text-[9.5px] font-mono uppercase tracking-wider text-[#E7DCCB]/60">
                      <Clock className="h-3 w-3 text-[#8A5A3C]" /> {service.duration} Minutes of Session time
                    </div>

                    {/* Beautiful, breathable narrative description */}
                    <p className="text-xs sm:text-sm text-white/55 leading-relaxed font-sans font-light italic">
                      &ldquo;{service.description}&rdquo;
                    </p>
                  </div>

                  {/* CTA Area */}
                  <div className="pt-8 mt-6 border-t border-white/5 flex items-center justify-between gap-4">
                    <button
                      onClick={() => onSelectService(service)}
                      className="px-6 py-3.5 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-[10px] font-mono uppercase tracking-[0.2em] transition-all rounded w-full sm:w-auto text-center cursor-pointer"
                    >
                      Book This Curation
                    </button>
                    <span className="hidden sm:inline-block text-[10px] font-mono text-white/25 tracking-widest group-hover:text-[#8A5A3C] transition-colors duration-300">
                      CONFIRMED SEAT
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* 4. COMPLIMENTARY EXPERIENTIAL STANDARDS */}
        <div className="mt-32 border-t border-white/5 pt-20">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block">
              — standard provisions for all registered reservations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#E7DCCB] font-light italic">
              Complimentary Patron Reserves
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="p-8 sm:p-10 rounded-2xl bg-[#131110] border border-white/5 hover:border-[#8A5A3C]/20 transition-all duration-400 group relative">
              <div className="absolute top-6 right-6 text-white/5 font-mono text-4xl block font-extrabold select-none">I</div>
              <div className="h-10 w-10 rounded-lg bg-[#8A5A3C]/10 border border-[#8A5A3C]/20 flex items-center justify-center mb-6 text-[#8A5A3C]">
                <Coffee className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl text-[#E7DCCB] italic mb-3">Single-Malt &amp; Roast Curation</h3>
              <p className="text-xs text-white/45 leading-relaxed font-sans font-light">
                All appointments include access to our complimentary single-malt decanter bar, vintage dry vermouth tonics, or custom double-espresso blends.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl bg-[#131110] border border-white/5 hover:border-[#8A5A3C]/20 transition-all duration-400 group relative">
              <div className="absolute top-6 right-6 text-white/5 font-mono text-4xl block font-extrabold select-none">II</div>
              <div className="h-10 w-10 rounded-lg bg-[#8A5A3C]/10 border border-[#8A5A3C]/20 flex items-center justify-center mb-6 text-[#8A5A3C]">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl text-[#E7DCCB] italic mb-3">Volcanic Double Steam</h3>
              <p className="text-xs text-white/45 leading-relaxed font-sans font-light">
                Every service features pre-shave steam manipulation and dual eucalyptus oil hot towels wrapped under light compression to trigger somatic serenity.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-2xl bg-[#131110] border border-white/5 hover:border-[#8A5A3C]/20 transition-all duration-400 group relative col-span-1 sm:col-span-2 lg:col-span-1">
              <div className="absolute top-6 right-6 text-white/5 font-mono text-4xl block font-extrabold select-none">III</div>
              <div className="h-10 w-10 rounded-lg bg-[#8A5A3C]/10 border border-[#8A5A3C]/20 flex items-center justify-center mb-6 text-[#8A5A3C]">
                <GlassWater className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl text-[#E7DCCB] italic mb-3">Rare Botanical Infusions</h3>
              <p className="text-xs text-white/45 leading-relaxed font-sans font-light">
                We utilize rare, zero-shine botanical oils sourced directly from Japanese tea trees and Italian bergamot peels to lock in optimal hair structure and scalp vigor.
              </p>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}
