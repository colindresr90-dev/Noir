import React from "react";
import { motion } from "motion/react";
import { teamData } from "../data/barbershopData";
import { BarberProfile } from "../types";
import { Award, Compass, HeartHandshake, Instagram, UserCheck } from "lucide-react";

interface TeamProps {
  onSelectBarber: (barber: BarberProfile) => void;
}

export default function Team({ onSelectBarber }: TeamProps) {
  return (
    <div className="pt-28 md:pt-36 bg-[#0B0B0B] min-h-screen">
      {/* Editorial Title Banner */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-20 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
          gq featured master artisans
        </span>
        <h1 className="font-serif text-4xl sm:text-5.5xl md:text-6xl text-[#E7DCCB] font-extralight tracking-tight max-w-4xl mx-auto italic leading-tight">
          The Stylists
        </h1>
        <div className="h-[1.5px] w-24 bg-[#8A5A3C] mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
          Each seat at Noir &amp; Co. is held by a qualified master craftsman. Trained internationally in bespoke hand-scissor cutting and straight razor alignment, they share our passion for premium sensory rituals.
        </p>
      </section>

      {/* Main Barbers Editorial Feed */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-32">
        <div className="space-y-24">
          {teamData.map((barber, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                key={barber.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Photo Column - alternate order left/right */}
                <div className={`lg:col-span-6 relative overflow-hidden rounded-3xl h-[450px] sm:h-[550px] group shadow-2xl ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}>
                  <picture>
                    <img
                      src={barber.imageUrl}
                      alt={barber.name}
                      className="w-full h-full object-cover filter brightness-[75%] saturate-[40%] contrast-115 group-hover:scale-103 transition-all duration-[1200ms]"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Instagram Icon overlay */}
                  <div className="absolute bottom-6 right-6 h-10 w-10 rounded-full bg-black/75 backdrop-blur-md border border-white/15 flex items-center justify-center hover:bg-[#8A5A3C] transition-all hover:scale-105">
                    <a href={`https://instagram.com/${barber.instagram}`} target="_blank" rel="noreferrer" className="text-white">
                      <Instagram className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Narrative Profile Details Column */}
                <div className={`lg:col-span-6 flex flex-col justify-center ${
                  isEven ? "lg:order-2 lg:pl-10" : "lg:order-1 lg:pr-10"
                }`}>
                  <span className="text-xs font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block mb-2">
                    {barber.title}
                  </span>
                  <h2 className="font-serif text-3.5xl sm:text-4.5xl text-[#E7DCCB] font-light leading-tight">
                    {barber.name}
                  </h2>
                  <div className="h-[1px] w-12 bg-[#8A5A3C] my-4" />
                  
                  <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-4">
                    Experience · {barber.experience}
                  </span>

                  <p className="text-sm text-white/70 leading-relaxed font-sans mb-8 font-light italic">
                    &ldquo;{barber.bio}&rdquo;
                  </p>

                  {/* Specialties List */}
                  <div className="mb-10">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8A5A3C] block mb-4">
                      Signature Specialties:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {barber.specialties.map((spec, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-xs text-white/60">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#8A5A3C]" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking Link */}
                  <div>
                    <button
                      onClick={() => onSelectBarber(barber)}
                      className="px-8 py-4 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.2em] transition-all rounded shadow-lg hover:scale-[1.03]"
                    >
                      Reserve {barber.name.split(" ")[0]}&apos;s Chair
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Artisanal Heritage Quote segment */}
        <div className="mt-32 max-w-4xl mx-auto rounded-3xl bg-[#141211]/60 p-8 sm:p-12 border border-[#8A5A3C]/10 text-center relative noise-overlay">
          <div className="flex justify-center mb-6">
            <Award className="h-8 w-8 text-[#8A5A3C] stroke-[1]" />
          </div>
          <p className="font-serif text-lg sm:text-xl text-[#E7DCCB] font-light italic leading-relaxed mb-6">
            &ldquo;A master barber does not cut to standard fashion plates; he styles relative to bone structure, ear set, and naturally occuring fiber whorls. True design speaks of quiet mastery.&rdquo;
          </p>
          <span className="text-[10px] uppercase tracking-widest font-mono text-white/30 block">
            Noir &amp; Co. Master Guild Charter
          </span>
        </div>
      </section>
    </div>
  );
}
