export interface ServiceRitual {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in mins
  popular?: boolean;
  category: "hair" | "beard" | "ritual" | "executive";
}

export interface BarberProfile {
  id: string;
  name: string;
  title: string;
  experience: string;
  specialties: string[];
  bio: string;
  instagram: string;
  imageUrl: string;
}

export interface RegularTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  service: string;
  stars: number;
  date: string;
}

export interface DirectMessage {
  name: string;
  email: string;
  phone: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  notes?: string;
}
