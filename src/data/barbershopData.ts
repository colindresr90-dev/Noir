import { ServiceRitual, BarberProfile, RegularTestimonial } from "../types";

export const servicesData: ServiceRitual[] = [
  {
    id: "sig-cut",
    name: "The Signature Cut",
    description: "Our hallmark service. Full-consultation design cut tailored to your head structure and hair growth pattern. Includes single-malt wash, signature hot-lather neck shave, oil neck massage, and custom cold-stone compress finish.",
    price: 95,
    duration: 45,
    popular: true,
    category: "hair"
  },
  {
    id: "executive-refresh",
    name: "Executive Refresh & Scalp Therapy",
    description: "Deep clarifying cleanse utilizing imported Japanese botanical charcoal formula. Revitalizing tea tree scalp manipulation, followed by precise trim, styled finish, and steam-infused mineral mask.",
    price: 110,
    duration: 60,
    category: "executive"
  },
  {
    id: "beard-sculpting",
    name: "Beard Sculpting & Straight Razor",
    description: "Detailed beard architectural shaping using visual balance points. Edge-definition featuring luxurious pre-shave aromatic steam, straight-razor cheek lines, triple hot toweling, and botanical oil infusion.",
    price: 75,
    duration: 45,
    popular: true,
    category: "beard"
  },
  {
    id: "hot-towel-shave",
    name: "The Royal Hot Towel Shave",
    description: "An ancient multi-step wet shave ritual. Protective pre-shave cream, warm organic essential oils, artisan-whipped warm rich lather, dual straight-razor passes, followed by ice-chilled towel pores-shutdown and cologne balm.",
    price: 120,
    duration: 50,
    category: "ritual"
  },
  {
    id: "house-combo",
    name: "The Noir & Co. Ritual Combo",
    description: "The ultimate unhurried experience. Consists of our full Signature Cut paired with the Beard Sculpting & Straight Razor. Accompanied by a glass of vintage single-malt whiskey or artisanal espresso from the private reserve.",
    price: 155,
    duration: 90,
    popular: true,
    category: "executive"
  },
  {
    id: "grey-blending",
    name: "Subtle Tone & Grey Blending",
    description: "An ultra-natural, demi-permanent color-diffusing treatment to gently soften high-contrast greys. Zero warmth, zero demarcation lines — fades out discreetly over four weeks.",
    price: 80,
    duration: 35,
    category: "hair"
  }
];

export const teamData: BarberProfile[] = [
  {
    id: "julian-reed",
    name: "Julian Reed",
    title: "Founder & Creative Director",
    experience: "14 Years behind the chair",
    specialties: ["Classic Tailored Cuts", "Executive Hair Design", "Cognac Shaving Rituals"],
    bio: "Trained in London & Milan, Julian conceptualized Noir & Co. to eliminate high-turnover salon culture. He treats hair as responsive architecture, emphasizing organic texture and custom perimeter geometry.",
    instagram: "@julian.reed.cuts",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "marcus-thorne",
    name: "Marcus Thorne",
    title: "Master Sculptor",
    experience: "9 Years behind the chair",
    specialties: ["Beard Micro-Architecting", "Straight Razor Shaves", "Texture Fading"],
    bio: "Marcus is an expert in traditional wet shaves and structural beard restoration. His strict attention to symmetric facial alignment makes him the go-to specialist for London's most discerning gentlemans.",
    instagram: "@marcus.thorne.shapes",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "damon-sterling",
    name: "Damon Sterling",
    title: "Senior Stylist",
    experience: "7 Years behind the chair",
    specialties: ["Precision Crop Fades", "Scissor Mastery", "Volumizing Blow-Outs"],
    bio: "A modern styling innovator, Damon specializes in seamless transitions and high-performance textures. He translates editorial runway trends into clean, ultra-sharp day-to-day silhouettes.",
    instagram: "@damon.sterling.style",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600"
  }
];

export const testimonialsData: RegularTestimonial[] = [
  {
    id: "testimonial-1",
    quote: "Noir & Co. is a sanctuary. I don't just go there for a haircut; I go there to slow down. The signature cut feels like an art piece, and the whiskey selection is unmatched.",
    author: "Harrison Vane",
    role: "Private Equity Partner",
    service: "The Signature Cut",
    stars: 5,
    date: "2 weeks ago"
  },
  {
    id: "testimonial-2",
    quote: "Marcus sculpts my beard with surgical precision. The atmosphere is quiet, low-lit, and incredibly premium. Easily the best hour of my entire week.",
    author: "Dr. Alistair Finch",
    role: "Cardiothoracic Surgeon",
    service: "Beard Sculpting",
    stars: 5,
    date: "1 week ago"
  },
  {
    id: "testimonial-3",
    quote: "Incredible attention to detail. No cheesy barber poles or loud pop songs. Just phenomenal jazz, exquisite scent, and a razor edge that stays sharp for weeks.",
    author: "Maximilian Sterling",
    role: "Sartorial Designer & Advisor",
    service: "Noir & Co. Ritual Combo",
    stars: 5,
    date: "Yesterday"
  },
  {
    id: "testimonial-4",
    quote: "A magnificent blend of Soho House luxury and old-world craftsmanship. Julian understands subtle styling cues that elevate your entire appearance.",
    author: "Richard Holloway",
    role: "Architectural Principal",
    service: "The Royal Hot Towel Shave",
    stars: 5,
    date: "5 days ago"
  }
];

export const galleryData = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=600",
    title: "The Craft of Hand-Guided Shears",
    tag: "Fades & Trims"
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600",
    title: "Straight-Edge Micro Engineering",
    tag: "Shaving Rituals"
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=600",
    title: "Private Lounge Decanter Reserve",
    tag: "The Ambiance"
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1517832606589-7a598b647192?auto=format&fit=crop&q=80&w=600",
    title: "Hot Towel Steam Relaxation",
    tag: "Spa Aromatics"
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
    title: "Private Entry Courtyard Lounge",
    tag: "The Space"
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1512690936463-ded4a42b1f14?auto=format&fit=crop&q=80&w=600",
    title: "Scent Curations: Oud & Tobacco Leather",
    tag: "Sensory Detail"
  }
];

export const trustBarData = [
  { value: "Est. 2017", label: "Heritage Lounge" },
  { value: "500+", label: "Elite Regulars" },
  { value: "4.9★", label: "Google Business Rated" },
  { value: "London", label: "Mayfair Headquarters" }
];
