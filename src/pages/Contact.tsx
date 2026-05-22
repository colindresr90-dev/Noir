import React, { useState, useEffect, useRef } from "react";
import { Compass, Mail, Phone, MapPin, Clock, Navigation, Send, CheckCircle2 } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import ShaderBackground from "../components/ShaderBackground";
import { useLanguage } from "../context/LanguageContext";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Private Event Inquiry",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLSpanElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);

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
      [subtitleRef.current, descRef.current],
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

    // 2. ScrollTriggers for elements
    const formCard = document.querySelector(".contact-form-card");
    if (formCard) {
      gsap.fromTo(
        formCard,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-grid-section",
            start: "top 80%",
          },
        }
      );
    }

    const infoCards = gsap.utils.toArray(".contact-info-card");
    if (infoCards.length > 0) {
      gsap.fromTo(
        infoCards,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.18,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-grid-section",
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      if (split) split.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-32 md:pt-40 bg-bg-void min-h-screen text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden pb-24 relative">
      
      {/* WebGL liquid-gold/carbon noise background */}
      <div className="absolute inset-0 h-[60vh] overflow-hidden pointer-events-none z-0">
        <ShaderBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-void" />
      </div>

      {/* Background ambient lighting */}
      <div className="absolute top-[15%] right-[-10%] w-[500px] h-[500px] rounded-full bg-accent-ghost/15 filter blur-[150px] pointer-events-none mix-blend-screen z-0" />
      <div className="absolute bottom-[15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-accent-ghost/10 filter blur-[180px] pointer-events-none mix-blend-screen z-0" />

      {/* 1. TITLE HEADER */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-16 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <span 
            ref={subtitleRef}
            className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-accent uppercase block"
          >
            {t("contact.subtitle")}
          </span>
          <h1 
            ref={titleRef}
            className="font-serif text-4xl sm:text-5.5xl md:text-6xl text-text-primary font-extralight tracking-tight italic leading-tight pb-2"
          >
            {t("contact.title")}
          </h1>
          <div className="h-[1px] w-24 bg-border-accent mx-auto my-6" />
          <p 
            ref={descRef}
            className="text-xs sm:text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed font-sans font-light"
          >
            {t("contact.desc")}
          </p>
        </div>
      </section>

      {/* 2. MAIN GRID LAYOUT */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-32 relative z-10 contact-grid-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Contact Form (Left) */}
          <div className="lg:col-span-7 bg-bg-carbon border border-border-default p-8 sm:p-12 rounded-none relative overflow-hidden shadow-lg noise-overlay contact-form-card">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-accent uppercase block mb-3">
              {t("contact.console_tag")}
            </span>
            <h2 className="font-serif text-2.5xl sm:text-3.5xl text-text-primary font-light mb-6 italic">
              {t("contact.establish")}
            </h2>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                    <label htmlFor="cnt-name" className="text-[9px] font-mono text-text-muted uppercase tracking-widest block mb-1">{t("contact.full_name")}</label>
                    <input
                      id="cnt-name"
                      type="text"
                      placeholder={t("contact.placeholder_name")}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/30 focus:outline-none font-sans font-light"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                    <label htmlFor="cnt-email" className="text-[9px] font-mono text-text-muted uppercase tracking-widest block mb-1">{t("contact.prof_email")}</label>
                    <input
                      id="cnt-email"
                      type="email"
                      placeholder={t("contact.placeholder_email")}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/30 focus:outline-none font-sans font-light"
                      required
                    />
                  </div>
                </div>

                {/* Subject selection */}
                <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                  <label htmlFor="cnt-subject" className="text-[9px] font-mono text-text-muted uppercase tracking-widest block mb-2">{t("contact.inquiry_category")}</label>
                  <select
                    id="cnt-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-transparent py-2.5 text-xs sm:text-sm text-text-primary focus:outline-none font-sans font-light border-none outline-none appearance-none"
                  >
                    <option className="bg-bg-carbon text-text-primary" value="Private Event Inquiry">{t("contact.opt_events")}</option>
                    <option className="bg-bg-carbon text-text-primary" value="Elite Membership Application">{t("contact.opt_membership")}</option>
                    <option className="bg-bg-carbon text-text-primary" value="Press or Editorial Inquiry">{t("contact.opt_press")}</option>
                    <option className="bg-bg-carbon text-text-primary" value="Feedback & Concierge Help">{t("contact.opt_general")}</option>
                  </select>
                </div>

                {/* Message */}
                <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                  <label htmlFor="cnt-message" className="text-[9px] font-mono text-text-muted uppercase tracking-widest block mb-1">{t("contact.narrative")}</label>
                  <textarea
                    id="cnt-message"
                    rows={4}
                    placeholder={t("contact.placeholder_msg")}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent py-2.5 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/30 focus:outline-none font-sans font-light resize-none"
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-accent hover:bg-accent-hover text-text-inverse font-mono text-xs uppercase tracking-[0.25em] rounded-none transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  {t("contact.submit")}
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-6 flex flex-col items-center max-w-md mx-auto">
                <div className="h-14 w-14 rounded-none bg-accent-ghost border border-accent flex items-center justify-center text-accent shadow-md animate-pulse">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent">{t("contact.success_tag")}</span>
                  <h3 className="font-serif text-2xl text-text-primary font-light">{t("contact.success_title")}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed font-sans font-light">
                    {language === "en" ? (
                      <>Your request has been filed under tag <span className="font-mono text-text-primary">#{Math.floor(100000 + Math.random() * 900000)}</span>. Respectful correspondence will follow to <span className="font-mono text-text-primary">{formData.email}</span> within 24 hours.</>
                    ) : (
                      <>Su solicitud ha sido registrada bajo la etiqueta <span className="font-mono text-text-primary">#{Math.floor(100000 + Math.random() * 900000)}</span>. La correspondencia respetuosa se enviará a <span className="font-mono text-text-primary">{formData.email}</span> en un plazo de 24 horas.</>
                    )}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "Private Event Inquiry", message: "" });
                  }}
                  className="px-6 py-3 bg-bg-graphite hover:bg-bg-smoke border border-border-default text-text-primary font-mono text-[10px] uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer"
                >
                  {t("contact.reset")}
                </button>
              </div>
            )}
          </div>

          {/* Column 2: Hours, Address & Map (Right) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full">
            
            {/* Hour Coordinates Card */}
            <div className="bg-bg-carbon/50 border border-border-subtle p-8 rounded-none space-y-6 contact-info-card">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-accent block pb-2 border-b border-border-subtle">
                {t("contact.details_title")}
              </span>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <MapPin className="h-5.5 w-5.5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-text-muted block uppercase tracking-widest">{t("contact.visit_title")}</span>
                    <p className="text-sm text-text-primary font-medium">{language === "en" ? "Mayfair, London" : "Mayfair, Londres"}</p>
                    <p className="text-xs text-text-secondary uppercase tracking-widest">{t("contact.visit_desc")}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="h-5.5 w-5.5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-text-muted block uppercase tracking-widest">{t("contact.hours_title")}</span>
                    <p className="text-sm text-text-primary font-sans">{language === "en" ? "Tuesday — Saturday" : "Martes — Sábado"}</p>
                    <p className="text-xs text-accent uppercase tracking-widest font-mono mt-0.5 font-medium">{t("nav.hours")}</p>
                    <p className="text-[10px] text-text-muted leading-relaxed font-sans font-light mt-1">{t("contact.hours_sunday")}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="h-5.5 w-5.5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-text-muted block uppercase tracking-widest">{t("contact.phone_title")}</span>
                    <p className="text-sm text-text-primary font-mono">+44 (0) 20 7493 8812</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transit and Parking Guidelines */}
            <div className="bg-bg-carbon/40 border border-border-subtle p-8 rounded-none space-y-3 contact-info-card">
              <div className="flex items-center gap-2 text-text-primary">
                <Navigation className="h-4 w-4 text-accent" />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">{t("contact.valet_title")}</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed font-sans font-light">
                {language === "en" ? (
                  <>
                    <strong>By Tube:</strong> A brief 6 minute stroll from either Green Park (Jubilee, Piccadilly &amp; Victoria) or Bond Street station (Elizabeth Line &amp; Central).<br />
                    <strong>Valet Parking:</strong> Secure underground parking structures available at NCP Carrington Street or coordinates directly through Berkeley Square valet.
                  </>
                ) : (
                  <>
                    <strong>En Metro:</strong> Un breve paseo de 6 minutos desde la estación Green Park (Jubilee, Piccadilly y Victoria) o Bond Street (Elizabeth Line y Central).<br />
                    <strong>Estacionamiento con Valet:</strong> Estructuras de estacionamiento subterráneo seguras disponibles en NCP Carrington Street o coordinadas directamente a través del valet de Berkeley Square.
                  </>
                )}
              </p>
            </div>

            {/* Blueprint Map Representation */}
            <div className="rounded-none border border-border-subtle overflow-hidden relative h-[250px] bg-bg-carbon shadow-lg group contact-info-card">
              <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
              
              {/* Retro stylized outline representation of Mayfair street grid */}
              <svg className="absolute inset-0 w-full h-full scale-102" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Coordinates grids */}
                <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />
                <line x1="0" y1="130" x2="400" y2="130" stroke="rgba(201,168,76,0.14)" strokeWidth="1" />
                <line x1="0" y1="180" x2="400" y2="180" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />
                
                <line x1="100" y1="0" x2="100" y2="250" stroke="rgba(201,168,76,0.10)" strokeWidth="1" />
                <line x1="280" y1="0" x2="280" y2="250" stroke="rgba(201,168,76,0.14)" strokeWidth="1" />
                <line x1="330" y1="0" x2="330" y2="250" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />

                {/* Major streets */}
                <text x="110" y="38" fill="rgba(245,240,232,0.12)" fontSize="8" fontFamily="monospace" letterSpacing="2">BOND STREET</text>
                <text x="14" y="120" fill="rgba(245,240,232,0.12)" fontSize="8" fontFamily="monospace" letterSpacing="1.5">BRUTON PLACE</text>
                <text x="290" y="210" fill="rgba(245,240,232,0.12)" fontSize="8" fontFamily="monospace" letterSpacing="1.5">BERKELEY SQ</text>

                {/* Street blocks */}
                <rect x="0" y="0" width="90" height="110" fill="rgba(201,168,76,0.01)" stroke="rgba(201,168,76,0.03)" strokeWidth="2" />
                <rect x="110" y="0" width="160" height="110" fill="rgba(201,168,76,0.02)" stroke="rgba(201,168,76,0.05)" />
                <rect x="290" y="0" width="110" height="110" fill="rgba(201,168,76,0.01)" stroke="rgba(201,168,76,0.03)" />
                
                <rect x="0" y="140" width="95" height="110" fill="rgba(201,168,76,0.01)" stroke="rgba(201,168,76,0.03)" />
                <circle cx="200" cy="190" r="15" fill="none" stroke="rgba(201,168,76,0.10)" />
                <path d="M 185 190 L 215 190" stroke="rgba(201,168,76,0.06)" />

                {/* Location ping animation */}
                <circle cx="178" cy="120" r="8" fill="rgba(201,168,76,0.18)" className="animate-ping" style={{ animationDuration: '3s' }} />
                <circle cx="178" cy="120" r="4" fill="var(--accent)" />
              </svg>

              {/* Pin metadata tag on map */}
              <div className="absolute top-[85px] left-[195px] px-3 py-1.5 bg-bg-void border border-border-accent rounded-none shadow-xl flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-accent animate-spin" style={{ animationDuration: '10s' }} />
                <span className="text-[10px] font-mono tracking-widest text-text-primary uppercase">NOIR &amp; CO.</span>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
