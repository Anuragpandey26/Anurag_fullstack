export interface Experience {
  id: string;
  title: string;
  location: string;
  price: number;
  image: string;
  description: string;
  availableDates: string[];
  slots: Record<string, { time: string; available: number; total: number }[]>;
}

export interface Booking {
  experienceId: string;
  date: string;
  time: string;
  quantity: number;
  fullName: string;
  email: string;
  promoCode?: string;
  subtotal: number;
  taxes: number;
  total: number;
}

export interface Slot {
  time: string;
  available: number;
  total: number;
}