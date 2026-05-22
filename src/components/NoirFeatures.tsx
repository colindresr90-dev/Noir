import React from "react";
import { Compass, Sparkles, Flame, Clock } from "lucide-react";

interface NoirFeaturesProps {
  triggerBookingFlow: (service: any, barber: any) => void;
}

export default function NoirFeatures({ triggerBookingFlow }: NoirFeaturesProps) {
  return (
    <section className="w-full bg-[#0B0B0B] text-[#E7DCCB] py-24 sm:py-32 lg:py-40 relative overflow-hidden border-t border-[#231713]/30">
      {/* Soft atmospheric overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.03] pointer-events-none" />
      
      {/* Slow ambient glowing background accent */}
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#2B241F]/35 filter blur-[150px] pointer-events-none opacity-40 mix-blend-screen" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-[#8A5A3C]/10 filter blur-[120px] pointer-events-none opacity-20 mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* EDITORIAL REVEAL SECTION SPREAD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* LEFT SIDE: OVERSIZED ASYMMETRICAL STORYMAKING IMAGE CONTAINER */}
          <div className="lg:col-span-6 relative group">
            
            {/* Visual Frame Border Accent */}
            <div className="absolute -inset-4 border border-[#8A5A3C]/10 rounded-3xl pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 ease-out" />
            
            {/* Main Immersive Portrait */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-black shadow-2xl">
              <picture>
                <img
                  src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&q=90&w=1000"
                  alt="Traditional shave precision close-up"
                  className="w-full h-full object-cover filter brightness-[65%] saturate-[45%] contrast-[110%] group-hover:scale-[1.03] transition-transform duration-[2000ms] ease-out"
                />
              </picture>
              
              {/* Soft cinematic vignette overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/25" />
              
              {/* Floating micro tagline on the image itself */}
              <div className="absolute bottom-8 left-8 right-8 p-6 backdrop-blur-md bg-black/40 border border-white/5 rounded-2xl">
                <span className="text-[10px] font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-1">
                  symphony of the blade
                </span>
                <p className="font-serif italic text-white/90 text-sm leading-relaxed">
                  &ldquo;We trade mechanical speed for surgical precision, carving out private moments of respite.&rdquo;
                </p>
              </div>
            </div>
            
            {/* Circular luxury branding badge floating */}
            <div className="absolute -top-6 -right-6 hidden sm:flex h-20 w-20 rounded-full bg-[#1C1816]/95 border border-[#8A5A3C]/35 backdrop-blur-md items-center justify-center shadow-2xl flex-col text-center">
              <Compass className="h-4.5 w-4.5 text-[#8A5A3C] animate-spin" style={{ animationDuration: '12s' }} />
              <span className="text-[7.5px] font-mono uppercase tracking-widest mt-1.5 text-white/60">MAYFAIR</span>
            </div>
          </div>
          
          {/* RIGHT SIDE: SOPHISTICATED NARRATIVE COLUMN BY GENERATIVE RESTRAINT */}
          <div className="lg:col-span-6 space-y-12 lg:pl-4">
            
            {/* Header Text Stack Container */}
            <div className="space-y-4">
              <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block">
                — signature philosophy
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-[#E7DCCB] leading-[1.1] italic">
                The Ritual <br />of Quiet Presence.
              </h2>
              <div className="h-[1.5px] w-16 bg-[#8A5A3C] mt-6" />
            </div>

            {/* Curated Paragraphs representing GQ-editorial flow */}
            <div className="space-y-6 text-sm text-white/55 leading-relaxed font-sans font-light">
              <p>
                In an era defined by constant notifications and expedited services, the act of slowing down has become the ultimate luxury. NOIR &amp; CO. was founded to build a physical sanctuary where time is treated with absolute reverence.
              </p>
              <p>
                We do not operate on high-turnover schedules. Our master stylists limit their seats daily to guarantee a minimum of one full hour for every patron. Here, grooming is restored to its proper visual form: a deliberate, sensory ritual that recalibrates both muscle and peace of mind.
              </p>
            </div>

            {/* Asymmetrical Quote Callout */}
            <blockquote className="border-l-2 border-[#8A5A3C] pl-6 space-y-2">
              <p className="font-serif text-lg sm:text-xl text-[#E7DCCB]/90 italic leading-relaxed">
                &ldquo;It is not merely about how you look when you leave our chair, but who you are when you return to the world.&rdquo;
              </p>
              <cite className="text-[10px] font-mono tracking-widest text-[#8A5A3C] uppercase block not-italic">
                — GUILD MASTER STYLIST OFFICE
              </cite>
            </blockquote>

            {/* Micro Scent/Aesthetic notes indicator */}
            <div className="pt-4 grid grid-cols-2 gap-8 border-t border-white/5">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 block">Aromatic Accents</span>
                <p className="text-xs text-white/60 font-serif italic">Sandalwood, Tobacco Leaf &amp; Warm Amber</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 block">The Experience</span>
                <p className="text-xs text-white/60 font-serif italic">Complimentary Cognac &amp; Modal Jazz</p>
              </div>
            </div>

            {/* Reserve CTA block */}
            <div className="pt-6">
              <button
                onClick={() => triggerBookingFlow(null, null)}
                className="px-8 py-4 bg-[#8A5A3C] hover:bg-[#a66d48] border border-[#8a5a3c]/35 text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.25em] rounded transition-all duration-300 hover:scale-[1.02] active:scale-97 hover:shadow-[0_4px_30px_rgba(138,90,60,0.15)]"
              >
                Reserve Your Appointment
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
