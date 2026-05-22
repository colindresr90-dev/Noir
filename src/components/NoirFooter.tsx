import { Calendar, Compass, Phone, Mail, Instagram, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface NoirFooterProps {
  onBookClick: () => void;
}

export default function NoirFooter({ onBookClick }: NoirFooterProps) {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-bg-void border-t border-border-subtle relative text-text-secondary overflow-hidden">
      
      {/* 1. FINAL CTA SECTION */}
      <div className="relative py-28 px-6 sm:px-8 lg:px-12 border-b border-border-subtle text-center flex flex-col items-center justify-center">
        {/* Cinematic film grain overlay just for footer */}
        <div className="film-grain opacity-20" />
        
        {/* Glowing background radial light */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.05)_0%,transparent_70%)] pointer-events-none opacity-80" />

        {/* Premium Floating Glass Card Frame */}
        <div className="relative max-w-4xl w-full z-10 bg-bg-carbon/40 backdrop-blur-md border border-border-subtle p-12 sm:p-20 text-center space-y-6 rounded-none shadow-lg noise-overlay overflow-hidden">
          
          {/* Subtle double border frame accent */}
          <div className="absolute inset-4 border border-accent/5 pointer-events-none rounded-none" />
          
          {/* Subtle corners highlight */}
          <div className="absolute top-0 left-0 w-24 h-24 rounded-full bg-accent-ghost/20 filter blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-24 h-24 rounded-full bg-accent-ghost/20 filter blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.35em] text-accent uppercase block">
              {t("footer.est_presence")}
            </span>
            <h2 className="font-serif text-4xl sm:text-5.5xl md:text-6.5xl text-text-primary font-extralight tracking-tight leading-none italic pb-2">
              &ldquo;{t("footer.chair_awaits")}&rdquo;
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto leading-relaxed font-sans font-light">
              {t("footer.chair_desc")}
            </p>
            
            <div className="pt-6">
              <button
                onClick={onBookClick}
                className="px-12 py-5 bg-accent hover:bg-accent-hover text-text-inverse font-mono text-xs uppercase tracking-[0.25em] transition-all duration-500 hover:shadow-accent hover:scale-[1.02] flex items-center justify-center gap-3.5 mx-auto border border-accent/30 cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                {t("footer.reserve_btn_main")}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto py-20 px-6 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm relative z-10">
        
        {/* Brand identity column */}
        <div className="space-y-6">
          <div className="font-serif text-2xl tracking-[0.15em] text-text-primary font-bold">
            NOIR <span className="text-accent">&amp;</span> CO.
          </div>
          <p className="text-xs text-text-muted leading-relaxed font-sans font-light">
            {t("footer.brand_desc")}
          </p>
          <div className="flex items-center gap-4 text-text-secondary">
            <a href="https://instagram.com" className="hover:text-accent transition-colors" aria-label="Noir & Co Instagram">
              <Instagram className="h-4.5 w-4.5 stroke-[1.5]" />
            </a>
            <a href="mailto:concierge@noirandco.com" className="hover:text-accent transition-colors" aria-label="Noir & Co Email">
              <Mail className="h-4.5 w-4.5 stroke-[1.5]" />
            </a>
          </div>
        </div>

        {/* Hour Chart Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">
            {t("footer.opening_hours")}
          </h4>
          <div className="space-y-2.5 font-serif text-text-primary/90">
            <div className="flex justify-between border-b border-border-subtle pb-1.5">
              <span>{t("footer.mon_fri")}</span>
              <span className="font-mono text-xs text-text-secondary">{language === "en" ? "10 AM — 8 PM" : "10:00 — 20:00"}</span>
            </div>
            <div className="flex justify-between border-b border-border-subtle pb-1.5">
              <span>{t("footer.sat")}</span>
              <span className="font-mono text-xs text-text-secondary">{language === "en" ? "9 AM — 6 PM" : "09:00 — 18:00"}</span>
            </div>
            <div className="flex justify-between border-b border-border-subtle pb-1.5">
              <span>{t("footer.sun")}</span>
              <span className="font-mono text-xs text-accent">{t("footer.closed_vinyls")}</span>
            </div>
          </div>
        </div>

        {/* Location Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">
            {t("footer.parlour_hq")}
          </h4>
          <div className="space-y-3.5 text-xs leading-relaxed font-sans text-text-secondary">
            <p className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              <span>
                22 Bruton Place,<br />
                Mayfair, {language === "en" ? "London" : "Londres"}, W1J 6NP
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-accent shrink-0" />
              <span className="font-mono text-text-primary">+44 (0) 20 7493 8812</span>
            </p>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">
            {t("footer.core_ops")}
          </h4>
          <ul className="space-y-2.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
            <li>
              <a href="#rituals" className="hover:text-accent transition-colors">
                {t("footer.menu_grooming")}
              </a>
            </li>
            <li>
              <a href="#space" className="hover:text-accent transition-colors">
                {t("footer.menu_ambiance")}
              </a>
            </li>
            <li>
              <a href="#barbers" className="hover:text-accent transition-colors">
                {t("footer.menu_barbers")}
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-accent transition-colors">
                {t("footer.menu_portfolios")}
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* 3. LEGAL & SYSTEM INFORMATION */}
      <div className="bg-bg-void border-t border-border-subtle py-6 px-6 sm:px-8 lg:px-12 text-[10px] font-mono tracking-wider text-text-muted text-center sm:text-justify max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
        <div>
          {t("footer.copyright")}
        </div>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:text-accent transition-colors">{t("footer.privacy")}</a>
          <span>·</span>
          <a href="#terms" className="hover:text-accent transition-colors">{t("footer.cancellation")}</a>
          <span>·</span>
          <a href="#cookies" className="hover:text-accent transition-colors">{t("footer.cookies")}</a>
        </div>
      </div>

    </footer>
  );
}

