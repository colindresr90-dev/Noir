import React, { useState } from "react";
import { servicesData, teamData } from "../data/barbershopData";
import { DirectMessage, ServiceRitual, BarberProfile } from "../types";
import { Calendar, Clock, CheckCircle2, AlertTriangle, User, MessageSquare, Mail, Phone, ChevronRight } from "lucide-react";

interface NoirBookingProps {
  initialService?: ServiceRitual | null;
  initialBarber?: BarberProfile | null;
  onClose?: () => void;
}

const TIMESLOTS = ["10:00 AM", "11:15 AM", "12:30 PM", "2:00 PM", "3:15 PM", "4:30 PM", "5:45 PM", "7:00 PM"];

export default function NoirBooking({ initialService, initialBarber, onClose }: NoirBookingProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(initialService?.id || servicesData[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState(initialBarber?.id || teamData[0].id);
  const [date, setDate] = useState("2026-05-25"); // Default next-week date
  const [time, setTime] = useState(TIMESLOTS[2]); // Default 12:30 PM slot
  const [notes, setNotes] = useState("");
  const [userCredentials, setUserCredentials] = useState({
    name: "",
    email: "",
    phone: ""
  });
  
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [memberCode, setMemberCode] = useState("");

  const activeService = servicesData.find(s => s.id === selectedServiceId) || servicesData[0];
  const activeBarber = teamData.find(b => b.id === selectedBarberId) || teamData[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userCredentials.name || !userCredentials.email || !userCredentials.phone) {
      setErrorStatus("Please provide your name, professional email, and mobile contact.");
      return;
    }
    setErrorStatus(null);
    
    // Generate a secure custom member entry passcode (e.g., NC-8941)
    const code = `NC-${Math.floor(1000 + Math.random() * 9000)}`;
    setMemberCode(code);
    setIsConfirmed(true);
  };

  return (
    <div id="booking-container" className="max-w-4xl mx-auto bg-[#141414] border border-[#2B1D16]/50 rounded-xl overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#8A5A3C]" />
      
      {!isConfirmed ? (
        <form onSubmit={handleBookingSubmit} className="p-6 sm:p-8 md:p-10 space-y-8">
          
          {/* Form Header */}
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block mb-2">
              secure reservation engine
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#E7DCCB] font-light">
              Reserve Your Leather Chair
            </h3>
            <p className="text-xs text-white/50 mt-1 max-w-xl">
              Select your customized care, select a dedicated master barber, and choose your preferred hour. Walk-ins are restricted to maintain parlor atmosphere.
            </p>
          </div>

          {/* Form Errors */}
          {errorStatus && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-xs flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{errorStatus}</span>
            </div>
          )}

          {/* Step 1 & 2: Rituals & Stylist Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Service Selection */}
            <div className="space-y-3">
              <label htmlFor="service-select" className="block text-[11px] font-mono uppercase tracking-wider text-white/40">
                01 . Select Grooming Ritual
              </label>
              <select
                id="service-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded px-4 py-3 text-xs sm:text-sm text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-colors"
                required
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — ${s.price} ({s.duration} min)
                  </option>
                ))}
              </select>
              <div className="p-3 bg-[#0B0B0B]/50 border border-white/5 rounded text-[11px] text-white/50 italic leading-relaxed">
                Includes complimentary whiskey, hair clean, scale massage, and a volcanic volcanic cold-stone finish.
              </div>
            </div>

            {/* Barber Selection */}
            <div className="space-y-3">
              <label htmlFor="barber-select" className="block text-[11px] font-mono uppercase tracking-wider text-white/40">
                02 . Choose Master Barber
              </label>
              <select
                id="barber-select"
                value={selectedBarberId}
                onChange={(e) => setSelectedBarberId(e.target.value)}
                className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded px-4 py-3 text-xs sm:text-sm text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-colors"
                required
              >
                {teamData.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.title})
                  </option>
                ))}
              </select>
              <div className="p-3 bg-[#0B0B0B]/50 border border-white/5 rounded text-[11px] text-white/50 italic leading-relaxed">
                Selected specialist possesses over 6 years of heritage razor craft and facial shape profiling experience.
              </div>
            </div>

          </div>

          {/* Step 3: Date and Time slots */}
          <div className="space-y-4">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-white/40">
              03 . Pick Date &amp; Hour
            </span>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
              
              {/* Date selection input */}
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min="2026-05-23"
                  className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded px-4 py-2.5 text-xs text-[#E7DCCB] focus:outline-none focus:border-[#8A5A3C] transition-colors"
                  required
                />
              </div>

              {/* Hour Grid selection */}
              <div className="md:col-span-2">
                <div className="grid grid-cols-4 gap-2">
                  {TIMESLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 px-1 text-[10px] sm:text-xs font-mono rounded border transition-all ${
                        time === slot
                          ? "bg-[#8A5A3C] text-white border-transparent"
                          : "bg-[#0B0B0B] text-white/60 border-[#2B1D16]/40 hover:border-[#8A5A3C]/40"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Step 4: Personal coordinates details */}
          <div className="space-y-4 pt-4 border-t border-[#231713]/30">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-white/40">
              04 . Luxury Guest Contact Coordinates
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Name */}
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-[#8A5A3C]">
                  <User className="h-3.5 w-3.5" />
                </span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={userCredentials.name}
                  onChange={(e) => setUserCredentials({ ...userCredentials, name: e.target.value })}
                  className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded pl-10 pr-4 py-2.5 text-xs text-[#E7DCCB] placeholder:text-white/20 focus:outline-none focus:border-[#8A5A3C]"
                  required
                />
              </div>

              {/* Email */}
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-[#8A5A3C]">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <input
                  type="email"
                  placeholder="Professional Email"
                  value={userCredentials.email}
                  onChange={(e) => setUserCredentials({ ...userCredentials, email: e.target.value })}
                  className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded pl-10 pr-4 py-2.5 text-xs text-[#E7DCCB] placeholder:text-white/20 focus:outline-none focus:border-[#8A5A3C]"
                  required
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-[#8A5A3C]">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <input
                  type="tel"
                  placeholder="Mobile (SMS status alerts)"
                  value={userCredentials.phone}
                  onChange={(e) => setUserCredentials({ ...userCredentials, phone: e.target.value })}
                  className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded pl-10 pr-4 py-2.5 text-xs text-[#E7DCCB] placeholder:text-white/20 focus:outline-none focus:border-[#8A5A3C] || ''"
                  required
                />
              </div>

            </div>

            {/* Custom Notes */}
            <div className="relative">
              <span className="absolute top-3 left-3 text-[#8A5A3C]">
                <MessageSquare className="h-3.5 w-3.5" />
              </span>
              <textarea
                placeholder="Specific instructions, hair damage details, beverage preference, etc. (Optional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full bg-[#0B0B0B] border border-[#2B1D16]/40 rounded pl-10 pr-4 py-2.5 text-xs text-[#E7DCCB] placeholder:text-white/20 focus:outline-none focus:border-[#8A5A3C]"
              />
            </div>
          </div>

          {/* Cancellation Info & Submit bar */}
          <div className="pt-6 border-t border-[#231713]/30 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Strict Policy warning alignment */}
            <div className="flex gap-2.5 max-w-lg items-start text-left bg-black/45 p-3 rounded border border-white/5">
              <AlertTriangle className="h-4 w-4 text-[#8A5A3C] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/50 leading-none">Cancellation Directive</p>
                <p className="text-[10px] text-white/40 leading-relaxed font-sans font-light">
                  Appointments are highly restricted. We request min 24-hours notice for adjustments. Late adjustments or no-shows attract a 50% premium charge.
                </p>
              </div>
            </div>

            {/* Form submit */}
            <div className="w-full md:w-auto flex items-center justify-end gap-3 shrink-0">
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 bg-[#2B1D16]/40 hover:bg-[#2B1D16]/60 border border-[#2B1D16]/30 text-[#E7DCCB] font-mono text-[10px] uppercase tracking-widest rounded transition-colors"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3.5 bg-[#8A5A3C] hover:bg-[#a66d48] text-white font-mono text-[11px] uppercase tracking-[0.2em] transition-all rounded shadow-lg flex items-center justify-center gap-2"
              >
                Complete Reservation
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </form>
      ) : (
        /* Booking Confirmation State */
        <div className="p-8 sm:p-12 md:p-16 text-center space-y-8 flex flex-col items-center max-w-2xl mx-auto">
          
          <div className="h-16 w-16 rounded-full bg-[#8A5A3C]/10 border border-[#8A5A3C]/40 flex items-center justify-center text-[#8A5A3C] shadow-lg animate-pulse">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#8A5A3C] uppercase block">
              Reservation Authorized
            </span>
            <h3 className="font-serif text-3xl text-[#E7DCCB]">
              Your Chair Awaits, {userCredentials.name.split(" ")[0]}
            </h3>
            <div className="h-[1px] w-12 bg-[#8A5A3C] mx-auto my-4" />
            <p className="text-xs text-white/60 leading-relaxed max-w-lg font-light">
              We look forward to welcoming you to Noir &amp; Co. An SMS status confirmation has been dispatched to <span className="font-mono text-[#E7DCCB]">{userCredentials.phone}</span>.
            </p>
          </div>

          {/* Ticket Invoice Summary Display */}
          <div className="w-full bg-[#0B0B0B] border border-[#2B1D16]/60 rounded-lg p-6 space-y-4 text-left shadow-xl font-mono text-xs">
            <div className="flex justify-between border-b border-white/5 pb-2 text-[10px] text-white/40">
              <span>MEMBER PASSCODE</span>
              <span className="text-[#8A5A3C] font-semibold">{memberCode}</span>
            </div>

            <div className="space-y-2 text-[#E7DCCB]/90">
              <div className="flex justify-between">
                <span className="text-white/40">Grooming Ritual</span>
                <span>{activeService.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Master Specialist</span>
                <span>{activeBarber.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Date Assigned</span>
                <span>{date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Hour Assigned</span>
                <span>{time}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2 text-[#8A5A3C] font-semibold">
                <span>Value</span>
                <span>${activeService.price}</span>
              </div>
            </div>
          </div>

          {/* Secret Instructions */}
          <div className="text-left bg-[#141414] p-4 rounded border border-white/5 space-y-2 w-full">
            <p className="text-[10px] font-mono text-[#8A5A3C] uppercase tracking-wider block">Arrival Protocols</p>
            <p className="text-[10px] text-white/50 leading-relaxed font-sans font-light">
              Our entrance operates quietly. When visiting, bypass the main front corridor, step through the private alley courtyard on Royal Row, enter passcode <span className="font-mono text-amber-100 font-semibold">{memberCode}</span> on the keyless bronze handle, and report directly to the concierge mirror desk.
            </p>
          </div>

          {/* Dismiss buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                setIsConfirmed(false);
                setUserCredentials({ name: "", email: "", phone: "" });
                if (onClose) onClose();
              }}
              className="px-6 py-2.5 bg-[#2B1D16] hover:bg-[#8A5A3C] text-[#E7DCCB] font-mono text-[10px] uppercase tracking-widest rounded transition-colors"
            >
              Close Record
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-2.5 bg-transparent hover:bg-white/5 border border-white/10 text-white/50 hover:text-white font-mono text-[10px] uppercase tracking-widest rounded transition-colors"
            >
              Print Invitation
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
