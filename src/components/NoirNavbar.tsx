import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Calendar, Compass, PhoneCall } from "lucide-react";

interface NoirNavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onBookClick: () => void;
}

export default function NoirNavbar({ currentPage, setCurrentPage, onBookClick }: NoirNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "team", label: "Team" },
    { id: "gallery", label: "Gallery" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? "bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#2B1D16]/30 py-4 shadow-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo Brand Title */}
          <div
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-[#E7DCCB] font-bold transition-colors group-hover:text-white">
              NOIR <span className="text-[#8A5A3C] italic font-light">&amp;</span> CO.
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10 text-[11px] font-mono tracking-[0.2em] uppercase text-white/60">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1.5 transition-colors duration-300 hover:text-[#E7DCCB] focus:outline-none ${
                  currentPage === item.id ? "text-[#E7DCCB] font-bold" : "text-white/50"
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#8A5A3C]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Call to Action button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNavClick("booking")}
              className="px-6 py-3 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-[10px] font-mono uppercase tracking-[0.2em] border border-[#8A5A3C]/30 transition-all duration-300 rounded shadow-[0_4px_20px_rgba(138,90,60,0.15)] hover:scale-[1.02]"
            >
              Book Reservation
            </button>
          </div>

          {/* Mobile hamburger toggle button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="h-10 w-10 text-[#E7DCCB] flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/10 focus:outline-none transition-all"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Premium Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#0B0B0B] noise-overlay flex flex-col justify-between p-8 pt-28 overflow-hidden"
          >
            {/* Background design accents */}
            <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#1E140F] filter blur-[120px] pointer-events-none opacity-40" />
            <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-[#8A5A3C]/10 filter blur-[90px] pointer-events-none opacity-20" />

            {/* Navigation links stack with staggered presentation */}
            <div className="flex flex-col gap-6 justify-center my-auto">
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-2 opacity-50">
                — LUXURY GROOMING MENU
              </span>
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 + 0.2 }}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left py-2 font-serif text-3xl sm:text-4xl hover:italic hover:pl-4 transition-all duration-300 group flex items-center gap-4 text-[#E7DCCB]"
                >
                  <span className="text-xs font-mono opacity-30 text-[#8A5A3C]">
                    0{index + 1}
                  </span>
                  <span className={`${currentPage === item.id ? "italic underline decoration-[#8A5A3C] decoration-2" : ""}`}>
                    {item.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Sticky/Bottom Overlay Footer Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="border-t border-white/5 pt-8 flex flex-col gap-6"
            >
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleNavClick("booking");
                }}
                className="w-full py-4 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] text-xs font-mono uppercase tracking-[0.25em] flex items-center justify-center gap-2 rounded border border-[#8A5A3C]/30 transition-all shadow-xl"
              >
                <Calendar className="h-4 w-4" />
                Reserve Your Chair
              </button>

              <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-white/40">
                <span>Mayfair, London</span>
                <span>Tues — Sat, 10 - 20</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
