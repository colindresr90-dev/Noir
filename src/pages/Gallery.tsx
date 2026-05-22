import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, ChevronLeft, ChevronRight, Compass, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { gsap } from "gsap";
import SplitType from "split-type";
import { ServiceRitual } from "../types";

interface GalleryProps {
  triggerBookingFlow?: (service: ServiceRitual | null, barber: any | null) => void;
}

const getLocalizedServiceMap = (language: "en" | "es") => {
  const serviceMap: Record<string, { serviceId: string; serviceName: string; location: string; details: string; products: string[] }> = {
    "gal-1": {
      serviceId: "sig-cut",
      serviceName: language === "en" ? "The Signature Cut" : "El Corte Distintivo",
      location: language === "en" ? "STATION 01 — MAYFAIR HQ" : "ESTACIÓN 01 — Sede Mayfair",
      details: language === "en" 
        ? "Hand-guided shear styling, structural contouring, and warm-lather neck cleanup." 
        : "Estilo de tijera guiada a mano, contorno estructural y afeitado de cuello con espuma caliente.",
      products: language === "en" 
        ? ["Sandalwood Post-Wash Oil", "Matte Pomade Finish"]
        : ["Aceite de Sándalo Post-Lavado", "Acabado de Pomada Mate"]
    },
    "gal-2": {
      serviceId: "beard-sculpting",
      serviceName: language === "en" ? "Beard Sculpting & Straight Razor" : "Escultura de Barba y Navaja Libre",
      location: language === "en" ? "STATION 03 — MAYFAIR HQ" : "ESTACIÓN 03 — Sede Mayfair",
      details: language === "en" 
        ? "Traditional straight-edge cheek detailing and architectural jawlines under dense warm steam." 
        : "Perfilado tradicional de mejillas con navaja libre y líneas arquitectónicas de mandíbula bajo vapor tibio denso.",
      products: language === "en" 
        ? ["Cedarwood Pre-Shave Gel", "Botanical Beard Balm"]
        : ["Gel de Afeitado de Cedro", "Bálsamo Botánico de Barba"]
    },
    "gal-3": {
      serviceId: "house-combo",
      serviceName: language === "en" ? "The Noir & Co. Ritual Combo" : "El Combo Ritual de Noir & Co.",
      location: language === "en" ? "THE LOUNGE BAR" : "EL BAR DEL LOUNGE",
      details: language === "en" 
        ? "Our premium registered patrons waiting chambers featuring private single-malt decanters." 
        : "Nuestras salas de espera para clientes registrados de primera categoría con decantadores privados de malta única.",
      products: language === "en" 
        ? ["Vintage Malt reserves", "Private Blend Cologne"]
        : ["Reservas de Malta Vintage", "Colonia de Mezcla Privada"]
    },
    "gal-4": {
      serviceId: "hot-towel-shave",
      serviceName: language === "en" ? "The Royal Hot Towel Shave" : "El Afeitado Real con Toalla Caliente",
      location: language === "en" ? "SPA CABIN A" : "CABINA DE SPA A",
      details: language === "en" 
        ? "Somatic double-compression hot towels infused with organic eucalyptus leaves and warm oils." 
        : "Toallas calientes de doble compresión somática infundidas con hojas de eucalipto orgánicas y aceites cálidos.",
      products: language === "en" 
        ? ["Eucalyptus Pre-Shave Cream", "Cooling Aloe Post-Balm"]
        : ["Crema Pre-Afeitado de Eucalipto", "Bálsamo Post-Afeitado de Aloe Refrescante"]
    },
    "gal-5": {
      serviceId: "house-combo",
      serviceName: language === "en" ? "The Noir & Co. Ritual Combo" : "El Combo Ritual de Noir & Co.",
      location: language === "en" ? "COURTYARD SUITES" : "SUITES DEL PATIO",
      details: language === "en" 
        ? "Quiet sanctuary rooms designed with low-tungsten lighting and acoustic damping." 
        : "Habitaciones de santuario silenciosas diseñadas con iluminación de tungsteno tenue y amortiguación acústica.",
      products: language === "en" 
        ? ["Amberwood Room Spray", "Silent Session coordinates"]
        : ["Aerosol de Ámbar", "Coordenadas de Sesión Silenciosa"]
    },
    "gal-6": {
      serviceId: "executive-refresh",
      serviceName: language === "en" ? "Executive Refresh & Scalp Therapy" : "Renovación Ejecutiva y Terapia de Cuero Cabelludo",
      location: language === "en" ? "SENSORY CABINET" : "GABINETE SENSORIAL",
      details: language === "en" 
        ? "Oud wood, charcoal extract, and cedar oils massaged under compressed steam." 
        : "Madera de oud, extracto de carbón y aceites de cedro masajeados bajo vapor comprimido.",
      products: language === "en" 
        ? ["Japanese Charcoal Scrub", "Tea Tree Scalp Elixir"]
        : ["Exfoliante de Carbón Japonés", "Elixir de Cuero Cabelludo de Árbol de Té"]
    }
  };
  return serviceMap;
};

export default function Gallery({ triggerBookingFlow }: GalleryProps) {
  const { gallery, language, t, services } = useLanguage();
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tags = ["all", "Fades & Trims", "Shaving Rituals", "The Ambiance", "Spa Aromatics", "The Space", "Sensory Detail"];

  const tagMapping: Record<string, { en: string; es: string }> = {
    "all": { en: "All Chambers", es: "Todas las Cámaras" },
    "Fades & Trims": { en: "Fades & Trims", es: "Difuminados y Recortes" },
    "Shaving Rituals": { en: "Shaving Rituals", es: "Rituales de Afeitado" },
    "The Ambiance": { en: "The Ambiance", es: "El Ambiente" },
    "Spa Aromatics": { en: "Spa Aromatics", es: "Aromas de Spa" },
    "The Space": { en: "The Space", es: "El Espacio" },
    "Sensory Detail": { en: "Sensory Detail", es: "Detalles Sensoriales" }
  };

  const filteredItems = selectedTag === "all"
    ? gallery
    : gallery.filter(item => {
        const mapping = tagMapping[selectedTag];
        if (!mapping) return false;
        return item.tag === mapping.en || item.tag === mapping.es;
      });

  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLSpanElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let split: SplitType | null = null;
    if (titleRef.current) {
      split = new SplitType(titleRef.current, { types: "lines,words" });
      
      split.lines?.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.className = "split-line overflow-hidden py-1";
        line.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      gsap.fromTo(
        split.words,
        { yPercent: 100, rotateX: -10, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 1.2,
          ease: "power4.out",
          delay: 0.1,
        }
      );
    }

    gsap.fromTo(
      [subtitleRef.current, descRef.current, leftPanelRef.current],
      { opacity: 0, y: 15 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.0,
        ease: "power3.out",
        delay: 0.5,
      }
    );

    return () => {
      if (split) split.revert();
    };
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowLeft") {
        setLightboxIndex(prev => (prev === 0 || prev === null ? filteredItems.length - 1 : prev - 1));
      } else if (e.key === "ArrowRight") {
        setLightboxIndex(prev => (prev === filteredItems.length - 1 || prev === null ? 0 : prev + 1));
      } else if (e.key === "Escape") {
        setLightboxIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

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

  const getGridClasses = (index: number) => {
    // Return a uniform, clean grid layout to ensure images are aligned perfectly with no gaps
    return "col-span-1 aspect-[4/3]";
  };

  const handleBookService = (serviceId: string) => {
    const service = services.find(s => s.id === serviceId);
    if (service && triggerBookingFlow) {
      setLightboxIndex(null);
      triggerBookingFlow(service, null);
    }
  };

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;
  const localizedServiceMap = getLocalizedServiceMap(language);
  const currentMeta = currentLightboxItem ? localizedServiceMap[currentLightboxItem.id] : null;

  return (
    <div className="pt-32 md:pt-40 bg-bg-void min-h-screen text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden pb-24 relative">
      
      {/* Decorative ambient shadows */}
      <div className="absolute top-[10%] right-[-15%] w-[600px] h-[600px] rounded-full bg-accent/5 filter blur-[180px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-accent/3 filter blur-[180px] pointer-events-none mix-blend-screen" />

      {/* DUAL COLUMN INTERACTIVE EXHIBITION GRID */}
      <div className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: STICKY CURATOR CONSOLE */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8">
            <div className="space-y-4">
              <span 
                ref={subtitleRef}
                className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-accent uppercase block"
              >
                {t("gallery.subtitle")}
              </span>
              <h1 
                ref={titleRef}
                className="font-serif text-4xl sm:text-5.5xl text-text-primary font-extralight tracking-tight italic leading-tight pb-2"
              >
                {t("gallery.title")}
              </h1>
              <div className="h-[1px] w-16 bg-accent" />
              <p 
                ref={descRef}
                className="text-xs sm:text-sm text-text-secondary/50 leading-relaxed font-sans font-light pt-2"
              >
                {t("gallery.desc")}
              </p>
            </div>

            {/* Vertical Room Filter Menu */}
            <div 
              ref={leftPanelRef}
              className="pt-6 border-t border-border-subtle space-y-4"
            >
              <span className="text-[9px] font-mono tracking-widest text-accent uppercase block">
                {t("gallery.select_chamber")}
              </span>
              <div className="flex flex-col space-y-4 border-l border-border-subtle pl-4">
                {tags.map((tag, idx) => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`text-xs font-mono uppercase tracking-[0.2em] transition-all relative text-left py-1 cursor-pointer ${
                      selectedTag === tag
                        ? "text-text-primary font-medium pl-2"
                        : "text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {selectedTag === tag && (
                      <motion.div
                        layoutId="activeRoomBullet"
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-1 w-1 bg-accent"
                      />
                    )}
                    <span className="text-[9px] text-accent/60 mr-2 font-light">0{idx}</span>
                    {tagMapping[tag]?.[language] || tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SCROLLABLE LOOKBOOK GRID */}
          <div className="lg:col-span-8">
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => {
                  const globalIndex = gallery.findIndex(g => g.id === item.id);
                  const gridClass = getGridClasses(globalIndex !== -1 ? globalIndex : index);

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      key={item.id}
                      onClick={() => setLightboxIndex(index)}
                      className={`group relative rounded-none overflow-hidden cursor-pointer bg-bg-carbon border border-border-subtle hover:border-accent/35 shadow-md transition-all duration-500 ${gridClass}`}
                    >
                      <div className="absolute inset-0 border border-transparent group-hover:border-accent/20 transition-all duration-500 rounded-none z-20 pointer-events-none" />

                      <img
                        src={item.url}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover filter grayscale contrast-110 sepia-[15%] group-hover:grayscale-0 group-hover:sepia-0 group-hover:scale-103 group-hover:brightness-[85%] transition-all duration-[1200ms] ease-out"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-500" />

                      <div className="absolute top-6 right-6 h-10 w-10 bg-black/60 backdrop-blur-md border border-border-subtle rounded-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <Maximize2 className="h-4 w-4 text-accent" />
                      </div>

                      <div className="absolute bottom-6 left-6 right-6 z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-accent block mb-1">
                          {item.tag}
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl text-text-primary font-extralight italic leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>

      {/* 3. PREMIUM CINEMATIC LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIndex !== null && currentLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-bg-void flex flex-col justify-between overflow-hidden"
          >
            {/* Film grain effect inside modal */}
            <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-12 h-full w-full">
              
              {/* LEFT VIEWPORT PANEL */}
              <div className="lg:col-span-8 h-full flex flex-col justify-between p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-border-subtle bg-bg-void relative">
                
                {/* Viewport Header */}
                <div className="flex items-center justify-between z-20 w-full pb-4 border-b border-border-subtle">
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 bg-accent animate-pulse" />
                    <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-text-muted">
                      {t("gallery.lightbox_header")}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="h-10 w-10 rounded-none bg-bg-carbon hover:bg-accent border border-border-subtle hover:border-accent flex items-center justify-center text-text-secondary hover:text-text-inverse transition-all cursor-pointer"
                    aria-label="Close Lightbox"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Central picture */}
                <div className="relative flex-1 flex items-center justify-center my-6 z-20">
                  <button
                    onClick={handlePrev}
                    className="absolute left-2 z-30 h-12 w-12 rounded-none bg-bg-carbon/80 border border-border-subtle text-text-secondary flex items-center justify-center hover:bg-accent hover:text-text-inverse transition-all shadow-lg cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <div className="max-h-[60vh] max-w-[85vw] rounded-none overflow-hidden border border-border-default bg-bg-carbon/30 flex items-center justify-center relative group">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={lightboxIndex}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.35 }}
                        src={currentLightboxItem.url}
                        alt={currentLightboxItem.title}
                        className="max-h-[55vh] object-contain filter brightness-[90%]"
                      />
                    </AnimatePresence>
                  </div>

                  <button
                    onClick={handleNext}
                    className="absolute right-2 z-30 h-12 w-12 rounded-none bg-bg-carbon/80 border border-border-subtle text-text-secondary flex items-center justify-center hover:bg-accent hover:text-text-inverse transition-all shadow-lg cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Left Panel Footer Indicator */}
                <div className="z-20 w-full flex justify-between items-center text-[10px] font-mono text-text-muted border-t border-border-subtle pt-4">
                  <span>{language === "en" ? "EXHIBITED IN LONDON HQ" : "EXHIBIDO EN LA SEDE DE LONDRES"}</span>
                  <span>0{lightboxIndex + 1} / 0{filteredItems.length}</span>
                </div>
              </div>

              {/* RIGHT INFO PANEL */}
              <div className="lg:col-span-4 h-full bg-bg-void p-8 sm:p-10 flex flex-col justify-between overflow-y-auto z-20">
                <div className="space-y-8 pt-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-accent block">
                      {language === "en" ? "Room Classification: " : "Clasificación de la Cámara: "}{currentLightboxItem.tag}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-text-primary font-extralight italic tracking-tight leading-tight">
                      {currentLightboxItem.title}
                    </h2>
                  </div>

                  <div className="h-[1px] w-12 bg-accent" />

                  {/* Curator coordinates & notes */}
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-accent uppercase tracking-wider block">{t("gallery.coordinates")}</span>
                      <p className="text-xs text-text-secondary font-mono font-light flex items-center gap-1.5">
                        <Compass className="h-3.5 w-3.5 text-accent/60" /> 
                        {currentMeta ? currentMeta.location : (language === "en" ? "51.5074° N, 0.1278° W / LONDON" : "51.5074° N, 0.1278° W / LONDRES")}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-accent uppercase tracking-wider block">{t("gallery.notes")}</span>
                      <p className="text-xs text-text-secondary leading-relaxed font-sans font-light italic">
                        {currentMeta ? currentMeta.details : (language === "en" ? "Genuine captures showcasing our architectural approach and slow-motion sanctuary lounge atmosphere." : "Capturas genuinas que muestran nuestro enfoque arquitectónico y la atmósfera del salón santuario en cámara lenta.")}
                      </p>
                    </div>

                    {currentMeta && currentMeta.products && (
                      <div className="space-y-2">
                        <span className="text-[9px] font-mono text-accent uppercase tracking-wider block">{t("gallery.artifacts")}</span>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {currentMeta.products.map((prod, idx) => (
                            <span key={idx} className="px-2.5 py-1 bg-bg-carbon/20 border border-border-subtle text-[9px] font-mono uppercase tracking-wider text-text-secondary">
                              {prod}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Direct Actionable CTA Booking Card */}
                {currentMeta && (
                  <div className="border border-border-accent bg-gradient-to-br from-bg-carbon to-bg-void p-6 rounded-none mt-12 space-y-4">
                    <span className="text-[9px] font-mono text-accent uppercase tracking-[0.2em] block">
                      {t("gallery.cta_title")}
                    </span>
                    <h4 className="font-serif text-lg text-text-primary font-light leading-tight">
                      {language === "en" ? "Bespoke curation:" : "Curación a medida:"} {currentMeta.serviceName}
                    </h4>
                    <p className="text-[10px] text-text-muted leading-relaxed font-sans font-light">
                      {t("gallery.cta_desc")}
                    </p>
                    <button
                      onClick={() => handleBookService(currentMeta.serviceId)}
                      className="w-full py-3 bg-accent hover:bg-accent-hover text-text-inverse text-[10px] font-mono uppercase tracking-[0.25em] transition-all rounded-none cursor-pointer flex items-center justify-center gap-2"
                    >
                      {t("gallery.cta_btn")}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
