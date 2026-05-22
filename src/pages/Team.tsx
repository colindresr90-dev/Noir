import React, { useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { BarberProfile } from "../types";
import { Instagram, Award, Quote, Calendar } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import ShaderBackground from "../components/ShaderBackground";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

interface TeamProps {
  onSelectBarber: (barber: BarberProfile) => void;
}

export default function Team({ onSelectBarber }: TeamProps) {
  const { team, t } = useLanguage();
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

    // ScrollTrigger reveals for the team cards grid columns
    const columns = gsap.utils.toArray(".team-editorial-column");
    if (columns.length > 0) {
      gsap.fromTo(
        columns,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".team-grid-container",
            start: "top 85%",
          },
        }
      );
    }

    return () => {
      if (split) split.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="pt-32 md:pt-40 bg-bg-void min-h-screen text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden pb-24 relative">
      
      {/* WebGL liquid-gold/carbon noise background */}
      <div className="absolute inset-0 h-[60vh] overflow-hidden pointer-events-none z-0">
        <ShaderBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-void" />
      </div>

      {/* Soft atmospheric gradients */}
      <div className="absolute top-[15%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-ghost/15 filter blur-[150px] pointer-events-none mix-blend-screen z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent-ghost/10 filter blur-[180px] pointer-events-none mix-blend-screen z-0" />

      {/* 1. CINEMATIC EDITORIAL HERO */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <span 
            ref={subtitleRef}
            className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-accent uppercase block"
          >
            {t("team.subtitle")}
          </span>
          <h1 
            ref={titleRef}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary font-extralight tracking-tight italic leading-[1.1] pb-2"
          >
            {t("team.title")}
          </h1>
          <div className="h-[1px] w-24 bg-border-accent mx-auto my-6" />
          <p 
            ref={descRef}
            className="text-xs sm:text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed font-sans font-light"
          >
            {t("team.desc")}
          </p>
        </div>
      </section>

      {/* 2. THREE-COLUMN EDITORIAL LOOKBOOK GRID */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-stretch team-grid-container">
          {team.map((barber, index) => {
            return (
              <div
                key={barber.id}
                className="team-editorial-column group flex flex-col justify-between h-full p-6 sm:p-8 rounded-none bg-bg-carbon/25 border border-border-subtle hover:border-border-accent hover:bg-bg-carbon/40 transition-all duration-700 ease-out shadow-lg relative noise-overlay overflow-hidden"
              >
                {/* Glowing border outline effect */}
                <div className="absolute inset-0 border border-accent/0 group-hover:border-accent/15 rounded-none pointer-events-none transition-all duration-700 z-20" />
                <div className="absolute inset-[3px] border border-accent/0 group-hover:border-accent/5 rounded-none pointer-events-none transition-all duration-700 z-20" />

                <div>
                  {/* Portrait Frame with double inner accent and gold shimmer line */}
                  <div className="relative aspect-[3/4] rounded-none overflow-hidden border border-border-subtle group-hover:border-border-accent/40 transition-all duration-700 z-10 shadow-inner">
                    <div className="absolute inset-2 border border-accent/5 pointer-events-none rounded-none z-20" />
                    
                    <img
                      src={barber.imageUrl}
                      alt={barber.name}
                      className="w-full h-full object-cover filter saturate-[15%] brightness-[70%] contrast-110 group-hover:scale-105 group-hover:saturate-[75%] group-hover:brightness-[80%] transition-all duration-[1000ms] ease-out z-10"
                    />

                    {/* Dark gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-void/90 via-transparent to-transparent pointer-events-none z-10" />
                    
                    {/* Floating Corner Number */}
                    <div className="absolute top-4 right-4 h-7 w-7 rounded-none border border-border-subtle bg-bg-void/70 text-text-muted flex items-center justify-center font-mono text-[10px] z-20 group-hover:border-accent/40 group-hover:text-accent transition-colors duration-500">
                      0{index + 1}
                    </div>
                  </div>

                  {/* Header info */}
                  <div className="mt-6 border-b border-border-subtle/50 pb-4 mb-4">
                    <span className="text-[10px] font-mono tracking-[0.25em] text-accent uppercase block mb-1">
                      {barber.title}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-text-primary font-light leading-tight group-hover:text-accent transition-colors duration-500">
                      {barber.name}
                    </h3>
                    <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest block mt-2">
                      Tenure: {barber.experience}
                    </span>
                  </div>

                  {/* Quote block */}
                  <div className="relative pl-5 border-l border-border-accent/30 py-1 mb-6">
                    <Quote className="absolute top-0 left-0 -translate-x-1.5 -translate-y-1.5 h-3.5 w-3.5 text-accent/15 pointer-events-none" />
                    <p className="text-xs sm:text-sm text-text-secondary italic leading-relaxed font-sans font-light">
                      "{barber.bio}"
                    </p>
                  </div>

                  {/* Specialties */}
                  <div className="space-y-2 mb-8">
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-accent block">
                      {t("team.specialties")}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {barber.specialties.map((spec, i) => (
                        <span 
                          key={i} 
                          className="px-2.5 py-1 rounded-none border border-border-subtle bg-bg-void/40 text-[9px] sm:text-[10px] text-text-secondary font-sans font-light group-hover:border-border-default/40 transition-colors duration-500"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer (Booking & Instagram) */}
                <div className="pt-4 border-t border-border-subtle/50 mt-auto">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <a
                      href={`https://instagram.com/${barber.instagram}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-[10px] text-text-muted hover:text-accent transition-colors duration-300 font-sans"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span className="font-mono text-[9px]">{barber.instagram}</span>
                    </a>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectBarber(barber);
                    }}
                    className="w-full px-4 py-3 bg-accent hover:bg-accent-hover text-text-inverse text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] transition-all duration-300 rounded-none border border-accent/20 hover:shadow-accent hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    {t("team.book_barber")} {barber.name.split(" ")[0]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. ARTISANAL HERITAGE GUILD SECTION */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto mt-8 z-10 relative">
        <div className="p-8 sm:p-14 bg-bg-carbon/50 border border-border-subtle rounded-none text-center relative noise-overlay">
          <div className="flex justify-center mb-6">
            <div className="h-12 w-12 bg-accent-ghost border border-border-accent flex items-center justify-center rounded-none text-accent">
              <Award className="h-5 w-5 stroke-[1]" />
            </div>
          </div>
          <p className="font-serif text-lg sm:text-2xl text-text-primary font-light italic leading-relaxed mb-6 max-w-3xl mx-auto">
            {t("team.charter_quote")}
          </p>
          <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-text-muted block">
            {t("team.charter")}
          </span>
        </div>
      </section>

    </div>
  );
}
