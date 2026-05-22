import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Clock, 
  Tag, 
  Sparkles, 
  ChevronRight, 
  Award, 
  Compass, 
  ArrowRight, 
  Star, 
  Flame, 
  ShieldCheck, 
  Compass as CompassIcon,
  Quote,
  ChevronLeft
} from "lucide-react";
import { servicesData, teamData, testimonialsData, galleryData } from "../data/barbershopData";
import { ServiceRitual, BarberProfile } from "../types";
import NoirFeatures from "../components/NoirFeatures";

interface HomeProps {
  setCurrentPage: (page: string) => void;
  onSelectService: (service: ServiceRitual) => void;
  triggerBookingFlow: (service: ServiceRitual | null, barber: BarberProfile | null) => void;
}

export default function Home({ setCurrentPage, onSelectService, triggerBookingFlow }: HomeProps) {
  // Take top 3 popular services for the editorial rituals spread
  const featuredServices = servicesData.filter(s => s.popular).slice(0, 3);
  // Take top 2 barbers for home page GQ-style preview
  const featuredBarbers = teamData.slice(0, 2);
  // Take 6 curated gallery items for the asymmetrical montage layout
  const featuredGallery = galleryData.slice(0, 6);

  // States for interactive testimonial sliders
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <div className="relative bg-[#0B0B0B] text-[#E7DCCB] overflow-hidden antialiased selection:bg-[#8A5A3C] selection:text-white">
      {/* Absolute background grain to bind the whole page */}
      <div className="absolute inset-0 noise-overlay opacity-[0.035] pointer-events-none z-40" />

      {/* 1. CINEMATIC HERO INTRO SECTION */}
      <section className="relative h-screen min-h-[680px] w-full overflow-hidden flex items-center justify-center">
        {/* Full Viewport Background Video Overlay */}
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-[1.03] filter brightness-[28%] contrast-[112%] saturate-[75%]"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4"
            poster="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1800"
          />
          {/* Subtle slow dark wash layers */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/50 via-transparent to-[#0B0B0B]/50" />
          {/* Soft central glowing radial light */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#8A5A3C]/5 filter blur-[140px] mix-blend-screen opacity-60" />
        </div>

        {/* Hero Narrative content (Slow Editorial Reveals) */}
        <div className="relative z-10 text-center max-w-5xl px-6 flex flex-col items-center">
          
          {/* Micro tag with ambient pulse beacon */}
          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.2em", y: 15 }}
            animate={{ opacity: 1, letterSpacing: "0.3em", y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-[10px] sm:text-xs font-mono text-[#8A5A3C] uppercase mb-8"
          >
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8A5A3C]/70 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8A5A3C]"></span>
            </div>
            <span>THE COGNAC &amp; WHISKEY RESERVES · LONDON W1</span>
          </motion.div>

          {/* Staggered Luxury Headline */}
          <h1 className="font-serif text-5.5xl sm:text-7.5xl md:text-8.5xl lg:text-[105px] text-[#E7DCCB] leading-[0.98] tracking-tight font-extralight italic select-none">
            <motion.span
              initial={{ opacity: 0, y: 35, rotateY: 5 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              The Best Hour
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 35, rotateY: -5 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 1.3, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#E7DCCB]/90 font-light mt-1 pl-4"
            >
              Of Your Week.
            </motion.span>
          </h1>

          {/* Slow Editorial Paragraph */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.5 }}
            className="mt-8 text-sm sm:text-base md:text-lg text-white/55 tracking-wide font-sans max-w-2xl font-light leading-[1.65]"
          >
            A private sanctuary of restorative razor crafts, steam lavender therapy, and certified single-malt decanters. Tailored strictly for gentlemen who refuse the rush of industrial assembly lines.
          </motion.p>

          {/* CTA Group with expensive hover transformations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.7 }}
            className="mt-12 flex flex-col sm:flex-row gap-5 items-center justify-center w-full sm:w-auto"
          >
            <button
              onClick={() => triggerBookingFlow(null, null)}
              className="w-full sm:w-auto px-10 py-4.5 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded border border-[#8a5a3c]/40 hover:scale-[1.03] shadow-[0_4px_30px_rgba(138,90,60,0.22)] cursor-pointer"
            >
              Reserve A Chair
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("rituals-section");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-10 py-4.5 bg-black/30 backdrop-blur-md hover:bg-white/5 text-[#E7DCCB] font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 border border-white/10 rounded hover:scale-[1.03]"
            >
              The Ritual Menu
            </button>
          </motion.div>
        </div>

        {/* Ambient coordinate descriptors floating in screen corners */}
        <div className="absolute bottom-10 left-10 right-10 z-20 hidden md:flex justify-between items-end text-[10px] uppercase font-mono tracking-[0.25em] text-white/35">
          <div className="flex items-center gap-3">
            <CompassIcon className="h-3.5 w-3.5 text-[#8A5A3C] animate-spin" style={{ animationDuration: '20s' }} />
            <span>BRUTON PLACE CHAMBERS · MAYFAIR</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8A5A3C] animate-ping" />
            <span>ESTABLISHED FOR DISCRIMINATIVE GENTLEMEN</span>
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE PHILOSOPHY SECTION (Double Column Luxury Narrative) */}
      <NoirFeatures triggerBookingFlow={triggerBookingFlow} />

      {/* 3. SIGNATURE RITUALS PREVIEW (Asymmetric Fine-Art Editorial Layout) */}
      <section id="rituals-section" className="py-28 px-6 sm:px-8 lg:px-12 bg-[#0B0B0B] border-t border-[#231713]/30 relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#2B241F]/20 filter blur-[120px] pointer-events-none opacity-40 mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
                — sensory restorations
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#E7DCCB] font-extralight tracking-tight leading-none italic">
                Signature Grooming Curation
              </h2>
              <div className="h-[1.5px] w-14 bg-[#8A5A3C] mt-6" />
            </div>
            
            <button
              onClick={() => {
                setCurrentPage("services");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-[#8A5A3C] hover:text-[#E7DCCB] transition-colors relative group py-1 border-b border-transparent hover:border-[#8A5A3C]"
            >
              <span>Explore The Full Treatment Menu</span> 
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* Asymmetric Ritual Cards Grid (Offsets & Height gaps instead of stacked portfolio grids) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* RITUAL CARD 1 - Left Column: Standard position */}
            {featuredServices[0] && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="group relative bg-[#131110] border border-[#2B1D16]/30 rounded-2xl p-8 sm:p-10 flex flex-col justify-between h-[480px] hover:border-[#8A5A3C]/40 transition-colors duration-500 shadow-2xl"
              >
                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-4 pb-4 border-b border-white/5">
                    <span className="text-xs font-mono text-[#8A5A3C]">CODE: {featuredServices[0].id.toUpperCase()}</span>
                    <div className="font-mono text-lg text-[#E7DCCB] font-light">
                      <span className="text-[11px] opacity-40">$</span>
                      {featuredServices[0].price}
                    </div>
                  </div>

                  <h3 className="font-serif text-2.5xl text-[#E7DCCB] font-light leading-tight mb-4 group-hover:text-white transition-colors italic">
                    {featuredServices[0].name}
                  </h3>

                  <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-wider text-[#8A5A3C]/95">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {featuredServices[0].duration} minutes
                    </span>
                    <span>·</span>
                    <span>{featuredServices[0].category}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans font-light italic mb-8">
                    &ldquo;{featuredServices[0].description}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(featuredServices[0])}
                  className="w-full py-4 px-4 bg-[#231E1C]/60 hover:bg-[#8A5A3C] border border-[#8a5a3c]/30 text-xs text-[#E7DCCB] font-mono uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 rounded-lg"
                >
                  Reserve Treatment
                </button>
              </motion.div>
            )}

            {/* RITUAL CARD 2 - Middle Column: Styled as focal point, shifted slightly upwards */}
            {featuredServices[1] && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="group relative bg-[#1B1714] border border-[#8A5A3C]/40 rounded-2xl p-8 sm:p-10 flex flex-col justify-between h-[510px] lg:-translate-y-8 hover:border-[#8A5A3C] transition-all duration-500 shadow-[0_20px_50px_rgba(138,90,60,0.1)] hover:shadow-[0_25px_60px_rgba(138,90,60,0.22)] bg-gradient-to-b from-[#1B1714] to-[#120F0D] hover:from-[#231E1A] hover:to-[#1B1714]"
              >
                {/* Visual marker inside focal card */}
                <div className="absolute top-0 left-12 right-12 h-[2px] bg-gradient-to-r from-transparent via-[#8A5A3C] to-transparent animate-pulse" />
                <div className="absolute top-4 right-8 bg-[#8A5A3C] text-[8.5px] font-mono uppercase tracking-widest text-[#E7DCCB] px-3 py-1 rounded-full shadow-lg">
                  MOST REQUESTED
                </div>

                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-4 pb-4 border-b border-white/5">
                    <span className="text-xs font-mono text-[#8A5A3C] flex items-center gap-1.5 tracking-wider font-semibold">
                      <Sparkles className="h-3.5 w-3.5 text-[#E7DCCB] animate-spin" style={{ animationDuration: '8s' }} /> SPECIAL TREATMENT
                    </span>
                    <div className="font-mono text-xl text-[#E7DCCB] font-light">
                      <span className="text-[11px] opacity-40">$</span>
                      {featuredServices[1].price}
                    </div>
                  </div>

                  <h3 className="font-serif text-3.5xl text-white font-extralight leading-tight mb-4 group-hover:text-[#E7DCCB] transition-colors italic">
                    {featuredServices[1].name}
                  </h3>

                  <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-wider text-[#8A5A3C]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="h-3.5 w-3.5" /> {featuredServices[1].duration} minutes
                    </span>
                    <span>·</span>
                    <span className="font-medium">{featuredServices[1].category}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#E7DCCB]/85 leading-relaxed font-sans font-light italic mb-8">
                    &ldquo;{featuredServices[1].description}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(featuredServices[1])}
                  className="w-full py-4 px-4 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] font-mono text-xs uppercase tracking-[0.25em] transition-all duration-300 flex items-center justify-center gap-2 rounded-lg shadow-xl hover:scale-[1.02] active:scale-98 cursor-pointer"
                >
                  Reserve Treatment
                </button>
              </motion.div>
            )}

            {/* RITUAL CARD 3 - Right Column: Shifted slightly downwards */}
            {featuredServices[2] && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="group relative bg-[#131110] border border-[#2B1D16]/30 rounded-2xl p-8 sm:p-10 flex flex-col justify-between h-[480px] lg:translate-y-8 hover:border-[#8A5A3C]/40 transition-colors duration-500 shadow-2xl"
              >
                <div>
                  <div className="flex justify-between items-baseline gap-4 mb-4 pb-4 border-b border-white/5">
                    <span className="text-xs font-mono text-[#8A5A3C]">CODE: {featuredServices[2].id.toUpperCase()}</span>
                    <div className="font-mono text-lg text-[#E7DCCB] font-light">
                      <span className="text-[11px] opacity-40">$</span>
                      {featuredServices[2].price}
                    </div>
                  </div>

                  <h3 className="font-serif text-2.5xl text-[#E7DCCB] font-light leading-tight mb-4 group-hover:text-white transition-colors italic">
                    {featuredServices[2].name}
                  </h3>

                  <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-wider text-[#8A5A3C]/95">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {featuredServices[2].duration} minutes
                    </span>
                    <span>·</span>
                    <span>{featuredServices[2].category}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans font-light italic mb-8">
                    &ldquo;{featuredServices[2].description}&rdquo;
                  </p>
                </div>

                <button
                  onClick={() => onSelectService(featuredServices[2])}
                  className="w-full py-4 px-4 bg-[#231E1C]/60 hover:bg-[#8A5A3C] border border-[#8a5a3c]/30 text-xs text-[#E7DCCB] font-mono uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 rounded-lg"
                >
                  Reserve Treatment
                </button>
              </motion.div>
            )}

          </div>
        </div>
      </section>

      {/* 4. TEAM GQ EDITORIAL PROFILES (Side-by-side Master Spotlights) */}
      <section className="py-28 px-6 sm:px-8 lg:px-12 bg-[#0C0C0C] relative">
        <div className="absolute top-0 left-1/4 w-[350px] h-[350px] rounded-full bg-[#8A5A3C]/5 filter blur-[120px] pointer-events-none mix-blend-screen opacity-40" />
        <div className="max-w-7xl mx-auto">
          {/* Section title */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-xl">
              <span className="text-xs font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block mb-3">
                — master hands behind classical shears
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#E7DCCB] font-extralight tracking-tight leading-none italic">
                Our Editorial Craftsmen
              </h2>
              <div className="h-[1.5px] w-12 bg-[#8A5A3C] mt-6" />
            </div>
            
            <button
              onClick={() => {
                setCurrentPage("team");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-4 md:mt-0 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.25em] text-[#8A5A3C] hover:text-[#E7DCCB] transition-colors relative group py-1 border-b border-transparent hover:border-[#8A5A3C]"
            >
              <span>View Specialist Roster</span> <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Premium side-by-side fashion campaign split columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Craftsman 1 - Julian */}
            {featuredBarbers[0] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#131110] border border-white/5 hover:border-[#8A5A3C]/30 transition-all duration-300"
              >
                <div className="space-y-6">
                  {/* Visual Portrait Container */}
                  <div className="aspect-[4/5] rounded-xl overflow-hidden relative shadow-2xl bg-black">
                    <img
                      src={featuredBarbers[0].imageUrl}
                      alt={featuredBarbers[0].name}
                      className="w-full h-full object-cover filter brightness-[75%] saturate-[40%] contrast-[112%] group-hover:scale-103 transition-all duration-[2000ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent opacity-90" />
                    <div className="absolute bottom-6 left-6 p-4 backdrop-blur-sm bg-black/40 border border-white/5 rounded-lg">
                      <span className="text-[9px] font-mono tracking-widest text-[#8A5A3C] block uppercase">{featuredBarbers[0].experience}</span>
                    </div>
                  </div>

                  {/* Info details */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono tracking-[0.2em] text-[#8A5A3C] uppercase block mb-1">
                        {featuredBarbers[0].title}
                      </span>
                      <h3 className="font-serif text-3xl text-[#E7DCCB] font-light italic">
                        {featuredBarbers[0].name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-white/55 leading-relaxed font-sans font-light">
                      {featuredBarbers[0].bio}
                    </p>

                    <div className="space-y-2">
                      <span className="text-[8.5px] font-mono uppercase tracking-widest text-[#8A5A3C] block">Signature Specialties</span>
                      <div className="flex flex-wrap gap-2">
                        {featuredBarbers[0].specialties.slice(0, 3).map((spec, idx) => (
                          <span key={idx} className="px-3 py-1 bg-[#1A1817] border border-white/5 rounded-full text-[9px] uppercase tracking-wider text-white/60">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer cta inside card */}
                <div className="pt-6 mt-8 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <button
                    onClick={() => triggerBookingFlow(null, featuredBarbers[0])}
                    className="w-full sm:w-auto px-6 py-3 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-[10px] font-mono uppercase tracking-[0.2em] transition-all rounded"
                  >
                    Select Julian
                  </button>
                  <span className="text-xs font-mono text-white/35 group-hover:text-white/60 transition-colors uppercase tracking-wider">{featuredBarbers[0].instagram}</span>
                </div>
              </motion.div>
            )}

            {/* Craftsman 2 - Marcus */}
            {featuredBarbers[1] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#131110] border border-white/5 hover:border-[#8A5A3C]/30 transition-all duration-300 pointer-events-auto"
              >
                <div className="space-y-6">
                  {/* Visual Portrait Container */}
                  <div className="aspect-[4/5] rounded-xl overflow-hidden relative shadow-2xl bg-black">
                    <img
                      src={featuredBarbers[1].imageUrl}
                      alt={featuredBarbers[1].name}
                      className="w-full h-full object-cover filter brightness-[75%] saturate-[40%] contrast-[112%] group-hover:scale-103 transition-all duration-[2000ms] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent opacity-90" />
                    <div className="absolute bottom-6 left-6 p-4 backdrop-blur-sm bg-black/40 border border-white/5 rounded-lg">
                      <span className="text-[9px] font-mono tracking-widest text-[#8A5A3C] block uppercase">{featuredBarbers[1].experience}</span>
                    </div>
                  </div>

                  {/* Info details */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono tracking-[0.2em] text-[#8A5A3C] uppercase block mb-1">
                        {featuredBarbers[1].title}
                      </span>
                      <h3 className="font-serif text-3xl text-[#E7DCCB] font-light italic">
                        {featuredBarbers[1].name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-white/55 leading-relaxed font-sans font-light">
                      {featuredBarbers[1].bio}
                    </p>

                    <div className="space-y-2">
                      <span className="text-[8.5px] font-mono uppercase tracking-widest text-[#8A5A3C] block">Signature Specialties</span>
                      <div className="flex flex-wrap gap-2">
                        {featuredBarbers[1].specialties.slice(0, 3).map((spec, idx) => (
                          <span key={idx} className="px-3 py-1 bg-[#1A1817] border border-white/5 rounded-full text-[9px] uppercase tracking-wider text-white/60">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer cta inside card */}
                <div className="pt-6 mt-8 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <button
                    onClick={() => triggerBookingFlow(null, featuredBarbers[1])}
                    className="w-full sm:w-auto px-6 py-3 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-[10px] font-mono uppercase tracking-[0.2em] transition-all rounded"
                  >
                    Select Marcus
                  </button>
                  <span className="text-xs font-mono text-white/35 group-hover:text-white/60 transition-colors uppercase tracking-wider">{featuredBarbers[1].instagram}</span>
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </section>

      {/* 6. IMMERSIVE CAMPAIGN PANEL: "THE SILENT DIALOGUE" */}
      <section className="relative min-h-[75vh] flex items-center bg-[#070707] border-t border-[#231713]/30 overflow-hidden py-32">
        {/* Immersive Full-Width Image Backdrop */}
        <div className="absolute inset-0 z-0">
          <picture>
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=90&w=2000"
              alt="Cinematic luxury steam leather and wood tone atmosphere"
              className="w-full h-full object-cover filter brightness-[22%] contrast-[105%] saturate-[45%] pointer-events-none"
            />
          </picture>
          {/* Subtle slow dark wash layers */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
          {/* Atmospheric ambient glow */}
          <div className="absolute top-[40%] right-[-10%] w-[550px] h-[550px] rounded-full bg-[#8A5A3C]/5 filter blur-[150px] pointer-events-none opacity-50 mix-blend-screen" />
        </div>

        {/* Cinematic Content Layer */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Editorial quote & large typography */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block">
                — the quiet dialogue
              </span>
              <h2 className="font-serif text-4.5xl sm:text-6xl lg:text-[72px] text-[#E7DCCB] font-extralight tracking-tight leading-[1.05] italic">
                Where Time is <br />
                Forfeited.
              </h2>
              
              <div className="h-[1px] w-24 bg-[#8A5A3C]" />
              
              <p className="text-sm sm:text-base text-white/55 leading-relaxed font-sans font-light max-w-xl">
                True premium grooming is not measured in minutes, but in depth. It is the tactical transition from the high-frequency metal of the city to the calm grain of sand-cast brass, warm steam towels infused with volcanic lavender, and the precise sweep of Japanese carbon steel blades.
              </p>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setCurrentPage("gallery");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-8 py-4 bg-transparent hover:bg-white/5 border border-white/15 hover:border-[#8A5A3C] text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.25em] rounded transition-all duration-300"
                >
                  View Studio Galleries
                </button>
              </div>
            </div>

            {/* Right side: Asymmetrical elegant details list */}
            <div className="lg:col-span-5 space-y-10 lg:pl-12 text-left">
              <div className="p-8 sm:p-10 backdrop-blur-md bg-black/45 border border-[#8A5A3C]/15 rounded-2xl relative shadow-2xl">
                {/* Visual marker inside glass */}
                <div className="absolute -top-3 -left-3 h-6 w-6 border-t border-l border-[#8A5A3C]/30 rounded-tl-lg pointer-events-none" />
                
                <h3 className="font-serif text-lg text-[#E7DCCB] italic mb-6">Sensory Credentials</h3>
                
                <ul className="space-y-6">
                  <li className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-[#8A5A3C] pt-0.5">I</span>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 mb-1">Decanter Ritual</h4>
                      <p className="text-xs text-white/45 font-sans font-light">Complimentary rare Japanese whiskey or chilled single-malt with hand-carved ice.</p>
                    </div>
                  </li>
                  
                  <li className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-[#8A5A3C] pt-0.5">II</span>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 mb-1">Acoustic Warmth</h4>
                      <p className="text-xs text-white/45 font-sans font-light">McIntosh high-end amplifiers spinning authentic vinyl jazz through vacuum tubes.</p>
                    </div>
                  </li>

                  <li className="flex gap-4 items-start">
                    <span className="text-xs font-mono text-[#8A5A3C] pt-0.5">III</span>
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 mb-1">Nocturnal Serenity</h4>
                      <p className="text-xs text-white/45 font-sans font-light">Intense warm-tungsten lighting layout designed specifically to prevent brain fatigue.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. VAGUS-CALM CLIENT SANCTUARY (Premium Testimonial Carousel) */}
      <section className="py-32 px-6 sm:px-8 bg-[#0B0B0B] border-t border-[#231713]/30 relative">
        <div className="absolute top-[30%] left-[20%] w-[350px] h-[350px] rounded-full bg-[#8A5A3C]/5 filter blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          
          <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-8">
            — correspondence from the elite regulars
          </span>

          {/* Elegant quote brackets symbol */}
          <Quote className="h-10 w-10 text-[#8A5A3C]/30 mx-auto mb-8 stroke-[1]" />

          {/* Carousel Slider Panel */}
          <div className="min-h-[200px] flex items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <p className="font-serif text-2xl sm:text-3xl md:text-3.5xl lg:text-4xl text-[#E7DCCB] font-extralight italic leading-[1.45] tracking-tight">
                  &ldquo;{testimonialsData[activeTestimonial].quote}&rdquo;
                </p>

                <div className="flex justify-center items-center gap-1.5 text-[#8A5A3C]">
                  {[...Array(testimonialsData[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#8A5A3C] stroke-none" />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-[1px] bg-[#8A5A3C]/40" />
                  <span className="text-xs uppercase tracking-[0.2em] font-mono text-white/55">
                    {testimonialsData[activeTestimonial].author} · <span className="text-white/35 font-light">{testimonialsData[activeTestimonial].role}</span>
                  </span>
                  <div className="w-5 h-[1px] bg-[#8A5A3C]/40" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation Buttons */}
          <div className="flex justify-center gap-5 mt-12 items-center">
            <button
              onClick={prevTestimonial}
              className="h-11 w-11 rounded-full bg-[#131110] border border-white/5 text-white/60 hover:text-white hover:border-[#8A5A3C] flex items-center justify-center transition-all cursor-pointer"
              aria-label="Previous Correspondence"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-[10px] font-mono text-white/35 uppercase tracking-widest">
              0{activeTestimonial + 1} / 0{testimonialsData.length}
            </span>
            <button
              onClick={nextTestimonial}
              className="h-11 w-11 rounded-full bg-[#131110] border border-white/5 text-white/60 hover:text-white hover:border-[#8A5A3C] flex items-center justify-center transition-all cursor-pointer"
              aria-label="Next Correspondence"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 8. LUXURIOUS HIGH-END FOOTER & FINAL CHAMBERS CTA */}
      <section className="relative py-32 bg-black border-t border-[#231713]/40 flex items-center justify-center text-center px-6 overflow-hidden">
        
        {/* Slow Motion Towel/Razor Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity pointer-events-none select-none scale-[1.01]"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_150203_44a5bd32-516a-47ce-a077-8acbf9aa8991.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]" />
        
        <div className="relative z-10 max-w-xl">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-4">
            exclusive members invitation
          </span>
          <h2 className="font-serif text-3.5xl sm:text-5xl text-[#E7DCCB] leading-tight font-extralight italic mb-6">
            Become a Patron of the House
          </h2>
          <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-sans mb-8 font-light max-w-md mx-auto">
            Due to our commitment to unhurried, detailed craft and single-seat private blocks, weekend bookings are highly requested. Secure your reservation now.
          </p>
          <button
            onClick={() => triggerBookingFlow(null, null)}
            className="px-12 py-5 bg-[#8A5A3C] hover:bg-[#a66d48] border border-[#8A5A3C]/35 text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.25em] transition-transform rounded-xl shadow-2xl active:scale-97 cursor-pointer"
          >
            Request Appointment Slot
          </button>
        </div>
      </section>
    </div>
  );
}
