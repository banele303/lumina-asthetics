export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  image: string;
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  duration: string;
  price: number;
  description: string;
  icon: string;
  image: string;
}

export interface Booking {
  id: string;
  serviceId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
}
