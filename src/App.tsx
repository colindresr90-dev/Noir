import React, { useState } from "react";
import NoirNavbar from "./components/NoirNavbar";
import NoirFooter from "./components/NoirFooter";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import NoirBooking from "./components/NoirBooking";
import { ServiceRitual, BarberProfile } from "./types";
import { X, Calendar } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  // States for selected service or barber to pass down to Booking Page/Modal
  const [selectedService, setSelectedService] = useState<ServiceRitual | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<BarberProfile | null>(null);

  // States for the immersive overlay popup dialog modal (used as a fallback / CTA)
  const [isOverlayBookingOpen, setIsOverlayBookingOpen] = useState(false);

  // Utility to directly route to booking flow while assigning context states
  const triggerPageBooking = (service: ServiceRitual | null, barber: BarberProfile | null) => {
    setSelectedService(service);
    setSelectedBarber(barber);
    setCurrentPage("booking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Utility to launch immersive overlay modal booking popup
  const triggerOverlayBooking = (service: ServiceRitual | null, barber: BarberProfile | null) => {
    setSelectedService(service);
    setSelectedBarber(barber);
    setIsOverlayBookingOpen(true);
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home
            setCurrentPage={setCurrentPage}
            onSelectService={(service) => triggerPageBooking(service, null)}
            triggerBookingFlow={triggerPageBooking}
          />
        );
      case "services":
        return (
          <Services
            onSelectService={(service) => triggerPageBooking(service, null)}
          />
        );
      case "team":
        return (
          <Team
            onSelectBarber={(barber) => triggerPageBooking(null, barber)}
          />
        );
      case "gallery":
        return <Gallery />;
      case "about":
        return <About />;
      case "booking":
        return (
          <Booking
            initialService={selectedService}
            initialBarber={selectedBarber}
          />
        );
      case "contact":
        return <Contact />;
      default:
        return (
          <Home
            setCurrentPage={setCurrentPage}
            onSelectService={(service) => triggerPageBooking(service, null)}
            triggerBookingFlow={triggerPageBooking}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#E7DCCB] font-sans antialiased selection:bg-[#8A5A3C] selection:text-white flex flex-col justify-between">
      <div>
        {/* Transparent layout glass Navigation */}
        <NoirNavbar
          currentPage={currentPage}
          setCurrentPage={(page) => {
            setCurrentPage(page);
            // Reset preselected options if user goes to fresh booking
            if (page === "booking" && currentPage !== "booking") {
              setSelectedService(null);
              setSelectedBarber(null);
            }
          }}
          onBookClick={() => triggerOverlayBooking(null, null)}
        />

        {/* Dynamic page container (offset is managed inside pages under pt-28/36 or hero) */}
        <main className="relative z-10">
          {renderActivePage()}
        </main>
      </div>

      {/* Luxury Brand Footer continues seamlessly */}
      <NoirFooter onBookClick={() => triggerPageBooking(null, null)} />

      {/* Immersive Booking Dialog Modal Popups for Global CTAs */}
      {isOverlayBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B0B]/90 backdrop-blur-md overflow-y-auto">
          {/* Backdrop exit click */}
          <div
            className="absolute inset-0"
            onClick={() => setIsOverlayBookingOpen(false)}
          />
          
          <div className="relative w-full max-w-4xl z-10 my-8">
            {/* Close Button float */}
            <button
              onClick={() => setIsOverlayBookingOpen(false)}
              className="absolute top-4 right-4 z-20 h-9 w-9 rounded-full bg-black/75 hover:bg-[#8A5A3C] border border-white/10 text-white flex items-center justify-center transition-all"
              aria-label="Dismiss Booking Popup"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <NoirBooking
              initialService={selectedService}
              initialBarber={selectedBarber}
              onClose={() => setIsOverlayBookingOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Sticky booking floating trigger action button for responsive mobile layouts */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button
          onClick={() => triggerPageBooking(null, null)}
          className="h-14 w-14 rounded-full bg-[#8A5A3C] hover:bg-[#a66d48] border border-[#E7DCCB]/25 text-[#E7DCCB] flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
          aria-label="Quick Booking Button"
        >
          <Calendar className="h-5.5 w-5.5" />
        </button>
      </div>
    </div>
  );
}
