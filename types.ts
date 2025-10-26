export enum Page {
  Home = 'Home',
  About = 'About',
  Solutions = 'Solutions',
  News = 'News',
  ContactUs = 'ContactUs',
  FarmerDashboard = 'FarmerDashboard',
  BusinessDashboard = 'BusinessDashboard',
  ColdStorage = 'ColdStorage',
}

export interface MonthlySales {
  name: string;
  sales: number;
}

export interface SpendByCategory {
  name:string;
  value: number;
}

export enum OrderStatus {
  Delivered = 'Delivered',
  Shipped = 'Shipped',
  Pending = 'Pending',
  Cancelled = 'Cancelled',
}

export interface Order {
  id: string;
  product: string;
  customer?: string;
  farmer?: string;
  price: number;
  status: OrderStatus;
}

export interface ColdStorageLocation {
  id: number;
  name: string;
  address: string;
  capacity: string;
  availability: 'Available' | 'Limited' | 'Full';
  pricePerMonth: number;
  imageUrl: string;
  position: { top: string; left: string };
}

export interface NewsArticle {
    id: number;
    title: string;
    excerpt: string;
    imageUrl: string;
    date: string;
    author: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  imageUrl: string;
}
