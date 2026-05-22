import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clock, 
  Sparkles, 
  ArrowRight, 
  Star, 
  Compass as CompassIcon,
  Quote,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award
} from "lucide-react";
import { ServiceRitual, BarberProfile } from "../types";
import NoirFeatures from "../components/NoirFeatures";
import ShaderBackground from "../components/ShaderBackground";
import { useLanguage } from "../context/LanguageContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

interface HomeProps {
  setCurrentPage: (page: string) => void;
  onSelectService: (service: ServiceRitual) => void;
  triggerBookingFlow: (service: ServiceRitual | null, barber: BarberProfile | null) => void;
}

export default function Home({ setCurrentPage, onSelectService, triggerBookingFlow }: HomeProps) {
  const { services, team, testimonials, gallery, t } = useLanguage();

  const featuredServices = services.filter(s => s.popular).slice(0, 3);
  const featuredBarbers = team.slice(0, 3);
  const featuredGallery = gallery.slice(0, 6);

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heroTitleRef = useRef<HTMLHeadingElement | null>(null);
  const heroParagraphRef = useRef<HTMLParagraphElement | null>(null);
  const heroCtaRef = useRef<HTMLDivElement | null>(null);

  // GSAP animations for Hero & Scroll elements
  useEffect(() => {
    // 1. Title masking and entry animation
    let split: SplitType | null = null;
    if (heroTitleRef.current) {
      split = new SplitType(heroTitleRef.current, { types: "lines,words" });
      
      // Wrap lines in mask containers
      split.lines?.forEach((line) => {
        const wrapper = document.createElement("div");
        wrapper.className = "split-line";
        line.parentNode?.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      gsap.fromTo(
        split.words,
        { yPercent: 100, rotateX: -15, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.035,
          duration: 1.4,
          ease: "power4.out",
          delay: 0.35,
        }
      );
    }

    // 2. Paragraph and CTA button entrance
    gsap.fromTo(
      [heroParagraphRef.current, heroCtaRef.current],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.85,
      }
    );

    // 3. ScrollTrigger parallax on editorial images
    const parallaxImages = gsap.utils.toArray(".parallax-img-container");
    parallaxImages.forEach((container: any) => {
      const img = container.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    // 4. Stagger reveal on Ritual Cards
    const cards = gsap.utils.toArray(".ritual-card");
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#rituals-section",
            start: "top 78%",
          },
        }
      );
    }

    return () => {
      if (split) split.revert();
    };
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative bg-bg-void text-text-primary overflow-hidden antialiased">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative h-screen min-h-[720px] w-full overflow-hidden flex items-center justify-center">
        
        {/* WebGL liquid-gold/carbon noise background */}
        <ShaderBackground />

        {/* Cinematic video background layered below masks */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-[1.04] filter brightness-[55%] contrast-[115%] saturate-[85%]"
            src="/Hero.mp4"
            poster="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1800"
          />
          {/* Subtle slow dark wash layers */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-void via-transparent to-bg-void/70" />
          <div className="vignette-overlay" />
        </div>

        {/* Hero Narrative content (Slow Editorial Reveals) */}
        <div className="relative z-10 text-center max-w-5xl px-6 flex flex-col items-center">
          
          {/* Micro tag with ambient pulse beacon */}
          <div className="flex items-center gap-3 text-[10px] sm:text-xs font-mono text-accent uppercase mb-8 tracking-[0.3em]">
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-none bg-accent/70 opacity-75"></span>
              <span className="relative inline-flex rounded-none h-2.5 w-2.5 bg-accent"></span>
            </div>
            <span>{t("home.hero_tagline")}</span>
          </div>

          {/* Staggered Luxury Headline */}
          <h1 
            ref={heroTitleRef}
            className="hero-headline text-5xl sm:text-7xl md:text-8xl lg:text-[110px] leading-[0.9] tracking-tight italic select-none"
          >
            {t("home.hero_title_1")} <br />
            <span className="text-accent font-light font-serif pl-4">{t("home.hero_title_2")}</span>
          </h1>

          {/* Slow Editorial Paragraph */}
          <p
            ref={heroParagraphRef}
            className="mt-8 text-sm sm:text-base md:text-lg text-text-secondary/80 tracking-wide max-w-2xl font-light leading-[1.75]"
          >
            {t("home.hero_desc")}
          </p>

          {/* CTA Group with expensive hover transformations */}
          <div
            ref={heroCtaRef}
            className="mt-12 flex flex-col sm:flex-row gap-5 items-center justify-center w-full sm:w-auto"
          >
            <button
              onClick={() => triggerBookingFlow(null, null)}
              className="w-full sm:w-auto px-10 py-4.5 bg-accent hover:bg-accent-hover text-text-inverse font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 hover:shadow-accent border border-accent/20 cursor-pointer"
            >
              {t("home.hero_book")}
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("rituals-section");
                if (element) {
                  const lenis = (window as any).lenis;
                  if (lenis) {
                    lenis.scrollTo(element, { offset: -50, duration: 1.5 });
                  } else {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
              className="w-full sm:w-auto px-10 py-4.5 bg-bg-void/40 backdrop-blur-md hover:bg-bg-smoke text-text-primary font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 border border-border-default hover:border-accent/40 cursor-pointer"
            >
              {t("home.hero_explore")}
            </button>
          </div>
        </div>

        {/* Ambient coordinate descriptors floating in screen corners */}
        <div className="absolute bottom-10 left-10 right-10 z-20 hidden md:flex justify-between items-end text-[10px] uppercase font-mono tracking-[0.25em] text-text-muted">
          <div className="flex items-center gap-3">
            <CompassIcon className="h-4 w-4 text-accent animate-spin" style={{ animationDuration: '24s' }} />
            <span>{t("home.scroll_explore")}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-none bg-accent animate-pulse" />
            <span>{t("home.scroll_tagline")}</span>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE PHILOSOPHY SECTION */}
      <NoirFeatures triggerBookingFlow={triggerBookingFlow} />

      {/* 3. SIGNATURE RITUALS PREVIEW */}
      <section id="rituals-section" className="py-32 px-6 sm:px-10 bg-bg-void border-t border-border-subtle relative">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full bg-accent-ghost filter blur-[150px] pointer-events-none opacity-40 mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
            <div className="max-w-2xl">
              <span className="label-tracked block mb-3">
                {t("home.services_subtitle")}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary font-extralight tracking-tight leading-none italic">
                {t("home.services_title")}
              </h2>
              <div className="h-[1.5px] w-14 bg-accent mt-6" />
            </div>
            
            <button
              onClick={() => setCurrentPage("services")}
              className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-accent hover:text-accent-hover transition-colors relative group py-1 border-b border-transparent hover:border-accent cursor-pointer"
            >
              <span>{t("home.services_all")}</span> 
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>
          </div>

          {/* Asymmetric Ritual Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-start">
            
            {/* RITUAL CARD 1 - Left Column */}
            {featuredServices[0] && (
              <div
                className="ritual-card group relative bg-bg-carbon border border-border-subtle p-8 sm:p-10 flex flex-col justify-between h-[490px] hover:border-border-accent transition-all duration-500 shadow-lg hover:shadow-2xl"
              >
                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-6 pb-4 border-b border-border-subtle">
                    <span className="text-xs font-mono text-accent">CODE: {featuredServices[0].id.toUpperCase()}</span>
                    <div className="font-mono text-lg text-text-primary font-light">
                      <span className="text-[11px] opacity-40 mr-0.5">$</span>
                      {featuredServices[0].price}
                    </div>
                  </div>

                  <h3 className="font-serif text-2.5xl text-text-primary font-light leading-tight mb-4 group-hover:text-accent transition-colors duration-300 italic">
                    {featuredServices[0].name}
                  </h3>

                  <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-accent" /> {featuredServices[0].duration} min
                    </span>
                    <span>·</span>
                    <span>{featuredServices[0].category}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-text-secondary/70 leading-relaxed font-light italic mb-8">
                    &ldquo;{featuredServices[0].description}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(featuredServices[0])}
                  className="w-full py-3.5 px-4 bg-bg-graphite hover:bg-accent border border-border-subtle hover:border-accent text-xs text-text-primary hover:text-text-inverse font-mono uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {t("services.book_curation")}
                </button>
              </div>
            )}

            {/* RITUAL CARD 2 - Middle Column (Featured/Focal Point) */}
            {featuredServices[1] && (
              <div
                className="ritual-card group relative bg-bg-carbon border border-border-accent p-8 sm:p-10 flex flex-col justify-between h-[520px] lg:-translate-y-6 transition-all duration-500 shadow-accent/10 shadow-2xl hover:border-accent bg-gradient-to-b from-bg-carbon to-bg-void hover:from-bg-smoke hover:to-bg-carbon"
              >
                <div className="absolute top-0 left-12 right-12 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent animate-pulse" />
                <div className="absolute top-4 right-8 bg-accent text-[9px] font-mono uppercase tracking-widest text-text-inverse px-3 py-1 font-semibold">
                  MOST REQUESTED
                </div>

                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-6 pb-4 border-b border-border-subtle">
                    <span className="text-xs font-mono text-accent flex items-center gap-1.5 tracking-wider font-semibold">
                      <Sparkles className="h-3.5 w-3.5 text-accent-light animate-spin" style={{ animationDuration: '10s' }} /> SPECIALTY
                    </span>
                    <div className="font-mono text-xl text-text-primary font-light">
                      <span className="text-[11px] opacity-40 mr-0.5">$</span>
                      {featuredServices[1].price}
                    </div>
                  </div>

                  <h3 className="font-serif text-3.5xl text-text-primary font-extralight leading-tight mb-4 group-hover:text-accent transition-colors duration-300 italic">
                    {featuredServices[1].name}
                  </h3>

                  <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-accent" /> {featuredServices[1].duration} min
                    </span>
                    <span>·</span>
                    <span>{featuredServices[1].category}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-text-primary/80 leading-relaxed font-light italic mb-8">
                    &ldquo;{featuredServices[1].description}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(featuredServices[1])}
                  className="w-full py-4 px-4 bg-accent hover:bg-accent-hover text-text-inverse font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:scale-[1.01] cursor-pointer"
                >
                  {t("services.book_curation")}
                </button>
              </div>
            )}

            {/* RITUAL CARD 3 - Right Column */}
            {featuredServices[2] && (
              <div
                className="ritual-card group relative bg-bg-carbon border border-border-subtle p-8 sm:p-10 flex flex-col justify-between h-[490px] lg:translate-y-6 hover:border-border-accent transition-all duration-500 shadow-lg hover:shadow-2xl"
              >
                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-6 pb-4 border-b border-border-subtle">
                    <span className="text-xs font-mono text-accent">CODE: {featuredServices[2].id.toUpperCase()}</span>
                    <div className="font-mono text-lg text-text-primary font-light">
                      <span className="text-[11px] opacity-40 mr-0.5">$</span>
                      {featuredServices[2].price}
                    </div>
                  </div>

                  <h3 className="font-serif text-2.5xl text-text-primary font-light leading-tight mb-4 group-hover:text-accent transition-colors duration-300 italic">
                    {featuredServices[2].name}
                  </h3>

                  <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-accent" /> {featuredServices[2].duration} min
                    </span>
                    <span>·</span>
                    <span>{featuredServices[2].category}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-text-secondary/70 leading-relaxed font-light italic mb-8">
                    &ldquo;{featuredServices[2].description}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(featuredServices[2])}
                  className="w-full py-3.5 px-4 bg-bg-graphite hover:bg-accent border border-border-subtle hover:border-accent text-xs text-text-primary hover:text-text-inverse font-mono uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {t("services.book_curation")}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. BARBER TEAM SECTION — FASHION EDITORIAL PORTRAIT GALLERY */}
      <section className="py-32 px-6 sm:px-10 bg-bg-void relative border-t border-border-subtle">
        <div className="absolute top-[20%] left-[10%] w-[380px] h-[380px] bg-accent-ghost rounded-full filter blur-[120px] pointer-events-none opacity-30 mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
            <div className="max-w-xl">
              <span className="label-tracked block mb-3">
                {t("home.barbers_subtitle")}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary font-extralight tracking-tight leading-none italic">
                {t("home.barbers_title")}
              </h2>
              <div className="h-[1.5px] w-12 bg-accent mt-6" />
            </div>
            
            <button
              onClick={() => setCurrentPage("team")}
              className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-accent hover:text-accent-hover transition-colors relative group py-1 border-b border-transparent hover:border-accent cursor-pointer"
            >
              <span>{t("home.barbers_all")}</span> 
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Three-column fashion profile gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {featuredBarbers.map((barber, index) => (
              <motion.div
                key={barber.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between p-6 bg-bg-carbon border border-border-subtle hover:border-border-accent transition-all duration-500 shadow-md"
              >
                <div className="space-y-6">
                  {/* Image container with grayscale-to-warm organic color transition on hover */}
                  <div className="aspect-[4/5] overflow-hidden relative bg-bg-void shadow-lg parallax-img-container">
                    <img
                      src={barber.imageUrl}
                      alt={barber.name}
                      className="w-full h-full object-cover filter grayscale sepia-[15%] brightness-[80%] contrast-[105%] group-hover:grayscale-0 group-hover:sepia-0 group-hover:scale-[1.04] transition-all duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-void/90 via-transparent to-transparent opacity-60" />
                    
                    {/* Floating experience tag */}
                    <div className="absolute bottom-4 left-4 px-3 py-1.5 backdrop-blur-md bg-bg-void/60 border border-border-subtle rounded-none">
                      <span className="text-[9px] font-mono tracking-widest text-accent uppercase">{barber.experience}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-accent uppercase block">
                      {barber.title}
                    </span>
                    <h3 className="font-serif text-2xl text-text-primary font-light italic">
                      {barber.name}
                    </h3>
                    <p className="text-xs text-text-secondary/70 leading-relaxed font-sans font-light">
                      {barber.bio}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-8 border-t border-border-subtle flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <button
                    onClick={() => triggerBookingFlow(null, barber)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-accent hover:bg-accent-hover text-text-inverse text-[9px] font-mono uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer"
                  >
                    {t("team.book_barber")} {barber.name.split(" ")[0]}
                  </button>
                  <span className="text-[10px] font-mono text-text-muted hover:text-accent transition-colors duration-300 uppercase tracking-wider">{barber.instagram}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. IMMERSIVE CAMPAIGN PANEL — "THE SILENT DIALOGUE" */}
      <section className="relative min-h-[80vh] flex items-center bg-[#070707] border-t border-border-subtle overflow-hidden py-36">
        {/* Full-width parallax image background */}
        <div className="absolute inset-0 z-0 parallax-img-container">
          <img
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=90&w=2000"
            alt="Cinematic atmosphere"
            className="w-full h-[120%] object-cover filter brightness-[18%] contrast-[105%] saturate-[45%] pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-void via-transparent to-bg-void" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-void/90 via-transparent to-bg-void/90" />
          <div className="absolute top-[40%] right-[-10%] w-[550px] h-[550px] rounded-full bg-accent-ghost filter blur-[150px] pointer-events-none opacity-40 mix-blend-screen" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left side: Editorial quote & large typography */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <span className="label-tracked block">
                {t("home.quiet_subtitle")}
              </span>
              <h2 className="font-serif text-4.5xl sm:text-6xl lg:text-[76px] text-text-primary font-extralight tracking-tight leading-[1.05] italic">
                {t("home.quiet_title")}
              </h2>
              
              <div className="h-[1px] w-24 bg-accent" />
              
              <p className="text-sm sm:text-base text-text-secondary/75 leading-relaxed font-light max-w-xl">
                {t("home.quiet_desc")}
              </p>

              <div className="pt-4">
                <button
                  onClick={() => setCurrentPage("gallery")}
                  className="px-8 py-4 bg-transparent hover:bg-bg-smoke border border-border-strong hover:border-accent text-text-primary text-xs font-mono uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer"
                >
                  {t("home.quiet_btn")}
                </button>
              </div>
            </div>

            {/* Right side: Asymmetrical elegant details list */}
            <div className="lg:col-span-5 space-y-10 lg:pl-12 text-left">
              <div className="p-8 sm:p-10 backdrop-blur-md bg-bg-carbon/50 border border-border-subtle rounded-none relative shadow-2xl">
                <div className="absolute -top-3 -left-3 h-6 w-6 border-t border-l border-border-accent rounded-tl-none pointer-events-none" />
                
                <h3 className="font-serif text-lg text-text-primary italic mb-6">{t("home.quiet_details_title")}</h3>
                
                <ul className="space-y-6">
                  <li className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-accent pt-0.5">I</span>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary mb-1">{t("home.quiet_item_1_title")}</h4>
                      <p className="text-xs text-text-secondary/60 font-sans font-light">{t("home.quiet_item_1_desc")}</p>
                    </div>
                  </li>
                  
                  <li className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-accent pt-0.5">II</span>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary mb-1">{t("home.quiet_item_2_title")}</h4>
                      <p className="text-xs text-text-secondary/60 font-sans font-light">{t("home.quiet_item_2_desc")}</p>
                    </div>
                  </li>

                  <li className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-accent pt-0.5">III</span>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-text-primary mb-1">{t("home.quiet_item_3_title")}</h4>
                      <p className="text-xs text-text-secondary/60 font-sans font-light">{t("home.quiet_item_3_desc")}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLIENT CORRESPONDENCE (Premium Testimonial Carousel) */}
      <section className="py-32 px-6 sm:px-10 bg-bg-void border-t border-border-subtle relative">
        <div className="absolute top-[30%] left-[20%] w-[350px] h-[350px] rounded-full bg-accent-ghost filter blur-[100px] pointer-events-none opacity-30" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          <span className="label-tracked block mb-8">
            {t("home.testimonials_subtitle")}
          </span>

          <Quote className="h-10 w-10 text-accent/30 mx-auto mb-8 stroke-[1]" />

          {/* Carousel Slider Panel */}
          <div className="min-h-[220px] flex items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <p className="font-serif text-2xl sm:text-3xl md:text-3.5xl lg:text-4xl text-text-primary font-extralight italic leading-[1.5] tracking-tight">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>

                <div className="flex justify-center items-center gap-1.5">
                  {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent stroke-none" />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-[1px] bg-accent/40" />
                  <span className="text-xs uppercase tracking-[0.2em] font-mono text-text-secondary">
                    {testimonials[activeTestimonial].author} · <span className="text-text-muted font-light">{testimonials[activeTestimonial].role}</span>
                  </span>
                  <div className="w-5 h-[1px] bg-accent/40" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation Buttons */}
          <div className="flex justify-center gap-6 mt-12 items-center">
            <button
              onClick={prevTestimonial}
              className="h-11 w-11 rounded-none bg-bg-carbon border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent flex items-center justify-center transition-all duration-300 cursor-pointer"
              aria-label="Previous Correspondence"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">
              0{activeTestimonial + 1} / 0{testimonials.length}
            </span>
            <button
              onClick={nextTestimonial}
              className="h-11 w-11 rounded-none bg-bg-carbon border border-border-subtle text-text-secondary hover:text-text-primary hover:border-accent flex items-center justify-center transition-all duration-300 cursor-pointer"
              aria-label="Next Correspondence"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}

