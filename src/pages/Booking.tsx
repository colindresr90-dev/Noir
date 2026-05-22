import React, { useState, useEffect, useRef } from "react";
import NoirBooking from "../components/NoirBooking";
import { ServiceRitual, BarberProfile } from "../types";
import { ChevronDown, ShieldAlert, Award, Coffee, Eye, CalendarCheck2 } from "lucide-react";
import { gsap } from "gsap";
import SplitType from "split-type";
import { useLanguage } from "../context/LanguageContext";

interface BookingPageProps {
  initialService: ServiceRitual | null;
  initialBarber: BarberProfile | null;
}

export default function Booking({ initialService, initialBarber }: BookingPageProps) {
  const { t } = useLanguage();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLSpanElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);

  const faqs = [
    {
      question: t("booking.faq.q1"),
      answer: t("booking.faq.a1")
    },
    {
      question: t("booking.faq.q2"),
      answer: t("booking.faq.a2")
    },
    {
      question: t("booking.faq.q3"),
      answer: t("booking.faq.a3")
    },
    {
      question: t("booking.faq.q4"),
      answer: t("booking.faq.a4")
    }
  ];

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

    return () => {
      if (split) split.revert();
    };
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="pt-32 md:pt-40 bg-bg-void min-h-screen text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden pb-24 relative">
      
      {/* Ambient backgrounds */}
      <div className="absolute top-[10%] left-[-15%] w-[600px] h-[600px] rounded-full bg-accent-ghost/15 filter blur-[180px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[10%] right-[-15%] w-[500px] h-[500px] rounded-full bg-accent-ghost/10 filter blur-[150px] pointer-events-none mix-blend-screen" />

      {/* 1. EDITORIAL HEADER BANNER */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-16 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <span 
            ref={subtitleRef}
            className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-accent uppercase block"
          >
            {t("booking.subtitle")}
          </span>
          <h1 
            ref={titleRef}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary font-extralight tracking-tight italic leading-tight pb-2"
          >
            {t("booking.title")}
          </h1>
          <div className="h-[1px] w-24 bg-border-accent mx-auto my-6" />
          <p 
            ref={descRef}
            className="text-xs sm:text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed font-sans font-light"
          >
            {t("booking.desc")}
          </p>
        </div>
      </section>

      {/* 2. MAIN RESERVATION FORM PORTAL */}
      <section className="px-4 sm:px-8 max-w-5xl mx-auto pb-20 relative z-10">
        <NoirBooking initialService={initialService} initialBarber={initialBarber} />
      </section>

      {/* 3. POLICY AND GUIDELINES COMPARTMENTS */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-border-subtle pt-16">
          
          {/* Expectations Card */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-text-primary font-light flex items-center gap-3">
              <Award className="h-5.5 w-5.5 text-accent stroke-[1]" />
              {t("booking.patron_expectations")}
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light">
              {t("booking.patron_expectations_desc")}
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-text-secondary font-mono">
                <Coffee className="h-4 w-4 text-accent shrink-0" />
                <span>{t("booking.expectation_refreshment")}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-text-secondary font-mono">
                <Eye className="h-4 w-4 text-accent shrink-0" />
                <span>{t("booking.expectation_booths")}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-text-secondary font-mono">
                <CalendarCheck2 className="h-4 w-4 text-accent shrink-0" />
                <span>{t("booking.expectation_privacy")}</span>
              </div>
            </div>
          </div>

          {/* Cancellation Directive Card */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl text-text-primary font-light flex items-center gap-3">
              <ShieldAlert className="h-5.5 w-5.5 text-accent stroke-[1]" />
              {t("booking.cancellation_directive")}
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light">
              {t("booking.cancellation_desc")}
            </p>
            <div className="p-6 rounded-none bg-bg-carbon/50 border border-border-accent space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent block font-bold">{t("booking.policy_title")}</span>
              <p className="text-xs text-text-secondary leading-relaxed font-sans font-light italic">
                {t("booking.policy_desc")}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FAQ ACCORDION DISPLAY */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-3xl mx-auto pb-32 pt-16 relative z-10">
        <h3 className="font-serif text-3xl text-center text-text-primary font-light mb-12">
          {t("booking.faq_title")}
        </h3>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="border-b border-border-subtle pb-4 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full py-4 flex items-center justify-between text-left text-text-primary hover:text-accent transition-colors duration-300 focus:outline-none"
                >
                  <span className="font-serif text-lg sm:text-xl font-light italic flex items-center gap-4">
                    <span className="text-xs font-mono text-text-muted">0{index + 1}</span>
                    {faq.question}
                  </span>
                  <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-500 text-accent ${
                    isOpen ? "rotate-180" : ""
                  }`} />
                </button>
                
                {isOpen && (
                  <div className="pl-8 pb-3 text-xs sm:text-sm text-text-secondary leading-relaxed font-sans font-light max-w-2xl animate-fadeIn">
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
