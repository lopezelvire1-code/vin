export type CategoryId = 'tous' | 'rouge' | 'blanc' | 'rose' | 'champagne' | 'spiritueux';

export interface Wine {
  id: string;
  name: string;
  category: CategoryId;
  categoryName: string;
  region: string;
  country: string;
  vintage: string;
  priceFcfa: number;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  alcohol: string;
  volume: string;
  description: string;
  tastingNotes: {
    robe: string;
    nez: string;
    bouche: string;
    temperature: string;
  };
  foodPairing: string[];
  sommelierTip: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  location: string; // e.g. "Haie Vive, Cotonou"
  avatar: string;
  rating: number;
  quote: string;
  favoriteWine: string;
  date: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
