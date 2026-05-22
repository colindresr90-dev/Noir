import React, { useState, useEffect } from "react";
import { ServiceRitual, BarberProfile } from "../types";
import { Calendar, Clock, CheckCircle2, AlertTriangle, User, MessageSquare, Mail, Phone, ChevronRight, Sparkles, ShieldCheck, Coffee, GlassWater } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface NoirBookingProps {
  initialService?: ServiceRitual | null;
  initialBarber?: BarberProfile | null;
  onClose?: () => void;
}

const TIMESLOTS = ["10:00 AM", "11:15 AM", "12:30 PM", "2:00 PM", "3:15 PM", "4:30 PM", "5:45 PM", "7:00 PM"];

export default function NoirBooking({ initialService, initialBarber, onClose }: NoirBookingProps) {
  const { t, services, team } = useLanguage();
  const [selectedServiceId, setSelectedServiceId] = useState(initialService?.id || services[0]?.id || "");
  const [selectedBarberId, setSelectedBarberId] = useState(initialBarber?.id || team[0]?.id || "");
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

  useEffect(() => {
    if (initialService) {
      setSelectedServiceId(initialService.id);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialBarber) {
      setSelectedBarberId(initialBarber.id);
    }
  }, [initialBarber]);

  const activeService = services.find(s => s.id === selectedServiceId) || services[0];
  const activeBarber = team.find(b => b.id === selectedBarberId) || team[0];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userCredentials.name || !userCredentials.email || !userCredentials.phone) {
      setErrorStatus(t("booking.err_required"));
      return;
    }
    setErrorStatus(null);
    
    // Generate a secure custom member entry passcode (e.g., NC-8941)
    const code = `NC-${Math.floor(1000 + Math.random() * 9000)}`;
    setMemberCode(code);
    setIsConfirmed(true);
  };

  return (
    <div id="booking-container" className="max-w-4xl mx-auto bg-bg-carbon border border-border-default hover:border-border-accent rounded-none overflow-hidden shadow-lg relative transition-all duration-500 noise-overlay">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" />
      
      {!isConfirmed ? (
        <form onSubmit={handleBookingSubmit} className="p-6 sm:p-10 md:p-12 space-y-10">
          
          {/* Form Header */}
          <div className="text-center md:text-left space-y-2">
            <span className="text-[10px] font-mono tracking-[0.35em] text-accent uppercase block">
              {t("booking.engine_subtitle")}
            </span>
            <h3 className="font-serif text-3xl text-text-primary font-light italic">
              {t("booking.title_leather")}
            </h3>
            <p className="text-xs text-text-secondary max-w-xl font-sans font-light leading-relaxed">
              {t("booking.desc_engine")}
            </p>
          </div>

          {/* Form Errors */}
          {errorStatus && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-none text-red-400 text-xs flex items-center gap-3">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span className="font-sans">{errorStatus}</span>
            </div>
          )}

          {/* 01. Ritual Selection - Replaced browser select with custom glass cards list */}
          <div className="space-y-4">
            <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
              {t("booking.select_service")}
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => {
                const isSelected = selectedServiceId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedServiceId(s.id)}
                    className={`text-left p-5 rounded-none border transition-all duration-300 flex flex-col justify-between ${
                      isSelected 
                        ? "bg-bg-smoke/40 border-accent shadow-sm" 
                        : "bg-bg-void/20 border-border-subtle hover:border-border-strong hover:bg-bg-void/40"
                    }`}
                  >
                    <div className="w-full flex justify-between items-start gap-4">
                      <h4 className={`font-serif text-base transition-colors ${isSelected ? "text-accent" : "text-text-primary"}`}>
                        {s.name}
                      </h4>
                      <span className="text-xs font-mono text-accent bg-accent-ghost px-2.5 py-1 rounded-none border border-border-accent/40">
                        ${s.price}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-secondary font-sans font-light mt-3 leading-relaxed">
                      {s.description.substring(0, 120)}...
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-mono text-text-muted">
                      <Clock className="h-3.5 w-3.5 text-accent" />
                      <span>{s.duration} {t("booking.service_duration")}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Barber Selection - Replaced select dropdown with avatar cards */}
          <div className="space-y-4 pt-4 border-t border-border-subtle">
            <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
              {t("booking.select_barber")}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {team.map((b) => {
                const isSelected = selectedBarberId === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBarberId(b.id)}
                    className={`text-left p-4 rounded-none border transition-all duration-300 flex items-center gap-4 ${
                      isSelected
                        ? "bg-bg-smoke/40 border-accent shadow-sm"
                        : "bg-bg-void/20 border-border-subtle hover:border-border-strong hover:bg-bg-void/40"
                    }`}
                  >
                    <div className="h-12 w-12 rounded-none overflow-hidden border border-border-subtle flex-shrink-0">
                      <img src={b.imageUrl} alt={b.name} className="h-full w-full object-cover filter grayscale contrast-110" />
                    </div>
                    <div>
                      <h4 className={`font-serif text-sm transition-colors ${isSelected ? "text-accent" : "text-text-primary"}`}>
                        {b.name}
                      </h4>
                      <p className="text-[10px] text-text-muted font-mono uppercase mt-0.5">
                        {b.title.split(/ & | y /)[0]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03. Pick Date & Hour */}
          <div className="space-y-4 pt-4 border-t border-border-subtle">
            <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
              {t("booking.select_datetime")}
            </label>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              
              {/* Date selection input */}
              <div className="relative">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min="2026-05-23"
                  className="w-full bg-bg-void/40 border border-border-default rounded-none px-4 py-3.5 text-xs text-text-primary font-mono focus:outline-none focus:border-accent transition-colors"
                  required
                />
              </div>

              {/* Hour Grid selection */}
              <div className="md:col-span-2">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIMESLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-3 px-1 text-[10px] sm:text-xs font-mono rounded-none border transition-all duration-300 ${
                        time === slot
                          ? "bg-accent text-text-inverse border-accent shadow-sm"
                          : "bg-bg-void/20 text-text-secondary border-border-subtle hover:border-border-strong hover:text-text-primary"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* 04. Guest Contact Coordinates */}
          <div className="space-y-6 pt-4 border-t border-border-subtle">
            <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
              {t("booking.patron_details")}
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Name */}
              <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                <span className="absolute inset-y-0 left-0 flex items-center text-accent">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  placeholder={t("booking.placeholder_name")}
                  value={userCredentials.name}
                  onChange={(e) => setUserCredentials({ ...userCredentials, name: e.target.value })}
                  className="w-full bg-transparent pl-8 pr-2 py-3 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/40 focus:outline-none font-sans font-light"
                  required
                />
              </div>

              {/* Email */}
              <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                <span className="absolute inset-y-0 left-0 flex items-center text-accent">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  placeholder={t("booking.placeholder_email")}
                  value={userCredentials.email}
                  onChange={(e) => setUserCredentials({ ...userCredentials, email: e.target.value })}
                  className="w-full bg-transparent pl-8 pr-2 py-3 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/40 focus:outline-none font-sans font-light"
                  required
                />
              </div>

              {/* Phone */}
              <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
                <span className="absolute inset-y-0 left-0 flex items-center text-accent">
                  <Phone className="h-4 w-4" />
                </span>
                <input
                  type="tel"
                  placeholder={t("booking.placeholder_phone")}
                  value={userCredentials.phone}
                  onChange={(e) => setUserCredentials({ ...userCredentials, phone: e.target.value })}
                  className="w-full bg-transparent pl-8 pr-2 py-3 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/40 focus:outline-none font-sans font-light"
                  required
                />
              </div>

            </div>

            {/* Custom Notes */}
            <div className="relative border-b border-border-default focus-within:border-accent transition-colors duration-300">
              <span className="absolute top-3 left-0 text-accent">
                <MessageSquare className="h-4 w-4" />
              </span>
              <textarea
                placeholder={t("booking.placeholder_notes")}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full bg-transparent pl-8 pr-2 py-3 text-xs sm:text-sm text-text-primary placeholder:text-text-muted/40 focus:outline-none font-sans font-light resize-none"
              />
            </div>
          </div>

          {/* Cancellation Info & Submit bar */}
          <div className="pt-6 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Policy warning card */}
            <div className="flex gap-3 max-w-lg items-start text-left bg-bg-void/20 p-4 rounded-none border border-border-subtle">
              <AlertTriangle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-[9px] font-mono uppercase tracking-[0.15em] text-text-secondary leading-none">{t("booking.cancel_title")}</p>
                <p className="text-[10px] text-text-muted leading-relaxed font-sans font-light">
                  {t("booking.cancel_short_desc")}
                </p>
              </div>
            </div>

            {/* Form actions */}
            <div className="w-full md:w-auto flex items-center justify-end gap-4 shrink-0">
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3.5 bg-bg-graphite hover:bg-bg-smoke border border-border-default text-text-primary font-mono text-[10px] uppercase tracking-[0.2em] rounded-none transition-colors duration-300 cursor-pointer"
                >
                  {t("booking.cancel_btn")}
                </button>
              )}
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-text-inverse font-mono text-[11px] uppercase tracking-[0.25em] transition-all duration-300 rounded-none shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {t("booking.btn_complete")}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </form>
      ) : (
        /* Booking Confirmation State - Rebuilt as a high-end luxury digital pass ticket */
        <div className="p-8 sm:p-12 md:p-16 text-center space-y-10 flex flex-col items-center max-w-2xl mx-auto">
          
          <div className="h-14 w-14 rounded-none bg-accent-ghost border border-accent flex items-center justify-center text-accent shadow-md animate-pulse">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-mono tracking-[0.25em] text-accent uppercase block">
              {t("booking.success_authorized")}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-text-primary font-light italic">
              {t("footer.chair_awaits").replace(".", "")}, {userCredentials.name.split(" ")[0]}
            </h3>
            <div className="h-[1px] w-16 bg-border-accent mx-auto my-4" />
            <p className="text-xs text-text-secondary leading-relaxed max-w-lg font-sans font-light">
              {t("booking.success_sms_desc")} <span className="font-mono text-text-primary">{userCredentials.phone}</span>.
            </p>
          </div>

          {/* Ticket Invoice Summary Display */}
          <div className="w-full bg-bg-void/60 border border-border-accent rounded-none p-6 sm:p-8 space-y-6 text-left shadow-lg font-mono text-xs relative overflow-hidden">
            
            {/* Ticket Punch notches (Square cutouts) */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-2.5 h-6 w-3.5 bg-bg-carbon border-y border-r border-border-accent" />
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-2.5 h-6 w-3.5 bg-bg-carbon border-y border-l border-border-accent" />

            <div className="flex justify-between border-b border-border-subtle pb-3 text-[10px] text-text-muted">
              <span>{t("booking.member_passcode")}</span>
              <span className="text-accent font-semibold">{memberCode}</span>
            </div>

            <div className="space-y-3.5 text-text-secondary">
              <div className="flex justify-between gap-4">
                <span className="text-text-muted">{t("booking.receipt_ritual")}</span>
                <span className="text-text-primary font-sans font-medium text-right">{activeService.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">{t("booking.receipt_barber")}</span>
                <span className="text-text-primary font-serif italic text-right">{activeBarber.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">{t("booking.receipt_date")}</span>
                <span className="text-text-primary text-right">{date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">{t("booking.receipt_time")}</span>
                <span className="text-text-primary text-right">{time}</span>
              </div>
              <div className="flex justify-between border-t border-border-subtle pt-3.5 text-accent font-semibold">
                <span>{t("booking.receipt_value")}</span>
                <span>${activeService.price}</span>
              </div>
            </div>
          </div>

          {/* Secret Instructions */}
          <div className="text-left bg-bg-void/45 p-5 rounded-none border border-border-subtle space-y-3 w-full">
            <p className="text-[10px] font-mono text-accent uppercase tracking-wider block font-semibold">{t("booking.arrival_protocols")}</p>
            <p className="text-[11px] text-text-secondary leading-relaxed font-sans font-light">
              {t("booking.arrival_desc_1")} <span className="font-mono text-text-primary font-semibold">{memberCode}</span> {t("booking.arrival_desc_2")}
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
              className="px-6 py-3 bg-accent hover:bg-accent-hover text-text-inverse font-mono text-[10px] uppercase tracking-[0.2em] rounded-none transition-all duration-300 shadow-md cursor-pointer"
            >
              {t("booking.close_record")}
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-3 bg-bg-graphite hover:bg-bg-smoke border border-border-default text-text-secondary hover:text-text-primary font-mono text-[10px] uppercase tracking-[0.2em] rounded-none transition-all duration-300 cursor-pointer"
            >
              {t("booking.print_invitation")}
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
