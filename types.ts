export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  rating: number; // 0-5
  reviewCount: number | string;
  isNew?: boolean;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface ContactChannel {
  id: string;
  name: string;
  description: string;
  qrImage: string;
  colorClass: string; // e.g., 'blue'
  icon: string; // text for the icon, e.g., 'Z' or 'f'
  actionText: string;
}