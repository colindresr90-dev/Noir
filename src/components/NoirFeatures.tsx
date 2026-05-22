import React from "react";
import { Compass, Sparkles, Flame, Clock } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface NoirFeaturesProps {
  triggerBookingFlow: (service: any, barber: any) => void;
}

export default function NoirFeatures({ triggerBookingFlow }: NoirFeaturesProps) {
  const { t } = useLanguage();

  return (
    <section className="w-full bg-bg-void text-text-primary py-24 sm:py-32 lg:py-40 relative overflow-hidden border-t border-border-subtle">
      {/* Soft atmospheric overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.03] pointer-events-none" />
      
      {/* Slow ambient glowing background accent */}
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-ghost/15 filter blur-[150px] pointer-events-none opacity-40 mix-blend-screen" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-accent-ghost/10 filter blur-[120px] pointer-events-none opacity-20 mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* EDITORIAL REVEAL SECTION SPREAD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* LEFT SIDE: OVERSIZED ASYMMETRICAL STORYMAKING IMAGE CONTAINER */}
          <div className="lg:col-span-6 relative group">
            
            {/* Visual Frame Border Accent */}
            <div className="absolute -inset-4 border border-border-accent/15 rounded-none pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000 ease-out" />
            
            {/* Main Immersive Portrait */}
            <div className="relative rounded-none overflow-hidden aspect-[4/5] bg-bg-void shadow-2xl">
              <picture>
                <img
                  src="https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&q=90&w=1000"
                  alt="Traditional shave precision close-up"
                  className="w-full h-full object-cover filter brightness-[65%] saturate-[45%] contrast-[110%] group-hover:scale-[1.03] transition-transform duration-[2000ms] ease-out"
                />
              </picture>
              
              {/* Soft cinematic vignette overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-void via-bg-void/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-bg-void/40 via-transparent to-bg-void/25" />
              
              {/* Floating micro tagline on the image itself */}
              <div className="absolute bottom-8 left-8 right-8 p-6 backdrop-blur-md bg-bg-void/40 border border-border-accent/25 rounded-none">
                <span className="text-[10px] font-mono tracking-[0.3em] text-accent uppercase block mb-1">
                  {t("features.symphony_blade")}
                </span>
                <p className="font-serif italic text-white/90 text-sm leading-relaxed">
                  &ldquo;{t("features.blade_quote")}&rdquo;
                </p>
              </div>
            </div>
            
            {/* Circular luxury branding badge floating -> now sharp square brand widget */}
            <div className="absolute -top-6 -right-6 hidden sm:flex h-20 w-20 rounded-none bg-bg-carbon/95 border border-border-accent backdrop-blur-md items-center justify-center shadow-2xl flex-col text-center">
              <Compass className="h-4.5 w-4.5 text-accent animate-spin" style={{ animationDuration: '12s' }} />
              <span className="text-[7.5px] font-mono uppercase tracking-widest mt-1.5 text-white/60">MAYFAIR</span>
            </div>
          </div>
          
          {/* RIGHT SIDE: SOPHISTICATED NARRATIVE COLUMN BY GENERATIVE RESTRAINT */}
          <div className="lg:col-span-6 space-y-12 lg:pl-4">
            
            {/* Header Text Stack Container */}
            <div className="space-y-4">
              <span className="text-xs font-mono tracking-[0.3em] text-accent uppercase block">
                {t("features.philosophy_subtitle")}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-text-primary leading-[1.1] italic">
                {t("features.philosophy_title")}
              </h2>
              <div className="h-[1.5px] w-16 bg-accent mt-6" />
            </div>

            {/* Curated Paragraphs representing GQ-editorial flow */}
            <div className="space-y-6 text-sm text-text-secondary/70 leading-relaxed font-sans font-light">
              <p>
                {t("features.philosophy_p1")}
              </p>
              <p>
                {t("features.philosophy_p2")}
              </p>
            </div>

            {/* Asymmetrical Quote Callout */}
            <blockquote className="border-l-2 border-accent pl-6 space-y-2">
              <p className="font-serif text-lg sm:text-xl text-text-primary/95 italic leading-relaxed">
                &ldquo;{t("features.philosophy_quote")}&rdquo;
              </p>
              <cite className="text-[10px] font-mono tracking-widest text-accent uppercase block not-italic">
                {t("features.philosophy_author")}
              </cite>
            </blockquote>

            {/* Micro Scent/Aesthetic notes indicator */}
            <div className="pt-4 grid grid-cols-2 gap-8 border-t border-white/5">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 block">{t("features.aromatic_title")}</span>
                <p className="text-xs text-text-secondary/70 font-serif italic">{t("features.aromatic_desc")}</p>
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/40 block">{t("features.exp_title")}</span>
                <p className="text-xs text-text-secondary/70 font-serif italic">{t("features.exp_desc")}</p>
              </div>
            </div>

            {/* Reserve CTA block */}
            <div className="pt-6">
              <button
                onClick={() => triggerBookingFlow(null, null)}
                className="px-8 py-4 bg-accent hover:bg-accent-hover border border-accent/20 text-text-inverse text-xs font-mono uppercase tracking-[0.25em] transition-all duration-300 hover:scale-[1.02] active:scale-97 hover:shadow-accent"
              >
                {t("features.reserve_btn")}
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

