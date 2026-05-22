import React from "react";
import { motion } from "motion/react";
import { Coffee, Flame, Shield, Users, Sparkles, Star } from "lucide-react";

export default function About() {
  return (
    <div className="pt-28 md:pt-36 bg-[#0B0B0B] min-h-screen">
      {/* Editorial Origin Title */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-baseline">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
              established in mayfair, ldn
            </span>
            <h1 className="font-serif text-4xl sm:text-5.5xl md:text-6.5xl text-[#E7DCCB] font-extralight tracking-tight italic leading-none">
              Confidence, <br />Quiet Luxury, <br />Organic Calm.
            </h1>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-white/50 leading-relaxed font-sans font-light">
              Noir &amp; Co. was born from a simple grievance: the erosion of slow hospitality. As commercial barbershops turned into rapid, loud, assembly-line shops churning out cookie-cutter templates, we chose the reverse. We designed a private sanctuary built around absolute presence.
            </p>
          </div>
        </div>
        <div className="h-[1px] w-full bg-[#231713]/30 mt-16" />
      </section>

      {/* Origin Story with Big Image Column Layout */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Visual Portrait */}
          <div className="lg:col-span-6 relative h-[450px] sm:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800"
              alt="Artisanal Heritage Studio"
              className="w-full h-full object-cover filter brightness-[70%] saturate-[35%] contrast-[110%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/5">
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#8A5A3C] block mb-1">
                Mayfair Flagship
              </span>
              <p className="font-serif text-sm text-[white]/70 font-light italic">
                "Unlocking the restorative power of precision grooming is an art requiring silence and deliberation."
              </p>
            </div>
          </div>

          {/* Narrative Text */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-xs font-mono tracking-[0.2em] text-[#8A5A3C] uppercase block mb-2">
                01 — THE COGNAC &amp; WHISKEY RESERVES
              </span>
              <h2 className="font-serif text-2.5xl sm:text-3.5xl text-[#E7DCCB] font-light leading-tight">
                An Unhurried Welcome
              </h2>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light mt-4">
                We believe the ritual begins the moment you step off the Bruton Place cobbles. Rather than waiting in a crowded anteroom, you are ushered to our leather conservatory. There, you enjoy curated vintage single-malt decanters, organic hand-ground espressos, or local cold tonics entirely on the house.
              </p>
            </div>

            <div>
              <span className="text-xs font-mono tracking-[0.2em] text-[#8A5A3C] uppercase block mb-2">
                02 — PHYSIOLOGICAL RESTORATION
              </span>
              <h2 className="font-serif text-2.5xl sm:text-3.5xl text-[#E7DCCB] font-light leading-tight">
                Hot Toweling and Vagus Calm
              </h2>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light mt-4">
                Our signature straight razor passes are always preceded by two cycles of essential lavender and eucalyptus steam toweling. This isn't merely to soften hair whiskers; it provides a direct signal to your parasympathetic system. When combined with our cold-stone facial massage, the heart rate slows, skin irritation vanishes, and deeper focus returns.
              </p>
            </div>

            <div>
              <span className="text-xs font-mono tracking-[0.2em] text-[#8A5A3C] uppercase block mb-2">
                03 — ARCHITECTURAL SYMMETRY
              </span>
              <h2 className="font-serif text-2.5xl sm:text-3.5xl text-[#E7DCCB] font-light leading-tight">
                No Quick Clippers. Ever.
              </h2>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light mt-4">
                Our stylists work with premium carbon scissor shears and weighted solid straight edges. We refuse the generic speed of buzzing mechanical hums. This results in a hair perimeter that grows out naturally and seamlessly, maintaining its elegant structural silhouette weeks after your visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values Highlights */}
      <section className="bg-[#120F0D] border-t border-[#231713]/30 py-24 mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
              our underlying code
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#E7DCCB] font-light">
              Crafted Conventions
            </h2>
            <div className="h-[1px] w-12 bg-[#8A5A3C] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-black/45 border border-[#2B1D16]/20 p-8 rounded-2xl">
              <span className="text-xs font-mono text-[#8A5A3C] block mb-2">I. SILENT SESSIONS WELCOME</span>
              <h3 className="font-serif text-2xl text-[#E7DCCB] font-light mb-4">Quiet Respite</h3>
              <p className="text-xs text-white/50 leading-relaxed font-light font-sans">
                Upon booking or arriving, patrons can request a "Silent Session." Your stylist will coordinate the service with maximum focus and zero conversational obligations, allowing you to read or think in deep peace.
              </p>
            </div>

            <div className="bg-black/45 border border-[#2B1D16]/20 p-8 rounded-2xl">
              <span className="text-xs font-mono text-[#8A5A3C] block mb-2">II. EXQUISITE CURATED AUDIO</span>
              <h3 className="font-serif text-2xl text-[#E7DCCB] font-light mb-4">Ambiance over Noise</h3>
              <p className="text-xs text-white/50 leading-relaxed font-light font-sans">
                We design our acoustic layout with the same scrutiny as our cutting shears. Expect beautiful modal jazz, classic warm blues recordings, and atmospheric ambient echoes played through custom tube preamp speakers.
              </p>
            </div>

            <div className="bg-black/45 border border-[#2B1D16]/20 p-8 rounded-2xl">
              <span className="text-xs font-mono text-[#8A5A3C] block mb-2">III. RIGOROUS PURITY</span>
              <h3 className="font-serif text-2xl text-[#E7DCCB] font-light mb-4">Artisanal Aromas</h3>
              <p className="text-xs text-white/50 leading-relaxed font-light font-sans">
                All skincare preps, styling waxes, and cleaning clays are derived from organic botanical structures. Free of parabens, synthetic sulphates, or intrusive artificial perfumes — we formulate using clean amber sandalwood and natural tobacco.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive CTA to get closer */}
      <section className="py-28 text-center px-6 max-w-3xl mx-auto">
        <Flame className="h-8 w-8 text-[#8A5A3C] mx-auto mb-6 stroke-[1.25]" />
        <h2 className="font-serif text-3xl sm:text-4.5xl text-[#E7DCCB] font-light leading-tight mb-6">
          Ready to Recalibrate?
        </h2>
        <p className="text-xs sm:text-sm text-white/50 leading-relaxed font-light mb-8">
          Step away from high-turnover shops and discover premium, customized grooming. We reserve slots intentionally to ensure supreme unhurried focus.
        </p>
        <button
          onClick={() => {
            const el = document.getElementById("reserve-section");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="px-10 py-4 bg-[#8A5A3C] hover:bg-[#a66d48] border border-[#8A5A3C]/30 text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.2em] rounded transition-all shadow-xl"
        >
          Book An Appointment
        </button>
      </section>
    </div>
  );
}
