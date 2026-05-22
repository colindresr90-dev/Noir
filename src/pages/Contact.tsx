import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Compass, Mail, Phone, MapPin, Clock, Navigation, AlertTriangle, Send, Sparkles, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Private Event Inquiry",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-28 md:pt-36 bg-[#0B0B0B] min-h-screen">
      {/* Title Header */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#8A5A3C] uppercase block mb-3">
          mayfair private reserve concierge
        </span>
        <h1 className="font-serif text-4xl sm:text-5.5xl md:text-6xl text-[#E7DCCB] font-extralight tracking-tight max-w-4xl mx-auto italic leading-none">
          Contact Concierge
        </h1>
        <div className="h-[1.5px] w-24 bg-[#8A5A3C] mx-auto mt-6 mb-4" />
        <p className="text-xs sm:text-sm text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
          Have an inquiry regarding private parlor hiring, brand collaborations, high-profile memberships, or bespoke group rituals? Forward your inquiry directly to our concierge team.
        </p>
      </section>

      {/* Main Grid: Form, Info & map */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Contact Form (Left) */}
          <div className="lg:col-span-7 bg-[#141211] border border-[#2B1D16]/40 p-8 sm:p-12 rounded-3xl relative overflow-hidden shadow-xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#8A5A3C]" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block mb-3">
              direct communication console
            </span>
            <h2 className="font-serif text-2.5xl sm:text-3.5xl text-[#E7DCCB] font-light mb-6">
              Establish Connection
            </h2>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="cnt-name" className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Full Name</label>
                    <input
                      id="cnt-name"
                      type="text"
                      placeholder="e.g. Julian Vane"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0B0B0B] border border-[#2B1D16]/50 rounded-lg px-4 py-3 text-xs text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-all"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="cnt-email" className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Professional Email</label>
                    <input
                      id="cnt-email"
                      type="email"
                      placeholder="e.g. julian@vane.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0B0B0B] border border-[#2B1D16]/50 rounded-lg px-4 py-3 text-xs text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Subject selection */}
                <div className="space-y-2">
                  <label htmlFor="cnt-subject" className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Category of inquiry</label>
                  <select
                    id="cnt-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-[#0B0B0B] border border-[#2B1D16]/50 rounded-lg px-4 py-3 text-xs text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-all"
                  >
                    <option value="Private Event Inquiry">Private Event/Parlor Hire</option>
                    <option value="Elite Membership Application">Elite Patron Membership</option>
                    <option value="Press or Editorial Inquiry">Press or Editorial collaborations</option>
                    <option value="Feedback & Concierge Help">General Concierge Assistance</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="cnt-message" className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Inquiry narrative</label>
                  <textarea
                    id="cnt-message"
                    rows={5}
                    placeholder="Provide details of your request. Our representative reviews correspondence daily."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#0B0B0B] border border-[#2B1D16]/50 rounded-lg px-4 py-3 text-xs text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-all"
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#8A5A3C] hover:bg-[#a66d48] text-[#E7DCCB] font-mono text-xs uppercase tracking-[0.25em] rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 border border-[#8A5A3C]/40"
                >
                  <Send className="h-4 w-4" />
                  Forward Inquiry
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6 flex flex-col items-center max-w-md mx-auto"
              >
                <div className="h-12 w-12 rounded-full bg-[#8A5A3C]/20 border border-[#8A5A3C] flex items-center justify-center text-[#8A5A3C]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A5A3C]">Transmission Received</span>
                  <h3 className="font-serif text-2xl text-[#E7DCCB]">Concierge Logged</h3>
                  <p className="text-xs text-white/50 leading-relaxed font-sans font-light">
                    Your request has been filed under tag <span className="font-mono text-[#E7DCCB]">#{Math.floor(100000 + Math.random() * 900000)}</span>. Respectful correspondence will follow to <span className="font-mono text-[#E7DCCB]">{formData.email}</span> within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "Private Event Inquiry", message: "" });
                  }}
                  className="px-6 py-2.5 bg-[#2B1D16] hover:bg-[#8A5A3C] text-xs font-mono uppercase tracking-widest rounded"
                >
                  Form Reset
                </button>
              </motion.div>
            )}
          </div>

          {/* Column 2: Hours, Address & Map (Right) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full">
            
            {/* Hour Coordinates Card */}
            <div className="bg-[#141211]/50 border border-[#2B1D16]/20 p-8 rounded-3xl space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#8A5A3C] block pb-2 border-b border-[#231713]/30">
                Lounge Coordinates
              </span>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="h-5 w-5 text-[#8A5A3C] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase tracking-widest">Address HQ</span>
                    <p className="text-sm text-[#E7DCCB] font-medium">Mayfair, London</p>
                    <p className="text-xs text-white/50 uppercase tracking-widest">22 Bruton Place, W1J 6NP</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock className="h-5 w-5 text-[#8A5A3C] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase tracking-widest">Studio Operating Hours</span>
                    <p className="text-sm text-[#E7DCCB]">Tuesday — Saturday</p>
                    <p className="text-xs text-[#8A5A3C] uppercase tracking-widest font-mono">10:00 AM — 08:00 PM</p>
                    <p className="text-xs text-white/40 leading-relaxed font-sans font-light mt-1">Closed Sundays, Mondays &amp; Bank Holidays</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="h-5 w-5 text-[#8A5A3C] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] font-mono text-white/40 block uppercase tracking-widest">Direct Phone Desk</span>
                    <p className="text-sm text-[#E7DCCB] font-mono">+44 (0) 20 7493 8812</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transit and Parking Guidelines */}
            <div className="bg-[#141211]/55 border border-[#2B1D16]/20 p-8 rounded-3xl space-y-3">
              <div className="flex items-center gap-2 text-white/60">
                <Navigation className="h-4 w-4 text-[#8A5A3C]" />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">Transit &amp; Valet parking</span>
              </div>
              <p className="text-xs text-white/40 leading-relaxed font-sans font-light">
                <strong>By Tube:</strong> A brief 6 minute stroll from either Green Park (Jubilee, Piccadilly &amp; Victoria) or Bond Street station (Elizabeth Line &amp; Central).<br />
                <strong>Valet Parking:</strong> Secure underground parking structures available at NCP Carrington Street or coordinates directly through Berkeley Square valet.
              </p>
            </div>

            {/* Stunning Custom Dark Minimalist Map graphic */}
            <div className="rounded-3xl border border-[#2b1d16]/30 overflow-hidden relative h-[250px] bg-[#141211] shadow-xl group">
              {/* Custom Blueprint aesthetics representation of Mayfair map */}
              <div className="absolute inset-0 noise-overlay opacity-35" />
              
              {/* Retro stylized outline representation of Berkeley Square / Bruton St street grids */}
              <svg className="absolute inset-0 w-full h-full scale-102" viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Horizontal & vertical coordinates grid */}
                <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(138,90,60,0.12)" strokeWidth="1" />
                <line x1="0" y1="130" x2="400" y2="130" stroke="rgba(138,90,60,0.18)" strokeWidth="1" />
                <line x1="0" y1="180" x2="400" y2="180" stroke="rgba(138,90,60,0.12)" strokeWidth="1" />
                
                <line x1="100" y1="0" x2="100" y2="250" stroke="rgba(138,90,60,0.15)" strokeWidth="1" />
                <line x1="280" y1="0" x2="280" y2="250" stroke="rgba(138,90,60,0.18)" strokeWidth="1" />
                <line x1="330" y1="0" x2="330" y2="250" stroke="rgba(138,90,60,0.12)" strokeWidth="1" />

                {/* Major Streets Label Texts */}
                <text x="110" y="38" fill="rgba(231,220,203,0.18)" fontSize="8" fontFamily="monospace" letterSpacing="2">BOND STREET</text>
                <text x="14" y="120" fill="rgba(231,220,203,0.18)" fontSize="8" fontFamily="monospace" letterSpacing="1.5">BRUTON PLACE</text>
                <text x="290" y="210" fill="rgba(231,220,203,0.18)" fontSize="8" fontFamily="monospace" letterSpacing="1.5">BERKELEY SQ</text>

                {/* Street block designs */}
                <rect x="0" y="0" width="90" height="110" fill="rgba(138,90,60,0.02)" stroke="rgba(138,90,60,0.06)" strokeWidth="2" />
                <rect x="110" y="0" width="160" height="110" fill="rgba(138,90,60,0.03)" stroke="rgba(138,90,60,0.08)" />
                <rect x="290" y="0" width="110" height="110" fill="rgba(138,90,60,0.01)" stroke="rgba(138,90,60,0.04)" />
                
                <rect x="0" y="140" width="95" height="110" fill="rgba(138,90,60,0.02)" stroke="rgba(138,90,60,0.06)" />
                <circle cx="200" cy="190" r="15" fill="none" stroke="rgba(138,90,60,0.15)" />
                <path d="M 185 190 L 215 190" stroke="rgba(138,90,60,0.1)" />

                {/* Location spot ping marker */}
                <circle cx="178" cy="120" r="7" fill="rgba(138,90,60,0.22)" className="animate-ping" />
                <circle cx="178" cy="120" r="4" fill="#8A5A3C" />
              </svg>

              {/* Pin metadata tag on map */}
              <div className="absolute top-[85px] left-[195px] px-3 py-1.5 bg-black border border-[#8A5A3C]/45 rounded-lg shadow-2xl flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[#8A5A3C] animate-spin" style={{ animationDuration: '8s' }} />
                <span className="text-[10px] font-mono tracking-widest text-[#E7DCCB] uppercase">NOIR &amp; CO.</span>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
