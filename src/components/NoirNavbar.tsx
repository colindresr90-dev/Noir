import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Calendar, MapPin, Clock } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface NoirNavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onBookClick: () => void;
}

export default function NoirNavbar({ currentPage, setCurrentPage, onBookClick }: NoirNavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Is page scrolled past threshold
      if (currentScrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // 2. Hide on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setVisible(false); // Scrolling down
      } else {
        setVisible(true); // Scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { id: "home", labelKey: "nav.home" },
    { id: "services", labelKey: "nav.services" },
    { id: "team", labelKey: "nav.barbers" },
    { id: "gallery", labelKey: "nav.gallery" },
    { id: "about", labelKey: "nav.story" },
    { id: "contact", labelKey: "nav.lounge" },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsOpen(false);
    // Instant scrollTo for Lenis is handled inside App.tsx
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          visible ? "translate-y-0" : "-translate-y-full"
        } ${
          isScrolled
            ? "bg-bg-void/80 backdrop-blur-md border-b border-border-subtle py-4 shadow-lg"
            : "bg-transparent py-7"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <span className="font-serif text-2xl tracking-[0.2em] text-text-primary transition-colors group-hover:text-accent duration-300">
              NOIR <span className="text-accent italic font-light">&amp;</span> CO.
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-9 text-[11px] font-mono tracking-[0.25em] uppercase">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 transition-colors duration-300 hover:text-accent cursor-pointer ${
                  currentPage === item.id ? "text-accent font-medium" : "text-text-secondary/70"
                }`}
              >
                {t(item.labelKey)}
                {currentPage === item.id && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop Call to Action button */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Toggle Switcher */}
            <div className="flex items-center gap-1.5 border-r border-border-subtle pr-4 mr-2 h-5">
              <button
                onClick={() => setLanguage("en")}
                className={`text-[10px] font-mono tracking-[0.15em] transition-colors duration-300 cursor-pointer ${
                  language === "en" ? "text-accent font-bold" : "text-text-secondary/40 hover:text-text-primary"
                }`}
              >
                EN
              </button>
              <span className="text-[10px] font-mono text-text-secondary/20">/</span>
              <button
                onClick={() => setLanguage("es")}
                className={`text-[10px] font-mono tracking-[0.15em] transition-colors duration-300 cursor-pointer ${
                  language === "es" ? "text-accent font-bold" : "text-text-secondary/40 hover:text-text-primary"
                }`}
              >
                ES
              </button>
            </div>
            <button
              onClick={() => handleNavClick("booking")}
              className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-text-inverse text-[10px] font-mono uppercase tracking-[0.25em] transition-all duration-300 hover:shadow-accent border border-accent/20 cursor-pointer"
            >
              {t("nav.book")}
            </button>
          </div>

          {/* Mobile hamburger toggle button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="h-10 w-10 text-text-primary flex items-center justify-center rounded-none bg-bg-carbon/60 border border-border-default hover:bg-bg-smoke focus:outline-none transition-all duration-300"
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-bg-void/98 backdrop-blur-xl flex flex-col justify-between p-8 pt-32 overflow-hidden"
          >
            {/* Top gold shadow accents */}
            <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-accent-ghost filter blur-[130px] pointer-events-none opacity-40" />

            {/* Navigation links stack with staggered presentation */}
            <div className="flex flex-col gap-6 justify-center my-auto">
              <span className="label-tracked block mb-2 opacity-60">
                {t("nav.exclusive_rituals")}
              </span>
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleNavClick(item.id)}
                  className="text-left py-2 font-serif text-4xl hover:italic hover:pl-3 transition-all duration-300 group flex items-center gap-4 text-text-primary"
                >
                  <span className="text-[10px] font-mono opacity-30 text-accent">
                    0{index + 1}
                  </span>
                  <span className={`${currentPage === item.id ? "text-accent italic font-light" : ""}`}>
                    {t(item.labelKey)}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Bottom Overlay Footer Details */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="border-t border-border-subtle pt-6 flex flex-col gap-5"
            >
              {/* Language Selector inside Drawer */}
              <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-text-muted border-b border-border-subtle/40 pb-4">
                <span>— LANGUAGE // IDIOMA:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1 border transition-all duration-300 ${
                      language === "en" ? "border-accent text-accent font-bold" : "border-border-default text-text-secondary/70"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => setLanguage("es")}
                    className={`px-3 py-1 border transition-all duration-300 ${
                      language === "es" ? "border-accent text-accent font-bold" : "border-border-default text-text-secondary/70"
                    }`}
                  >
                    ES
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsOpen(false);
                  handleNavClick("booking");
                }}
                className="w-full py-4 bg-accent hover:bg-accent-hover text-text-inverse text-xs font-mono uppercase tracking-[0.25em] flex items-center justify-center gap-2 border border-accent/20 transition-all duration-300"
              >
                <Calendar className="h-4 w-4" />
                {t("nav.reserve_chair")}
              </button>

              <div className="flex justify-between items-center text-[9px] uppercase font-mono tracking-widest text-text-muted">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-accent" /> {t("nav.location")}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-accent" /> {t("nav.hours")}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
