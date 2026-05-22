import React, { useState } from "react";
import NoirBooking from "../components/NoirBooking";
import { ServiceRitual, BarberProfile } from "../types";
import { HelpCircle, ChevronDown, ShieldAlert, Award, Coffee, Eye, CalendarCheck2 } from "lucide-react";

interface BookingPageProps {
  initialService: ServiceRitual | null;
  initialBarber: BarberProfile | null;
}

export default function Booking({ initialService, initialBarber }: BookingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "Are walk-ins accommodated at the studio?",
      answer: "No. To maintain our quiet, atmospheric lounge standard and guarantee absolute unhurried focus for each guest, we operate strictly by appointment. All sessions must be coordinated in advance through this portal."
    },
    {
      question: "What does the complimentary bar include?",
      answer: "Every appointment includes complimentary access to our Single-Malt Reserve shelf. This features highly rated Speyside and Islay single-malts, dry botanical vermouths, artisanal local beers, and organic double-shot espressos curated by our espresso bar."
    },
    {
      question: "What is a 'Silent Session' and how do I request it?",
      answer: "A silent session is for patrons who wish to enjoy their rest without conversational obligation. You can specify this preference in the guest coordinates notes at bottom of the form. Your stylist will perform the entire haircut or shave in absolute silence."
    },
    {
      question: "Can I adjust or cancel my existing booking?",
      answer: "Yes, you can modify details up to 24 hours prior to your scheduled hour without penalty. Within 24 hours, adjustments attract a 50% reservation release premium to reimburse the stylist's reserved time block."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="pt-28 md:pt-36 bg-[#0B0B0B] min-h-screen">
      {/* Title Header */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
          bespoke parlor appointments
        </span>
        <h1 className="font-serif text-4xl sm:text-5.5xl md:text-6xl text-[#E7DCCB] font-extralight tracking-tight max-w-4xl mx-auto italic leading-tight">
          Reserve Your Chair
        </h1>
        <div className="h-[1.5px] w-24 bg-[#8A5A3C] mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
          Book your unhurried slot below. Specify your styling ritual, select your craftsman, and enjoy complimentary sensory towels, single-malt decanters, and cold-stone therapy.
        </p>
      </section>

      {/* Main Reservation Section */}
      <section className="px-4 sm:px-8 max-w-5xl mx-auto pb-16">
        <NoirBooking initialService={initialService} initialBarber={initialBarber} />
      </section>

      {/* Expectation Guidelines and Policy Layout */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-[#231713]/30 pt-16">
          
          {/* expectations card */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-[#E7DCCB] font-light flex items-center gap-3">
              <Award className="h-5 w-5 text-[#8A5A3C] stroke-[1.25]" />
              Patron Expectations
            </h3>
            <p className="text-xs text-white/50 leading-relaxed font-light font-sans">
              To preserve the serene atmosphere of our grooming salon, we request that guests arrive roughly 10 minutes prior to their assigned hour. This permits adequate time to secure parking and enjoy our complimentary single-malt pour or espresso in the walnut conservatory conservatory.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-white/60 font-mono">
                <Coffee className="h-4 w-4 text-[#8A5A3C] shrink-0" />
                <span>Complimentary Host Refreshment bar</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/60 font-mono">
                <Eye className="h-4 w-4 text-[#8A5A3C] shrink-0" />
                <span>Private curtain-drawn booths available</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-white/60 font-mono">
                <CalendarCheck2 className="h-4 w-4 text-[#8A5A3C] shrink-0" />
                <span>Guaranteed single-chair privacy</span>
              </div>
            </div>
          </div>

          {/* Cancellation section */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-[#E7DCCB] font-light flex items-center gap-3">
              <ShieldAlert className="h-5 w-5 text-[#8A5A3C] stroke-[1.25]" />
              Cancellation Directive
            </h3>
            <p className="text-xs text-white/50 leading-relaxed font-light font-sans">
              Each grooming session requires substantial setup, material formulations, and exclusive master barber blocks. Because we restrict high-turnover schedules, short notice cancellations create massive challenges. 
            </p>
            <div className="p-5 rounded-2xl bg-[#1A130F]/40 border border-[#8A5A3C]/15 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A5A3C] block font-bold">The 24-Hour Policy</span>
              <p className="text-[11px] text-white/60 leading-relaxed font-light italic">
                Cancellations or layout adjustments proposed within 24 hours of your slot will trigger a 50% premium holding billing. No-shows on date of reservation are charged full rate. We thank you for respecting the dedicated time of our artists.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-3xl mx-auto pb-32 pt-16">
        <h3 className="font-serif text-3xl text-center text-[#E7DCCB] font-light mb-12">
          Frequently Answered
        </h3>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="border-b border-[#231713]/40 pb-4 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full py-4 flex items-center justify-between text-left text-[#E7DCCB] hover:text-[#8A5A3C] transition-colors focus:outline-none"
                >
                  <span className="font-serif text-lg sm:text-xl font-light italic flex items-center gap-3">
                    <span className="text-xs font-mono opacity-30">0{index + 1}</span>
                    {faq.question}
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-300 text-[#8A5A3C] ${
                    isOpen ? "rotate-180" : ""
                  }`} />
                </button>
                
                {isOpen && (
                  <div className="pl-6 pb-2 text-xs sm:text-sm text-white/50 leading-relaxed font-light font-sans max-w-2xl animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
