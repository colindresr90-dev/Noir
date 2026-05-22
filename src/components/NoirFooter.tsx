import { Calendar, Compass, Phone, Mail, Instagram, MapPin } from "lucide-react";

interface NoirFooterProps {
  onBookClick: () => void;
}

export default function NoirFooter({ onBookClick }: NoirFooterProps) {
  return (
    <footer className="bg-[#0B0B0B] border-t border-[#231713]/40 relative text-white/70 overflow-hidden">
      
      {/* 1. FINAL CTA SECTION */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 border-b border-[#231713]/25 text-center flex flex-col items-center">
        {/* Decorative background radial light */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1D110B_0%,transparent_60%)] pointer-events-none opacity-50" />

        <div className="relative z-10 max-w-2xl space-y-6">
          <span className="text-xs font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block mb-2">
             established presence
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#E7DCCB] font-light leading-none italic">
            &ldquo;Your Chair Awaits.&rdquo;
          </h2>
          <p className="text-xs sm:text-sm text-white/50 max-w-md mx-auto leading-relaxed font-sans font-light">
            Each day we hold a maximum of twelve slots per master barber to lock in precision. Reserve your preference in under sixty seconds.
          </p>
          
          <div className="pt-4">
            <button
              onClick={onBookClick}
              className="px-10 py-5 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] font-mono text-xs uppercase tracking-[0.25em] transition-all rounded hover:shadow-[0_0_30px_rgba(138,90,60,0.2)] hover:scale-[1.03] flex items-center justify-center gap-3.5 mx-auto border border-[#8a5a3c]"
            >
              <Calendar className="h-4 w-4" />
              Reserve Your Chair
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
        
        {/* Brand identity column */}
        <div className="space-y-6">
          <div className="font-serif text-2xl tracking-[0.15em] text-[#E7DCCB] font-bold">
            NOIR <span className="text-[#8A5A3C]">&amp;</span> CO.
          </div>
          <p className="text-xs text-white/40 leading-relaxed font-sans font-light">
            A private luxury grooming parlor and gentleman’s retreat for those who appreciate that presentation is a continuous ritual, rather than an occasional necessity.
          </p>
          <div className="flex items-center gap-3.5 text-[#E7DCCB]/60">
            <a href="https://instagram.com" className="hover:text-white transition-colors" aria-label="Noir & Co Instagram">
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a href="mailto:concierge@noirandco.com" className="hover:text-white transition-colors" aria-label="Noir & Co Email">
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Hour Chart Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A5A3C] font-semibold">
            Opening Hours
          </h4>
          <div className="space-y-2 font-serif text-[#E7DCCB]/85">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>Monday — Friday</span>
              <span className="font-mono text-xs text-white/50">10am — 8pm</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>Saturday</span>
              <span className="font-mono text-xs text-white/50">9am — 6pm</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>Sunday</span>
              <span className="font-mono text-xs text-white/50">Closed for Vinyls</span>
            </div>
          </div>
        </div>

        {/* Location Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A5A3C] font-semibold">
            Parlour Headquarters
          </h4>
          <div className="space-y-3 text-xs leading-relaxed font-sans text-white/50">
            <p className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#8A5A3C] shrink-0 mt-0.5" />
              <span>
                14 Royal Row,<br />
                Mayfair, London, W1S 2TR
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#8A5A3C] shrink-0" />
              <span className="font-mono text-white/75">+44 207 81 63</span>
            </p>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A5A3C] font-semibold">
            Core Operations
          </h4>
          <ul className="space-y-2 font-mono text-[10px] uppercase tracking-wider text-white/40">
            <li>
              <a href="#rituals" className="hover:text-[#E7DCCB] transition-colors">
                The Grooming Menu
              </a>
            </li>
            <li>
              <a href="#space" className="hover:text-[#E7DCCB] transition-colors">
                Interior &amp; Ambiance
              </a>
            </li>
            <li>
              <a href="#barbers" className="hover:text-[#E7DCCB] transition-colors">
                Vetted Practitioners
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-[#E7DCCB] transition-colors">
                Portfolios View
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* 3. LEGAL & SYSTEM INFORMATION */}
      <div className="bg-black/40 py-6 border-t border-[#231713]/20 px-4 sm:px-6 lg:px-8 text-[10px] font-mono tracking-wider text-white/30 text-center sm:text-justify max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          &copy; 14 Royal Row. NOIR &amp; CO. Ltd. All rights reserved. Registered UK LLP.
        </div>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:text-white/60 transition-colors">Privacy Policy</a>
          <span>·</span>
          <a href="#terms" className="hover:text-white/60 transition-colors">Cancellation Terms</a>
          <span>·</span>
          <a href="#cookies" className="hover:text-white/60 transition-colors">Cookie Consent</a>
        </div>
      </div>

    </footer>
  );
}
