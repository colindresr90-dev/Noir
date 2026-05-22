import React, { useEffect, useRef } from "react";
import { Coffee, Flame, Shield, Users, Sparkles, Award } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import ShaderBackground from "../components/ShaderBackground";
import { useLanguage } from "../context/LanguageContext";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  setCurrentPage?: (page: string) => void;
}

export default function About({ setCurrentPage }: AboutProps) {
  const { t } = useLanguage();
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLSpanElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    // 1. Split text animations for title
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

    // 2. Parallax scroll effect for Mayfair Flagship portrait image
    const parallaxImg = document.querySelector(".about-parallax-img");
    if (parallaxImg) {
      gsap.fromTo(
        parallaxImg,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-parallax-container",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }

    // 3. Stagger reveal for narrative blocks
    const narrativeBlocks = gsap.utils.toArray(".narrative-block");
    if (narrativeBlocks.length > 0) {
      gsap.fromTo(
        narrativeBlocks,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".narrative-container",
            start: "top 78%",
          },
        }
      );
    }

    // 4. Stagger reveal for values cards
    const valueCards = gsap.utils.toArray(".about-value-card");
    if (valueCards.length > 0) {
      gsap.fromTo(
        valueCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-value-grid",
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

  return (
    <div className="pt-32 md:pt-40 bg-bg-void min-h-screen text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden pb-24 relative">
      
      {/* WebGL liquid-gold/carbon noise background */}
      <div className="absolute inset-0 h-[60vh] overflow-hidden pointer-events-none z-0">
        <ShaderBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-void" />
      </div>

      {/* Decorative ambient shadows */}
      <div className="absolute top-[10%] left-[-15%] w-[600px] h-[600px] rounded-full bg-accent-ghost/15 filter blur-[180px] pointer-events-none mix-blend-screen z-0" />
      <div className="absolute bottom-[20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-accent-ghost/10 filter blur-[150px] pointer-events-none mix-blend-screen z-0" />

      {/* 1. EDITORIAL ORIGIN TITLE */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-baseline">
          <div className="lg:col-span-6 space-y-4">
            <span 
              ref={subtitleRef}
              className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-accent uppercase block"
            >
              {t("about.subtitle")}
            </span>
            <h1 
              ref={titleRef}
              className="font-serif text-4xl sm:text-5.5xl md:text-6.5xl text-text-primary font-extralight tracking-tight italic leading-tight pb-2"
            >
              {t("about.title").split(", ").map((part, index, arr) => (
                <React.Fragment key={index}>
                  {part}{index < arr.length - 1 ? <>, <br /></> : ""}
                </React.Fragment>
              ))}
            </h1>
          </div>
          <div className="lg:col-span-6">
            <p 
              ref={descRef}
              className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light"
            >
              {t("about.desc")}
            </p>
          </div>
        </div>
        <div className="h-[1px] w-full bg-border-subtle mt-16" />
      </section>

      {/* 2. ORIGIN STORY WITH PORTRAIT BLOCK */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Visual Portrait */}
          <div className="lg:col-span-6 relative h-[450px] sm:h-[600px] rounded-none overflow-hidden shadow-md border border-border-subtle group about-parallax-container">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800"
              alt="Artisanal Heritage Studio"
              className="w-full h-full object-cover filter grayscale contrast-115 brightness-[70%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1200ms] about-parallax-img scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-void/90 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-bg-carbon/60 backdrop-blur-md rounded-none border border-border-subtle z-10">
              <span className="text-[10px] uppercase font-mono tracking-widest text-accent block mb-1">
                {t("about.flagship_title")}
              </span>
              <p className="font-serif text-xs sm:text-sm text-text-primary/75 font-light italic">
                {t("about.flagship_quote")}
              </p>
            </div>
          </div>

          {/* Narrative Text Column */}
          <div className="lg:col-span-6 space-y-10 narrative-container">
            <div className="space-y-3 narrative-block">
              <span className="text-[10px] font-mono tracking-[0.2em] text-accent uppercase block">
                {t("about.n1_num")}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-light leading-tight italic">
                {t("about.n1_title")}
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light">
                {t("about.n1_desc")}
              </p>
            </div>

            <div className="space-y-3 narrative-block">
              <span className="text-[10px] font-mono tracking-[0.2em] text-accent uppercase block">
                {t("about.n2_num")}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-light leading-tight italic">
                {t("about.n2_title")}
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light">
                {t("about.n2_desc")}
              </p>
            </div>

            <div className="space-y-3 narrative-block">
              <span className="text-[10px] font-mono tracking-[0.2em] text-accent uppercase block">
                {t("about.n3_num")}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-light leading-tight italic">
                {t("about.n3_title")}
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light">
                {t("about.n3_desc")}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. BRAND VALUES HIGHLIGHTS */}
      <section className="bg-bg-carbon border-t border-border-subtle py-24 mt-20 relative z-10 noise-overlay">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block">
              {t("about.code_subtitle")}
            </span>
            <h2 className="font-serif text-3xl text-text-primary font-light italic">
              {t("about.code_title")}
            </h2>
            <div className="h-[1px] w-12 bg-border-accent mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 about-value-grid">
            
            <div className="bg-bg-void/40 border border-border-subtle p-8 rounded-none space-y-4 hover:border-border-accent transition-colors duration-300 about-value-card">
              <span className="text-[10px] font-mono text-accent block">{t("about.v1_num")}</span>
              <h3 className="font-serif text-xl text-text-primary font-light">{t("about.v1_title")}</h3>
              <p className="text-xs text-text-secondary leading-relaxed font-sans font-light">
                {t("about.v1_desc")}
              </p>
            </div>

            <div className="bg-bg-void/40 border border-border-subtle p-8 rounded-none space-y-4 hover:border-border-accent transition-colors duration-300 about-value-card">
              <span className="text-[10px] font-mono text-accent block">{t("about.v2_num")}</span>
              <h3 className="font-serif text-xl text-text-primary font-light">{t("about.v2_title")}</h3>
              <p className="text-xs text-text-secondary leading-relaxed font-sans font-light">
                {t("about.v2_desc")}
              </p>
            </div>

            <div className="bg-bg-void/40 border border-border-subtle p-8 rounded-none space-y-4 hover:border-border-accent transition-colors duration-300 about-value-card">
              <span className="text-[10px] font-mono text-accent block">{t("about.v3_num")}</span>
              <h3 className="font-serif text-xl text-text-primary font-light">{t("about.v3_title")}</h3>
              <p className="text-xs text-text-secondary leading-relaxed font-sans font-light">
                {t("about.v3_desc")}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="py-28 text-center px-6 max-w-3xl mx-auto z-10 relative space-y-6">
        <div className="flex justify-center mb-2">
          <div className="h-12 w-12 bg-accent-ghost border border-border-accent flex items-center justify-center rounded-none text-accent">
            <Flame className="h-5.5 w-5.5 stroke-[1]" />
          </div>
        </div>
        <h2 className="font-serif text-3xl sm:text-4.5xl text-text-primary font-light leading-tight italic">
          {t("about.recalibrate_title")}
        </h2>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light max-w-xl mx-auto">
          {t("about.recalibrate_desc")}
        </p>
        <button
          onClick={() => {
            if (setCurrentPage) {
              setCurrentPage("booking");
            }
          }}
          className="px-10 py-4 bg-accent hover:bg-accent-hover text-text-inverse text-xs font-mono uppercase tracking-[0.25em] rounded-none transition-all duration-300 shadow-md cursor-pointer"
        >
          {t("about.recalibrate_btn")}
        </button>
      </section>

    </div>
  );
}
