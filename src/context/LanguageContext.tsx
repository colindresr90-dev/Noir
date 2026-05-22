import React, { createContext, useContext, useState } from "react";
import { ServiceRitual, BarberProfile, RegularTestimonial } from "../types";
import { servicesData, teamData, testimonialsData, galleryData } from "../data/barbershopData";

type Language = "en" | "es";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  services: ServiceRitual[];
  team: BarberProfile[];
  testimonials: RegularTestimonial[];
  gallery: typeof galleryData;
  serviceImages: Record<string, { url: string; coordinates: string; notes: string; inclusions: string[] }>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simplified translation dictionary for UI elements
const uiTranslations: Record<string, Record<Language, string>> = {
  // Navbar & Layout
  "nav.home": { en: "Home", es: "Inicio" },
  "nav.services": { en: "Services", es: "Servicios" },
  "nav.barbers": { en: "Barbers", es: "Barberos" },
  "nav.gallery": { en: "Gallery", es: "Galería" },
  "nav.story": { en: "Story", es: "Historia" },
  "nav.lounge": { en: "Lounge", es: "Contacto" },
  "nav.book": { en: "Book Seat", es: "Reservar Cita" },
  "nav.exclusive_rituals": { en: "— EXCLUSIVE RITUALS", es: "— RITUALES EXCLUSIVOS" },
  "nav.reserve_chair": { en: "Reserve Chair", es: "Reservar Sillón" },
  "nav.location": { en: "Mayfair, London", es: "Mayfair, Londres" },
  "nav.hours": { en: "Tue — Sat, 10:00 — 20:00", es: "Mar — Sáb, 10:00 — 20:00" },
  
  // Footer
  "footer.tagline": { en: "A slow-motion sanctuary for hair architecture, straight-edge craftsmanship, and private reserve single-malts.", es: "Un santuario en cámara lenta para la arquitectura del cabello, la artesanía de la navaja libre y maltas únicas de reserva privada." },
  "footer.coordinates": { en: "coordinates", es: "coordenadas" },
  "footer.location": { en: "Mayfair HQ — London W1", es: "Mayfair HQ — Londres W1" },
  "footer.quick_links": { en: "quick links", es: "enlaces rápidos" },
  "footer.contact": { en: "contact details", es: "datos de contacto" },
  "footer.reserve_title": { en: "RESERVE THE CHAIR", es: "RESERVA EL SILLÓN" },
  "footer.reserve_desc": { en: "Secure a timeslot allocation with our master barbers. Walk-ins are accommodated solely on reserve availability.", es: "Asegure un espacio con nuestros barberos maestros. Las visitas sin cita previa se adaptan únicamente según disponibilidad." },
  "footer.reserve_btn": { en: "SECURE ALLOCATION", es: "ASEGURAR RESERVA" },
  "footer.est_presence": { en: "— ESTABLISHED PRESENCE", es: "— PRESENCIA ESTABLECIDA" },
  "footer.chair_awaits": { en: "Your Chair Awaits.", es: "Su Sillón Espera." },
  "footer.chair_desc": { en: "Each day we hold a maximum of twelve slots per master barber to lock in precision. Reserve your preference in under sixty seconds.", es: "Cada día reservamos un máximo de doce citas por maestro barbero para asegurar la precisión. Reserve su preferencia en menos de sesenta segundos." },
  "footer.reserve_btn_main": { en: "Reserve Your Chair", es: "Reserve su Sillón" },
  "footer.brand_desc": { en: "A private luxury grooming parlor and gentleman’s retreat for those who appreciate that presentation is a continuous ritual, rather than an occasional necessity.", es: "Un salón de cuidado personal de lujo privado y retiro de caballeros para quienes aprecian que la presentación es un ritual continuo, en lugar de una necesidad ocasional." },
  "footer.opening_hours": { en: "Opening Hours", es: "Horario de Apertura" },
  "footer.mon_fri": { en: "Monday — Friday", es: "Lunes — Viernes" },
  "footer.sat": { en: "Saturday", es: "Sábado" },
  "footer.sun": { en: "Sunday", es: "Domingo" },
  "footer.closed_vinyls": { en: "Closed for Vinyls", es: "Cerrado por Vinilos" },
  "footer.parlour_hq": { en: "Parlour Headquarters", es: "Sede de la Barbería" },
  "footer.core_ops": { en: "Core Operations", es: "Operaciones Clave" },
  "footer.menu_grooming": { en: "The Grooming Menu", es: "El Menú de Barbería" },
  "footer.menu_ambiance": { en: "Interior & Ambiance", es: "Interior y Ambiente" },
  "footer.menu_barbers": { en: "Vetted Practitioners", es: "Profesionales Verificados" },
  "footer.menu_portfolios": { en: "Portfolios View", es: "Vista de Portafolios" },
  "footer.copyright": { en: "© 22 Bruton Place. NOIR & CO. Ltd. All rights reserved. Registered UK LLP.", es: "© 22 Bruton Place. NOIR & CO. Ltd. Todos los derechos reservados. LLP registrada en el Reino Unido." },
  "footer.privacy": { en: "Privacy Policy", es: "Política de Privacidad" },
  "footer.cancellation": { en: "Cancellation Terms", es: "Términos de Cancelación" },
  "footer.cookies": { en: "Cookie Consent", es: "Consentimiento de Cookies" },
  
  // Home Page
  "home.hero_tagline": { en: "THE COGNAC & WHISKEY RESERVES · MAYFAIR W1", es: "RESERVAS DE COÑAC Y WHISKY · MAYFAIR W1" },
  "home.hero_title_1": { en: "The Best Hour", es: "La Mejor Hora" },
  "home.hero_title_2": { en: "Of Your Week.", es: "De Su Semana." },
  "home.hero_desc": { en: "A private sanctuary of restorative razor crafts, steam lavender therapy, and certified single-malt decanters. Tailored strictly for gentlemen who refuse the rush of industrial assembly lines.", es: "Un santuario privado de afeitados restauradores, terapia de vapor con lavanda y decantadores de malta certificados. Diseñado estrictamente para caballeros que rechazan la prisa de las líneas de montaje industriales." },
  "home.hero_book": { en: "Reserve A Chair", es: "Reservar un Sillón" },
  "home.hero_explore": { en: "The Ritual Menu", es: "El Menú de Rituales" },
  "home.scroll_explore": { en: "BRUTON PLACE CHAMBERS · MAYFAIR", es: "CÁMARAS DE BRUTON PLACE · MAYFAIR" },
  "home.scroll_tagline": { en: "ESTABLISHED FOR DISCRIMINATIVE GENTLEMEN", es: "ESTABLECIDO PARA CABALLEROS EXIGENTES" },
  "home.featured_title": { en: "The Ambiance & Sensory Details", es: "El Ambiente y Detalles Sensoriales" },
  "home.featured_subtitle": { en: "— THE ATMOSPHERE", es: "— EL AMBIENTE" },
  "home.featured_desc": { en: "We operate at a slower tempo. Low tungsten lighting, acoustic wood damping, vintage leather chairs, and hand-selected scent curations create a restorative sensory pause.", es: "Operamos a un ritmo más lento. Iluminación de tungsteno tenue, amortiguación acústica de madera, sillones de cuero vintage y aromas seleccionados a mano crean una pausa sensorial restauradora." },
  "home.services_title": { en: "The Sacred Rituals", es: "Los Rituales Sagrados" },
  "home.services_subtitle": { en: "— sensory restorations", es: "— restauraciones sensoriales" },
  "home.services_desc": { en: "Each session is an unhurried, custom-tailored experience featuring premium botanical infusions, single-malt wash, and cold-stone compression.", es: "Cada sesión es una experiencia sin prisas y personalizada que cuenta con infusiones botánicas de primera calidad, lavado con whisky y compresión de piedras frías." },
  "home.services_all": { en: "VIEW FULL SERVICES MENU", es: "VER MENÚ DE SERVICIOS COMPLETO" },
  "home.barbers_title": { en: "The Master Artisans", es: "Los Maestros Artesanos" },
  "home.barbers_subtitle": { en: "— structural designers", es: "— diseñadores estructurales" },
  "home.barbers_desc": { en: "Meet the structural engineers behind our chairs. Trained across London and Milan, our team treats grooming as responsive architecture.", es: "Conozca a los ingenieros estructurales detrás de nuestras sillas. Entrenados en Londres y Milán, nuestro equipo trata el arreglo personal como arquitectura responsiva." },
  "home.barbers_all": { en: "MEET THE BARBERS", es: "CONOCER A LOS BARBEROS" },
  "home.testimonials_title": { en: "The Patron Registry Logs", es: "El Registro de Clientes" },
  "home.testimonials_subtitle": { en: "— REGISTERED PATRONS", es: "— CLIENTES REGISTRADOS" },
  "home.ambiance_subtitle": { en: "— THE RETREAT", es: "— EL RETIRO" },
  "home.ambiance_title": { en: "An Unhurried Pace", es: "Un Ritmo Sin Prisa" },
  
  // Features / Philosophy Component
  "features.symphony_blade": { en: "symphony of the blade", es: "sinfonía de la navaja" },
  "features.blade_quote": { en: "We trade mechanical speed for surgical precision, carving out private moments of respite.", es: "Cambiamos velocidad mecánica por precisión quirúrgica, tallando momentos privados de descanso." },
  "features.philosophy_subtitle": { en: "— signature philosophy", es: "— filosofía de la firma" },
  "features.philosophy_title": { en: "The Ritual of Quiet Presence.", es: "El Ritual de la Presencia Tranquila." },
  "features.philosophy_p1": { en: "In an era defined by constant notifications and expedited services, the act of slowing down has become the ultimate luxury. NOIR & CO. was founded to build a physical sanctuary where time is treated with absolute reverence.", es: "En una era definida por notificaciones constantes y servicios apresurados, el acto de bajar el ritmo se ha convertido en el lujo supremo. NOIR & CO. fue fundada para construir un santuario físico donde el tiempo es tratado con absoluta reverencia." },
  "features.philosophy_p2": { en: "We do not operate on high-turnover schedules. Our master stylists limit their seats daily to guarantee a minimum of one full hour for every patron. Here, grooming is restored to its proper visual form: a deliberate, sensory ritual that recalibrates both muscle and peace of mind.", es: "No operamos con horarios de alta rotación. Nuestros estilistas maestros limitan sus sillones diariamente para garantizar un mínimo de una hora completa para cada cliente. Aquí, el cuidado personal se restaura a su forma visual adecuada: un ritual deliberado y sensorial que recalibra tanto el músculo como la paz mental." },
  "features.philosophy_quote": { en: "It is not merely about how you look when you leave our chair, but who you are when you return to the world.", es: "No se trata simplemente de cómo se ve cuando sale de nuestro sillón, sino de quién es usted cuando regresa al mundo." },
  "features.philosophy_author": { en: "— GUILD MASTER STYLIST OFFICE", es: "— OFICINA DEL MAESTRO DEL GREMIO DE ESTILO" },
  "features.aromatic_title": { en: "Aromatic Accents", es: "Aromas de Acompañamiento" },
  "features.aromatic_desc": { en: "Sandalwood, Tobacco Leaf & Warm Amber", es: "Sándalo, Hoja de Tabaco y Ámbar Cálido" },
  "features.exp_title": { en: "The Experience", es: "La Experiencia" },
  "features.exp_desc": { en: "Complimentary Cognac & Modal Jazz", es: "Coñac de Cortesía y Jazz Modal" },
  "features.reserve_btn": { en: "Reserve Your Appointment", es: "Reserve su Cita" },

  // Home Page - Quiet Dialogue Section
  "home.quiet_subtitle": { en: "— the quiet dialogue", es: "— el diálogo silencioso" },
  "home.quiet_title": { en: "Where Time is Forfeited.", es: "Donde el Tiempo se Rinde." },
  "home.quiet_desc": { en: "True premium grooming is not measured in minutes, but in depth. It is the tactical transition from the high-frequency metal of the city to the calm grain of sand-cast brass, warm steam towels infused with volcanic lavender, and the precise sweep of Japanese carbon steel blades.", es: "El verdadero cuidado personal de primera categoría no se mide en minutos, sino en profundidad. Es la transición táctica del metal de alta frecuencia de la ciudad al grano tranquilo del latón fundido en arena, toallas de vapor calientes infundidas con lavanda volcánica y el barrido preciso de las hojas de acero al carbono japonesas." },
  "home.quiet_btn": { en: "View Studio Galleries", es: "Ver Galerías de Estudio" },
  "home.quiet_details_title": { en: "Sensory Credentials", es: "Credenciales Sensoriales" },
  "home.quiet_item_1_title": { en: "Decanter Ritual", es: "Ritual del Decantador" },
  "home.quiet_item_1_desc": { en: "Complimentary rare Japanese whiskey or chilled single-malt with hand-carved ice.", es: "Whisky japonés raro de cortesía o malta única helada con hielo tallado a mano." },
  "home.quiet_item_2_title": { en: "Acoustic Warmth", es: "Calidez Acústica" },
  "home.quiet_item_2_desc": { en: "McIntosh high-end amplifiers spinning authentic vinyl jazz through vacuum tubes.", es: "Amplificadores de gama alta McIntosh reproduciendo jazz auténtico en vinilo a través de tubos de vacío." },
  "home.quiet_item_3_title": { en: "Nocturnal Serenity", es: "Serenidad Nocturna" },
  "home.quiet_item_3_desc": { en: "Intense warm-tungsten lighting layout designed specifically to prevent brain fatigue.", es: "Diseño de iluminación intensa de tungsteno cálido pensado específicamente para evitar la fatiga mental." },

  
  // Services Page
  "services.tagline": { en: "— THE SACRED CRAFT OF MASCULINE RESTORATION", es: "— EL SAGRADO OFICIO DE LA RESTAURACIÓN MASCULINA" },
  "services.title": { en: "The Curation Menu", es: "El Menú de Servicios" },
  "services.desc": { en: "Uncompromising straight razor draftsmanship, customized hair architecture, and volcanic steam treatments. Select an individual ritual below or choose a multi-hour executive curation to reclaim your headspace.", es: "Diseño de navaja sin concesiones, arquitectura del cabello personalizada y tratamientos de vapor volcánico. Seleccione un ritual individual a continuación o elija una curación ejecutiva de varias horas para recuperar su espacio mental." },
  "services.catalog": { en: "The Catalog", es: "El Catálogo" },
  "services.hair": { en: "Hair Sculpting", es: "Escultura de Cabello" },
  "services.beard": { en: "Beard Architecture", es: "Arquitectura de Barba" },
  "services.ritual": { en: "Shaving Rituals", es: "Rituales de Afeitado" },
  "services.executive": { en: "Executive Combos", es: "Combos Ejecutivos" },
  "services.spotlight": { en: "SPOTLIGHT MASTERPIECE", es: "OBRA MAESTRA DESTACADA" },
  "services.spotlight_desc": { en: "The ultimate unhurried grooming service combining hair design and beard architecting with private reserve access.", es: "El servicio definitivo sin prisas que combina el diseño del cabello y la arquitectura de la barba con acceso a reservas privadas." },
  "services.duration": { en: "MINUTES", es: "MINUTOS" },
  "services.inclusions": { en: "Sensory Inclusions", es: "Inclusiones Sensoriales" },
  "services.book_curation": { en: "BOOK CURATION", es: "RESERVAR SERVICIO" },
  "services.reserves_title": { en: "— STANDARD RESERVATION PROVISIONS", es: "— PROVISIONES ESTÁNDAR DE RESERVACIÓN" },
  "services.reserves_heading": { en: "Complimentary Reserves", es: "Reservas de Cortesía" },
  "services.reserves_1_title": { en: "Single-Malt & Roast", es: "Malta Única y Tueste" },
  "services.reserves_1_desc": { en: "All appointments include access to our complimentary single-malt decanter bar, dry vermouth tonics, or custom double-espresso blends.", es: "Todas las citas incluyen acceso a nuestra barra de decantadores de malta única, tónicos de vermut seco o mezclas personalizadas de espresso doble." },
  "services.reserves_2_title": { en: "Volcanic Double Steam", es: "Doble Vapor Volcánico" },
  "services.reserves_2_desc": { en: "Every service features pre-shave steam manipulation and dual eucalyptus oil hot towels wrapped under light compression to trigger somatic calm.", es: "Cada servicio cuenta con manipulación de vapor antes del afeitado y dos toallas calientes de aceite de eucalipto envueltas bajo una ligera compresión para inducir la calma." },
  "services.reserves_3_title": { en: "Rare Botanical Infusions", es: "Infusiones Botánicas Raras" },
  "services.reserves_3_desc": { en: "We utilize zero-shine botanical oils sourced directly from Japanese tea trees and Italian bergamot peels to lock in optimal hair structure.", es: "Utilizamos aceites botánicos sin brillo extraídos directamente de árboles de té japoneses y cáscaras de bergamota italiana para fijar una estructura capilar óptima." },
  "services.ledger_allocation": { en: "Ritual Allocation", es: "Distribución del Ritual" },
  "services.ledger_price": { en: "Price (USD)", es: "Precio (USD)" },
  "services.ledger_mins": { en: "mins allocation", es: "minutos asignados" },
  "services.ledger_reserve": { en: "— private reserve spirits complimentary", es: "— licores de reserva privada de cortesía" },
  "services.ledger_secure": { en: "SECURE RESERVATION", es: "ASEGURAR RESERVACIÓN" },
  
  // Team Page
  "team.subtitle": { en: "— GQ FEATURED BESPOKE COUTURE SHAPERS", es: "— DISEÑADORES DE ESTILO DESTACADOS POR GQ" },
  "team.title": { en: "The Artisans", es: "Los Artesanos" },
  "team.desc": { en: "Bespoke groomers who view hair and bone structure as architectural blueprints. Internationally trained, certified in traditional straight-razor geometry, and dedicated to customized sensory preservation.", es: "Barberos a medida que ven la estructura del cabello y los huesos como planos arquitectónicos. Capacitados internacionalmente, certificados en la geometría tradicional de la navaja libre y dedicados a la preservación sensorial personalizada." },
  "team.specialties": { en: "Signature Specialties", es: "Especialidades de la Firma" },
  "team.bio": { en: "BIOGRAPHY", es: "BIOGRAFÍA" },
  "team.book_barber": { en: "Book", es: "Reservar con" },
  "team.charter": { en: "— Noir & Co. Master Guild Charter (Est. 2017)", es: "— Carta del Gremio de Maestros de Noir & Co. (Est. 2017)" },
  "team.charter_quote": { en: "\"A master stylist does not cut to standard fashion plates; he styles relative to bone structure, ear set, and naturally occurring fiber whorls. True design speaks of quiet mastery.\"", es: "\"Un estilista maestro no corta según moldes de moda estándar; diseña en relación con la estructura ósea, la posición de las orejas y los remolinos de fibra naturales. El verdadero diseño habla de maestría silenciosa.\"" },
  
  // Gallery Page
  "gallery.subtitle": { en: "— EXHIBITION & GEOMETRY", es: "— EXHIBICIÓN Y GEOMETRÍA" },
  "gallery.title": { en: "Visual Notebook", es: "Cuaderno Visual" },
  "gallery.desc": { en: "An ongoing study of tactile materials, sharp geometry, and slower, editorial hospitality. Explore captures highlighting our barbers at work, premium artifacts, and sensory lounge coordinates.", es: "Un estudio continuo de materiales táctiles, geometría nítida y hospitalidad editorial más lenta. Explore capturas que destacan a nuestros barberos trabajando, artefactos premium y coordenadas del lounge sensorial." },
  "gallery.select_chamber": { en: "— SELECT CHAMBER", es: "— SELECCIONAR CÁMARA" },
  "gallery.room": { en: "Room", es: "Cámara" },
  "gallery.all_chambers": { en: "All Chambers", es: "Todas las Cámaras" },
  "gallery.lightbox_header": { en: "NOIR & CO. // BESPOKE VISUAL ARCHIVE", es: "NOIR & CO. // ARCHIVO VISUAL PERSONALIZADO" },
  "gallery.coordinates": { en: "Coordinates", es: "Coordenadas" },
  "gallery.notes": { en: "Curator's Notes", es: "Notas del Curador" },
  "gallery.artifacts": { en: "Sensory Artifacts", es: "Artefactos Sensoriales" },
  "gallery.cta_title": { en: "— EXPERIENCE THIS ATMOSPHERE", es: "— EXPERIMENTA ESTA ATMÓSFERA" },
  "gallery.cta_desc": { en: "Book this specific service and secure an allocation slot with our master stylists.", es: "Reserve este servicio específico y asegure un espacio de cita con nuestros estilistas maestros." },
  "gallery.cta_btn": { en: "SECURE ALLOCATION", es: "ASEGURAR RESERVA" },
  
  // Story (About) Page
  "about.subtitle": { en: "— ESTABLISHED IN MAYFAIR, LDN", es: "— ESTABLECIDO EN MAYFAIR, LONDRES" },
  "about.title": { en: "Confidence, Quiet Luxury, Organic Calm.", es: "Confianza, Lujo Silencioso, Calma Orgánica." },
  "about.desc": { en: "Noir & Co. was born from a simple grievance: the erosion of slow hospitality. As commercial barbershops turned into rapid, loud, assembly-line shops churning out cookie-cutter templates, we chose the reverse. We designed a private sanctuary built around absolute presence.", es: "Noir & Co. nació de una queja simple: la erosión de la hospitalidad sin prisas. A medida que las barberías comerciales se convirtieron en salones rápidos, ruidosos y en serie que producían plantillas genéricas, elegimos lo contrario. Diseñamos un santuario privado construido en torno a la presencia absoluta." },
  "about.flagship_title": { en: "Mayfair Flagship", es: "Sede de Mayfair" },
  "about.flagship_quote": { en: "\"Unlocking the restorative power of precision grooming is an art requiring silence and deliberation.\"", es: "\"Desbloquear el poder restaurador del cuidado personal de precisión es un arte que requiere silencio y deliberación.\"" },
  "about.n1_num": { en: "01 — THE COGNAC & WHISKEY RESERVES", es: "01 — LAS RESERVAS DE COÑAC Y WHISKY" },
  "about.n1_title": { en: "An Unhurried Welcome", es: "Una Bienvenida Sin Prisa" },
  "about.n1_desc": { en: "We believe the ritual begins the moment you step off the Bruton Place cobbles. Rather than waiting in a crowded anteroom, you are ushered to our leather conservatory. There, you enjoy curated vintage single-malt decanters, organic hand-ground espressos, or local cold tonics entirely on the house.", es: "Creemos que el ritual comienza en el momento en que sales de los adoquines de Bruton Place. En lugar de esperar en una sala concurrida, se le acompaña a nuestro invernadero de cuero. Allí disfrutará de decantadores de malta única vintage seleccionados, espressos orgánicos molidos a mano o tónicos fríos locales de cortesía." },
  "about.n2_num": { en: "02 — PHYSIOLOGICAL RESTORATION", es: "02 — RESTAURACIÓN FISIOLÓGICA" },
  "about.n2_title": { en: "Hot Toweling and Vagus Calm", es: "Toallas Calientes y Calma del Vago" },
  "about.n2_desc": { en: "Our signature straight razor passes are always preceded by two cycles of essential lavender and eucalyptus steam toweling. This isn't merely to soften hair whiskers; it provides a direct signal to your parasympathetic system. When combined with our cold-stone facial massage, the heart rate slows, skin irritation vanishes, and deeper focus returns.", es: "Nuestras pasadas de navaja libre distintivas siempre van precedidas de dos ciclos de toallas de vapor con aceites esenciales de lavanda y eucalipto. Esto no es solo para suavizar el vello facial; proporciona una señal directa a su sistema parasimpático. Combinado con nuestro masaje facial con piedras frías, el ritmo cardíaco se reduce, la irritación de la piel desaparece y retorna un enfoque más profundo." },
  "about.n3_num": { en: "03 — ARCHITECTURAL SYMMETRY", es: "03 — SIMETRÍA ARQUITECTÓNICA" },
  "about.n3_title": { en: "No Quick Clippers. Ever.", es: "Sin Máquinas Rápidas. Nunca." },
  "about.n3_desc": { en: "Our stylists work with premium carbon scissor shears and weighted solid straight edges. We refuse the generic speed of buzzing mechanical hums. This results in a hair perimeter that grows out naturally and seamlessly, maintaining its elegant structural silhouette weeks after your visit.", es: "Nuestros estilistas trabajan con tijeras de carbono premium y navajas libres sólidas y equilibradas. Rechazamos la velocidad genérica de los zumbidos mecánicos. Esto da como resultado un contorno de cabello que crece de forma natural y fluida, manteniendo su silueta estructural elegante semanas después de su visita." },
  "about.code_subtitle": { en: "— OUR UNDERLYING CODE", es: "— NUESTRO CÓDIGO SUBYACENTE" },
  "about.code_title": { en: "Crafted Conventions", es: "Convenciones Elaboradas" },
  "about.v1_num": { en: "I. SILENT SESSIONS WELCOME", es: "I. SESIONES SILENCIOSAS BIENVENIDAS" },
  "about.v1_title": { en: "Quiet Respite", es: "Respiro Tranquilo" },
  "about.v1_desc": { en: "Upon booking or arriving, patrons can request a \"Silent Session.\" Your stylist will coordinate the service with maximum focus and zero conversational obligations, allowing you to read or think in deep peace.", es: "Al reservar o llegar, los clientes pueden solicitar una \"Sesión Silenciosa\". Su estilista coordinará el servicio con el máximo enfoque y cero obligaciones de conversación, permitiéndole leer o pensar en profunda paz." },
  "about.v2_num": { en: "II. EXQUISITE CURATED AUDIO", es: "II. AUDIO EXQUISITO CURADO" },
  "about.v2_title": { en: "Ambiance over Noise", es: "Ambiente sobre Ruido" },
  "about.v2_desc": { en: "We design our acoustic layout with the same scrutiny as our cutting shears. Expect beautiful modal jazz, classic warm blues recordings, and atmospheric ambient echoes played through custom tube preamp speakers.", es: "Diseñamos nuestra distribución acústica con el mismo escrutinio que nuestras tijeras de corte. Espere hermoso jazz modal, grabaciones clásicas de blues cálido y ecos ambientales atmosféricos reproducidos a través de altavoces de preamplificador de tubos personalizados." },
  "about.v3_num": { en: "III. RIGOROUS PURITY", es: "III. PUREZA RIGUROSA" },
  "about.v3_title": { en: "Artisanal Aromas", es: "Aromas Artesanales" },
  "about.v3_desc": { en: "All skincare preps, styling waxes, and cleaning clays are derived from organic botanical structures. Free of parabens, synthetic sulphates, or intrusive artificial perfumes — we formulate using clean amber sandalwood and natural tobacco.", es: "Todos los preparados para la piel, ceras de peinado y arcillas limpiadoras se derivan de estructuras botánicas orgánicas. Libres de parabenos, sulfatos sintéticos o perfumes artificiales intrusivos: formulamos utilizando sándalo ámbar limpio y tabaco natural." },
  "about.recalibrate_title": { en: "Ready to Recalibrate?", es: "¿Listo para Recalibrar?" },
  "about.recalibrate_desc": { en: "Step away from high-turnover shops and discover premium, customized grooming. We reserve slots intentionally to ensure supreme unhurried focus.", es: "Aléjese de las barberías de alta rotación y descubra un cuidado personal premium y personalizado. Reservamos espacios intencionalmente para garantizar un enfoque supremo sin prisas." },
  "about.recalibrate_btn": { en: "Book An Appointment", es: "Reservar una Cita" },
  
  // Contact (Lounge) Page
  "contact.subtitle": { en: "— THE COORDINATES", es: "— LAS COORDENADAS" },
  "contact.title": { en: "The Lounge Chambers", es: "Las Salas de Estancia" },
  "contact.desc": { en: "We are situated in the heart of London. Walk-ins are accommodated strictly on reserve availability. We recommend joining our active registry slots below.", es: "Estamos ubicados en el corazón de Londres. Las visitas sin cita se acomodan estrictamente según disponibilidad de reservas. Recomendamos unirse a nuestros espacios de registro activo." },
  "contact.details_title": { en: "Lounge Registry Details", es: "Detalles del Registro del Lounge" },
  "contact.visit_title": { en: "VISIT OUR HQ", es: "VISITE NUESTRAS OFICINAS" },
  "contact.visit_desc": { en: "18 Bruton Place, Mayfair, London W1J 6LY / United Kingdom", es: "18 Bruton Place, Mayfair, Londres W1J 6LY / Reino Unido" },
  "contact.phone_title": { en: "TELEPHONE ENQUIRIES", es: "CONSULTAS TELEFÓNICAS" },
  "contact.email_title": { en: "SECURE REGISTRY MAIL", es: "CORREO DE REGISTRO SEGURO" },
  "contact.hours_title": { en: "ALLOCATION HOURS", es: "HORARIOS DE CITA" },
  "contact.hours_weekdays": { en: "Tuesday — Friday: 10:00 — 20:00", es: "Martes — Viernes: 10:00 — 20:00" },
  "contact.hours_saturday": { en: "Saturday: 09:00 — 18:00", es: "Sábado: 09:00 — 18:00" },
  "contact.hours_sunday": { en: "Sunday & Monday: Closed (Sanctuary offline)", es: "Domingo y Lunes: Cerrado (Santuario fuera de línea)" },
  "contact.console_tag": { en: "direct communication console", es: "consola de comunicación directa" },
  "contact.establish": { en: "Establish Connection", es: "Establecer Conexión" },
  "contact.full_name": { en: "Full Name", es: "Nombre Completo" },
  "contact.placeholder_name": { en: "e.g. Julian Vane", es: "ej. Julián Vane" },
  "contact.prof_email": { en: "Professional Email", es: "Correo Profesional" },
  "contact.placeholder_email": { en: "e.g. julian@vane.com", es: "ej. julian@vane.com" },
  "contact.inquiry_category": { en: "Category of inquiry", es: "Categoría de la consulta" },
  "contact.opt_events": { en: "Private Event/Parlor Hire", es: "Evento Privado / Alquiler del Salón" },
  "contact.opt_membership": { en: "Elite Patron Membership", es: "Membresía de Cliente Élite" },
  "contact.opt_press": { en: "Press or Editorial Inquiry", es: "Prensa o Colaboración Editorial" },
  "contact.opt_general": { en: "Feedback & Concierge Help", es: "Asistencia General de Conserjería" },
  "contact.narrative": { en: "Inquiry narrative", es: "Narrativa de la consulta" },
  "contact.placeholder_msg": { en: "Provide details of your request. Our representative reviews correspondence daily.", es: "Proporcione detalles de su solicitud. Nuestro representante revisa la correspondencia diariamente." },
  "contact.submit": { en: "Forward Inquiry", es: "Enviar Consulta" },
  "contact.success_tag": { en: "Transmission Received", es: "Transmisión Recibida" },
  "contact.success_title": { en: "Concierge Logged", es: "Registro en Conserjería" },
  "contact.success_desc": { en: "Your request has been logged. Respectful correspondence will follow within 24 hours.", es: "Su solicitud ha sido registrada. Se enviará una respuesta respetuosa en un plazo de 24 horas." },
  "contact.reset": { en: "Form Reset", es: "Restablecer Formulario" },
  "contact.valet_title": { en: "Transit & Valet parking", es: "Tránsito y Estacionamiento con Valet" },
  "contact.valet_desc_en": { en: "By Tube: A brief 6 minute stroll from either Green Park (Jubilee, Piccadilly & Victoria) or Bond Street station (Elizabeth Line & Central).\nValet Parking: Secure underground parking structures available at NCP Carrington Street or coordinates directly through Berkeley Square valet.", es: "En Metro: Un breve paseo de 6 minutos desde la estación Green Park (Jubilee, Piccadilly y Victoria) o Bond Street (Elizabeth Line y Central).\nEstacionamiento con Valet: Estructuras de estacionamiento subterráneo seguras disponibles en NCP Carrington Street o coordinadas directamente a través del valet de Berkeley Square." },
  
  // Booking Page / Components
  "booking.subtitle": { en: "— SECURE AN ALLOCATION SLOT", es: "— ASEGURE UN ESPACIO DE RESERVA" },
  "booking.title": { en: "Lounge Booking Desk", es: "Mesa de Reservas del Lounge" },
  "booking.desc": { en: "Select a custom-tailored ritual and pair with one of our master artisans. Your reservation guarantees an unhurried, single-patron allocation.", es: "Seleccione un ritual personalizado y acompáñelo con uno de nuestros maestros artesanos. Su reservación garantiza un espacio sin prisas para un solo cliente." },
  "booking.select_service": { en: "01 / Select Service Ritual", es: "01 / Seleccionar Ritual de Servicio" },
  "booking.select_barber": { en: "02 / Select Master Barber", es: "02 / Seleccionar Barbero Maestro" },
  "booking.select_datetime": { en: "03 / Allocation Date & Time", es: "03 / Fecha y Hora de la Cita" },
  "booking.select_time": { en: "Select Time", es: "Seleccionar Hora" },
  "booking.patron_details": { en: "04 / Patron Registry Details", es: "04 / Detalles del Registro del Cliente" },
  "booking.placeholder_name": { en: "Full Name / Patron Identifier", es: "Nombre Completo / Identificador del Cliente" },
  "booking.placeholder_email": { en: "Registry Secure Email", es: "Correo Seguro de Registro" },
  "booking.placeholder_phone": { en: "Secure Contact Number", es: "Número de Contacto Seguro" },
  "booking.placeholder_notes": { en: "Special Curator Notes (Allergies, whiskey preferences, silent session request)", es: "Notas especiales del curador (Alergias, preferencias de whisky, solicitud de sesión silenciosa)" },
  "booking.btn_complete": { en: "COMPLETE SECURE RESERVATION", es: "COMPLETAR RESERVACIÓN SEGURA" },
  "booking.success_title": { en: "ALLOCATION SECURED", es: "RESERVACIÓN ASEGURADA" },
  "booking.success_desc": { en: "Your reservation has been logged into our private vault. A secure confirmation summary has been dispatched to your email address.", es: "Su reservación ha sido registrada en nuestra bóveda privada. Se ha enviado un resumen de confirmación seguro a su dirección de correo electrónico." },
  "booking.success_btn": { en: "RETURN TO HOME", es: "VOLVER AL INICIO" },
  "booking.service_duration": { en: "min", es: "min" },
  "booking.any_barber": { en: "Any Available Master Barber", es: "Cualquier Barbero Maestro Disponible" },
  "booking.any_barber_desc": { en: "We will allocate the most suitable artisan for your selected ritual.", es: "Asignaremos el artesano más adecuado para el ritual seleccionado." },
  
  "booking.patron_expectations": { en: "Patron Expectations", es: "Expectativas del Cliente" },
  "booking.patron_expectations_desc": { en: "To preserve the serene, quiet atmosphere of our grooming salon, we request that guests arrive roughly 10 minutes prior to their assigned hour. This permits adequate time to secure parking and enjoy our complimentary single-malt pour or double espresso in the walnut conservatory lounge.", es: "Para preservar la atmósfera serena y tranquila de nuestro salón de cuidado personal, solicitamos que los huéspedes lleguen aproximadamente 10 minutos antes de su hora asignada. Esto permite el tiempo suficiente para asegurar el estacionamiento y disfrutar de nuestro trago de malta única o espresso doble de cortesía en el salón invernadero de nogal." },
  "booking.expectation_refreshment": { en: "Complimentary Host Refreshment bar", es: "Bar de refrigerios de cortesía del anfitrión" },
  "booking.expectation_booths": { en: "Private curtain-drawn booths available", es: "Cabinas privadas con cortinas disponibles" },
  "booking.expectation_privacy": { en: "Guaranteed single-chair privacy", es: "Privacidad garantizada de un solo sillón" },
  "booking.cancellation_directive": { en: "Cancellation Directive", es: "Directiva de Cancelación" },
  "booking.cancellation_desc": { en: "Each grooming session requires substantial setup, customized material formulations, and exclusive master barber blocks. Because we restrict high-turnover schedules, short notice cancellations create massive scheduling friction.", es: "Cada sesión de cuidado personal requiere una preparación sustancial, formulaciones de materiales personalizadas y bloques exclusivos de barberos maestros. Debido a que restringimos los horarios de alta rotación, las cancelaciones con poco aviso crean una enorme fricción en la programación." },
  "booking.policy_title": { en: "The 24-Hour Policy", es: "La Política de 24 Horas" },
  "booking.policy_desc": { en: "Cancellations or reservation adjustments proposed within 24 hours of your slot will trigger a 50% premium holding fee. No-shows on the date of reservation are charged full rate. We thank you for respecting the dedicated time of our artisans.", es: "Las cancelaciones o ajustes de reserva propuestos dentro de las 24 horas de su espacio activarán una tarifa de retención premium del 50%. Las inasistencias en la fecha de la reservación se cobrarán a tarifa completa. Le agradecemos por respetar el tiempo dedicado de nuestros artesanos." },
  
  "booking.faq_title": { en: "Frequently Answered", es: "Preguntas Frecuentes" },
  "booking.faq.q1": { en: "Are walk-ins accommodated at the studio?", es: "¿Se aceptan clientes sin cita previa en el estudio?" },
  "booking.faq.a1": { en: "No. To maintain our quiet, atmospheric lounge standard and guarantee absolute unhurried focus for each guest, we operate strictly by appointment. All sessions must be coordinated in advance through this portal.", es: "No. Para mantener nuestro estándar de salón tranquilo y atmosférico y garantizar un enfoque absoluto y sin prisas para cada huésped, operamos estrictamente con cita previa. Todas las sesiones deben coordinarse con anticipación a través de este portal." },
  "booking.faq.q2": { en: "What does the complimentary bar include?", es: "¿Qué incluye el bar de cortesía?" },
  "booking.faq.a2": { en: "Every appointment includes complimentary access to our Single-Malt Reserve shelf. This features highly rated Speyside and Islay single-malts, dry botanical vermouths, artisanal local beers, and organic double-shot espressos curated by our espresso bar.", es: "Cada cita incluye acceso de cortesía a nuestro estante de Reserva de Malta Única. Este cuenta con maltas únicas de Speyside e Islay altamente valoradas, vermuts botánicos secos, cervezas locales artesanales y espressos orgánicos de doble carga curados por nuestra barra de espresso." },
  "booking.faq.q3": { en: "What is a 'Silent Session' and how do I request it?", es: "¿Qué es una 'Sesión Silenciosa' y cómo la solicito?" },
  "booking.faq.a3": { en: "A silent session is for patrons who wish to enjoy their rest without conversational obligation. You can specify this preference in the guest coordinates notes at the bottom of the form. Your stylist will perform the entire haircut or shave in absolute silence.", es: "Una sesión silenciosa es para los clientes que desean disfrutar de su descanso sin obligaciones de conversación. Puede especificar esta preferencia en las notas de coordenadas del huésped en la parte inferior del formulario. Su estilista realizará todo el corte de cabello o afeitado en absoluto silencio." },
  "booking.faq.q4": { en: "Can I adjust or cancel my existing booking?", es: "¿Puedo ajustar o cancelar mi reserva existente?" },
  "booking.faq.a4": { en: "Yes, you can modify details up to 24 hours prior to your scheduled hour without penalty. Within 24 hours, adjustments attract a 50% reservation release premium to reimburse the stylist's reserved time block.", es: "Sí, puede modificar los detalles hasta 24 horas antes de su hora programada sin penalización. Dentro de las 24 horas, los ajustes conllevan una prima de liberación de reserva del 50% para reembolsar el bloque de tiempo reservado del estilista." },

  "booking.err_required": { en: "Please provide your full name, email address, and mobile number.", es: "Por favor, proporcione su nombre completo, dirección de correo electrónico y número de móvil." },
  "booking.engine_subtitle": { en: "— SECURE RESERVATION ENGINE", es: "— MOTOR DE RESERVAS SEGURO" },
  "booking.title_leather": { en: "Reserve Your Leather Chair", es: "Reserve su Sillón de Cuero" },
  "booking.desc_engine": { en: "Select your customized care, select a dedicated master barber, and choose your preferred hour. Walk-ins are strictly restricted to maintain a quiet parlor atmosphere.", es: "Seleccione su cuidado personalizado, elija un barbero maestro dedicado y escoja su hora preferida. Las visitas sin cita previa están estrictamente restringidas para mantener un ambiente de salón tranquilo." },
  "booking.cancel_title": { en: "Cancellation Directive", es: "Directiva de Cancelación" },
  "booking.cancel_short_desc": { en: "Appointments are highly restricted. We request 24 hours notice for any rescheduling. Cancellations within 24 hours or no-shows attract a 50% premium holding fee.", es: "Las citas son muy restringidas. Solicitamos 24 horas de anticipación para cualquier reprogramación. Las cancelaciones dentro de las 24 horas o las inasistencias conllevan una tarifa de retención premium del 50%." },
  "booking.cancel_btn": { en: "Cancel", es: "Cancelar" },
  "booking.success_authorized": { en: "— RESERVATION AUTHORIZED", es: "— RESERVACIÓN AUTORIZADA" },
  "booking.success_sms_desc": { en: "We look forward to welcoming you to Noir & Co. An SMS status confirmation and directions map has been dispatched to", es: "Esperamos darle la bienvenida a Noir & Co. Se ha enviado una confirmación de estado por SMS y un mapa de indicaciones a" },
  "booking.member_passcode": { en: "MEMBER PASSCODE", es: "CÓDIGO DE MIEMBRO" },
  "booking.receipt_ritual": { en: "Grooming Ritual", es: "Ritual de Afeitado/Corte" },
  "booking.receipt_barber": { en: "Master Specialist", es: "Especialista Maestro" },
  "booking.receipt_date": { en: "Date Assigned", es: "Fecha Asignada" },
  "booking.receipt_time": { en: "Hour Assigned", es: "Hora Asignada" },
  "booking.receipt_value": { en: "Value", es: "Valor" },
  "booking.arrival_protocols": { en: "Arrival Protocols", es: "Protocolos de Llegada" },
  "booking.arrival_desc_1": { en: "Our entrance operates quietly. When visiting, bypass the main front corridor, step through the private alley courtyard on Royal Row, enter passcode", es: "Nuestra entrada opera silenciosamente. Al visitarnos, evite el pasillo frontal principal, camine por el patio del callejón privado en Royal Row, ingrese el código de acceso" },
  "booking.arrival_desc_2": { en: "on the keyless bronze handle, and report directly to the concierge mirror desk.", es: "en la manija de bronce digital y repórtese directamente en el mostrador del espejo de conserjería." },
  "booking.close_record": { en: "Close Record", es: "Cerrar Registro" },
  "booking.print_invitation": { en: "Print Invitation", es: "Imprimir Invitación" }
};

// Localized Mock Data Dictionaries
const localizedServices: Record<Language, Record<string, Partial<ServiceRitual>>> = {
  en: {},
  es: {
    "sig-cut": {
      name: "El Corte Distintivo",
      description: "Nuestro servicio insignia. Corte de diseño con consulta completa adaptado a la estructura de su cabeza y patrón de crecimiento del cabello. Incluye lavado con malta única, afeitado de cuello con espuma caliente exclusivo, masaje de cuello con aceite y un acabado de compresa de piedra fría personalizada."
    },
    "executive-refresh": {
      name: "Renovación Ejecutiva y Terapia de Cuero Cabelludo",
      description: "Limpieza aclaradora profunda que utiliza una fórmula de carbón botánico japonés importado. Manipulación revitalizante del cuero cabelludo con árbol de té, seguida de un corte preciso, acabado estilizado y una mascarilla mineral infundida con vapor."
    },
    "beard-sculpting": {
      name: "Escultura de Barba y Navaja Libre",
      description: "Perfilado arquitectónico detallado de la barba utilizando puntos de equilibrio visual. Definición de bordes con vapor aromático pre-afeitado de lujo, líneas de mejilla con navaja libre, triple toalla caliente e infusión de aceite botánico."
    },
    "hot-towel-shave": {
      name: "El Afeitado Real con Toalla Caliente",
      description: "Un antiguo ritual de afeitado húmedo de varios pasos. Crema protectora pre-afeitado, aceites esenciales orgánicos cálidos, espuma rica y tibia batida artesanalmente, dos pasadas de navaja libre, seguidas de un cierre de poros con toalla helada y bálsamo de colonia."
    },
    "house-combo": {
      name: "El Combo Ritual de Noir & Co.",
      description: "La experiencia definitiva sin prisas. Consiste en nuestro Corte Distintivo completo combinado con la Escultura de Barba y Navaja Libre. Acompañado de una copa de whisky de malta única vintage o espresso artesanal de la reserva privada."
    },
    "grey-blending": {
      name: "Tono Sutil y Difuminado de Canas",
      description: "Un tratamiento de difusión de color demi-permanente ultra natural para suavizar suavemente las canas de alto contraste. Cero calidez, cero líneas de demarcación: se desvanece discretamente en cuatro semanas."
    }
  }
};

const localizedTeam: Record<Language, Record<string, Partial<BarberProfile>>> = {
  en: {},
  es: {
    "julian-reed": {
      title: "Fundador y Director Creativo",
      experience: "14 Años detrás de la silla",
      specialties: ["Cortes Clásicos a Medida", "Diseño de Cabello Ejecutivo", "Rituales de Afeitado con Coñac"],
      bio: "Entrenado en Londres y Milán, Julian conceptualizó Noir & Co. para eliminar la cultura de los salones de alta rotación. Él trata el cabello como arquitectura responsiva, enfatizando la textura orgánica y la geometría del perímetro personalizado."
    },
    "marcus-thorne": {
      title: "Maestro Escultor",
      experience: "9 Años detrás de la silla",
      specialties: ["Micro-Arquitectura de Barba", "Afeitados a Navaja Libre", "Difuminados de Textura"],
      bio: "Marcus es experto en afeitados húmedos tradicionales y restauración de barba estructural. Su estricta atención a la alineación facial simétrica lo convierte en el especialista preferido de los caballeros más exigentes de Londres."
    },
    "damon-sterling": {
      title: "Estilista Senior",
      experience: "7 Años detrás de la silla",
      specialties: ["Difuminados de Precisión", "Maestría en Tijera", "Peinados con Secado Voluminizador"],
      bio: "Un innovador del estilo moderno, Damon se especializa en transiciones impecables y texturas de alto rendimiento. Traduce las tendencias editoriales de pasarela en siluetas limpias y ultra nítidas para el día a día."
    }
  }
};

const localizedTestimonials: Record<Language, Record<string, Partial<RegularTestimonial>>> = {
  en: {},
  es: {
    "testimonial-1": {
      quote: "Noir & Co. es un santuario. No solo voy allí por un corte de cabello; voy para relajarme. El corte distintivo se siente como una obra de arte, y la selección de whisky no tiene rival.",
      role: "Socio de Capital Privado",
      service: "El Corte Distintivo"
    },
    "testimonial-2": {
      quote: "Marcus esculpe mi barba con precisión quirúrgica. La atmósfera es silenciosa, con poca luz e increíblemente premium. Fácilmente la mejor hora de toda mi semana.",
      role: "Cirujano Cardiotorácico",
      service: "Escultura de Barba"
    },
    "testimonial-3": {
      quote: "Increíble atención al detalle. Sin postes de barbería cursis ni música pop ruidosa. Solo jazz fenomenal, aroma exquisito y un filo de navaja que se mantiene nítido durante semanas.",
      role: "Diseñador y Asesor de Sastrería",
      service: "El Combo Ritual de Noir & Co."
    },
    "testimonial-4": {
      quote: "Una magnífica combinación del lujo de Soho House y la artesanía del viejo mundo. Julian comprende los detalles sutiles de estilo que elevan toda tu apariencia.",
      role: "Director de Arquitectura",
      service: "El Afeitado Real con Toalla Caliente"
    }
  }
};

const localizedGallery: Record<Language, Record<string, { title: string; tag: string }>> = {
  en: {},
  es: {
    "gal-1": { title: "El Arte de las Tijeras Guiadas a Mano", tag: "Difuminados y Recortes" },
    "gal-2": { title: "Microingeniería de Navaja Libre", tag: "Rituales de Afeitado" },
    "gal-3": { title: "Reserva de Decantador del Lounge Privado", tag: "El Ambiente" },
    "gal-4": { title: "Relajación con Vapor y Toalla Caliente", tag: "Aromas de Spa" },
    "gal-5": { title: "Lounge del Patio de Entrada Privado", tag: "El Espacio" },
    "gal-6": { title: "Curaciones de Aromas: Oud y Cuero de Tabaco", tag: "Detalles Sensoriales" }
  }
};

// Localized Service Visual Metadata
const localizedServiceImages: Record<Language, Record<string, { url: string; coordinates: string; notes: string; inclusions: string[] }>> = {
  en: {
    "sig-cut": {
      url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / STATION 01",
      notes: "Tungsten lighting, single-malt wash, hot-lather shave finish.",
      inclusions: ["Hair architecture consultation", "Whiskey-infused wash", "Straight-razor neck line clean", "Cold-stone compress"]
    },
    "executive-refresh": {
      url: "/Scent Curations Oud Tobacco Leather.png",
      coordinates: "51.5074° N, 0.1278° W / SPA SUITE",
      notes: "Botanical active steam massage, double charcoal shampoo wash.",
      inclusions: ["Japanese botanical clarify", "Revitalizing scalp manipulation", "Precise fringe & crown trim", "Eucalyptus steam compression"]
    },
    "beard-sculpting": {
      url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / STATION 02",
      notes: "Straight-razor edge lining, warm sandalwood oil lock-in.",
      inclusions: ["Architectural shape design", "Triple warm toweling", "Sandalwood pre-shave lather", "Botanical skin hydration"]
    },
    "hot-towel-shave": {
      url: "/Hot Towel Steam Relaxation.png",
      coordinates: "51.5074° N, 0.1278° W / RITUAL CHAIR",
      notes: "Wet shave dual straight-razor pass, ice-towel pores close.",
      inclusions: ["Aromatic oil pre-shave layer", "Artisan warm-whipped foam", "Double straight-razor glide", "Cologne-balm soothing skin block"]
    },
    "house-combo": {
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / THE LOUNGE",
      notes: "The Signature Cut paired with Beard Sculpting. Double decanter access.",
      inclusions: ["Signature Cut ritual", "Beard Sculpting & straight razor", "Decanter single-malt reserve access", "Full-treatment aromatic oil finish"]
    },
    "grey-blending": {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / COLOR CHAIR",
      notes: "Grave tone diffusing, natural matte texture.",
      inclusions: ["Custom tone consultation", "Zero-warmth blending application", "Conditioning post-wash mask", "Faded out discreetly in 4 weeks"]
    }
  },
  es: {
    "sig-cut": {
      url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / ESTACIÓN 01",
      notes: "Iluminación de tungsteno, lavado con malta única, acabado de afeitado con espuma caliente.",
      inclusions: ["Consulta de arquitectura del cabello", "Lavado infundido con whisky", "Limpieza de línea de cuello con navaja libre", "Compresa de piedra fría"]
    },
    "executive-refresh": {
      url: "/Scent Curations Oud Tobacco Leather.png",
      coordinates: "51.5074° N, 0.1278° W / SUITE DE SPA",
      notes: "Masaje de vapor activo botánico, doble lavado con champú de carbón.",
      inclusions: ["Aclarado botánico japonés", "Manipulación revitalizante del cuero cabelludo", "Corte preciso de flequillo y coronilla", "Compresión de vapor de eucalipto"]
    },
    "beard-sculpting": {
      url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / ESTACIÓN 02",
      notes: "Perfilado de bordes con navaja libre, sellado con aceite tibio de sándalo.",
      inclusions: ["Diseño de forma arquitectónica", "Triple toalla caliente", "Espuma pre-afeitado de sándalo", "Hidratación botánica de la piel"]
    },
    "hot-towel-shave": {
      url: "/Hot Towel Steam Relaxation.png",
      coordinates: "51.5074° N, 0.1278° W / SILLÓN DE RITUAL",
      notes: "Afeitado húmedo con doble pasada de navaja libre, cierre de poros con toalla helada.",
      inclusions: ["Capa de aceite aromático pre-afeitado", "Espuma tibia batida artesanalmente", "Doble deslizamiento de navaja libre", "Bloque calmante de la piel con bálsamo de colonia"]
    },
    "house-combo": {
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / EL LOUNGE",
      notes: "El Corte Distintivo combinado con Escultura de Barba. Acceso a decantador doble.",
      inclusions: ["Ritual de Corte Distintivo", "Escultura de Barba y navaja libre", "Acceso a decantador de reserva de malta única", "Acabado de aceite aromático de tratamiento completo"]
    },
    "grey-blending": {
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      coordinates: "51.5074° N, 0.1278° W / SILLÓN DE COLOR",
      notes: "Difuminación de canas graves, textura mate natural.",
      inclusions: ["Consulta de tono personalizada", "Aplicación de mezcla con cero calidez", "Mascarilla acondicionadora post-lavado", "Se desvanece discretamente en 4 semanas"]
    }
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("noir_lang");
    return (saved === "es" ? "es" : "en") as Language;
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("noir_lang", lang);
  };

  const t = (key: string): string => {
    const translation = uiTranslations[key];
    if (!translation) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
    return translation[language];
  };

  // Localize Mock Data arrays dynamically on language change
  const services = servicesData.map(item => {
    const override = localizedServices[language]?.[item.id];
    return override ? { ...item, ...override } : item;
  });

  const team = teamData.map(item => {
    const override = localizedTeam[language]?.[item.id];
    return override ? { ...item, ...override } : item;
  });

  const testimonials = testimonialsData.map(item => {
    const override = localizedTestimonials[language]?.[item.id];
    return override ? { ...item, ...override } : item;
  });

  const gallery = galleryData.map(item => {
    const override = localizedGallery[language]?.[item.id];
    return override ? { ...item, ...override } : item;
  });

  const serviceImages = {
    ...localizedServiceImages.en,
    ...(localizedServiceImages[language] || {})
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, services, team, testimonials, gallery, serviceImages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
