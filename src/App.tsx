import React, { useState, useEffect } from "react";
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
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const getPageFromHash = (): string => {
  const hash = window.location.hash;
  if (!hash) return "home";
  const path = hash.replace(/^#\/?/, "");
  const validPages = ["home", "services", "team", "gallery", "about", "booking", "contact"];
  return validPages.includes(path) ? path : "home";
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>(getPageFromHash);

  // Sync state with URL hash and handle back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const currentHash = window.location.hash.replace(/^#\/?/, "");
    if (currentHash !== currentPage) {
      window.location.hash = `#/${currentPage}`;
    }
  }, [currentPage]);

  // States for selected service or barber to pass down to Booking Page/Modal
  const [selectedService, setSelectedService] = useState<ServiceRitual | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<BarberProfile | null>(null);

  // States for the immersive overlay popup dialog modal (used as a fallback / CTA)
  const [isOverlayBookingOpen, setIsOverlayBookingOpen] = useState(false);

  // 1. Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom premium slow ease
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    // Bind Lenis scroll events to ScrollTrigger update
    lenis.on("scroll", ScrollTrigger.update);

    // Set up requestAnimationFrame loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    // Bind to window for global access (e.g. within subpages if needed)
    (window as any).lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      (window as any).lenis = null;
    };
  }, []);

  // 2. Handle scroll-to-top and ScrollTrigger refreshes on page changes
  useEffect(() => {
    const lenisInstance = (window as any).lenis;
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    // Give DOM a split second to repaint, then recalculate scroll positions
    const timeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => clearTimeout(timeout);
  }, [currentPage]);

  // Utility to directly route to booking flow while assigning context states
  const triggerPageBooking = (service: ServiceRitual | null, barber: BarberProfile | null) => {
    setSelectedService(service);
    setSelectedBarber(barber);
    setCurrentPage("booking");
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
        return (
          <Gallery
            triggerBookingFlow={(service, barber) => triggerPageBooking(service, barber)}
          />
        );
      case "about":
        return <About setCurrentPage={setCurrentPage} />;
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
    <div className="min-h-screen bg-bg-void text-text-primary font-sans antialiased selection:bg-accent selection:text-text-inverse flex flex-col justify-between relative">
      {/* Cinematic Film Grain Overlay */}
      <div className="film-grain" />

      <div>
        {/* Transparent glass Navigation */}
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

        {/* Dynamic page container */}
        <main className="relative z-10">
          {renderActivePage()}
        </main>
      </div>

      {/* Luxury Brand Footer */}
      <NoirFooter onBookClick={() => triggerPageBooking(null, null)} />

      {/* Immersive Booking Dialog Modal Popups for Global CTAs */}
      {isOverlayBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-void/90 backdrop-blur-md overflow-y-auto">
          {/* Backdrop exit click */}
          <div
            className="absolute inset-0"
            onClick={() => setIsOverlayBookingOpen(false)}
          />
          
          <div className="relative w-full max-w-4xl z-10 my-8">
            {/* Close Button float */}
            <button
              onClick={() => setIsOverlayBookingOpen(false)}
              className="absolute top-4 right-4 z-20 h-9 w-9 rounded-none bg-bg-void/90 hover:bg-accent border border-border-default hover:border-accent text-text-primary hover:text-text-inverse flex items-center justify-center transition-all duration-300"
              aria-label="Dismiss Booking Popup"
            >
              <X className="h-4 w-4" />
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
          className="h-12 w-12 rounded-none bg-bg-carbon hover:bg-accent border border-border-accent text-accent hover:text-text-inverse flex items-center justify-center shadow-accent transition-all duration-300"
          aria-label="Quick Booking Button"
        >
          <Calendar className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
