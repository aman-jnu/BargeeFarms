import { Order, OrderStatus, MonthlySales, SpendByCategory, ColdStorageLocation, NewsArticle, Testimonial } from './types';

// Data for Farmer Dashboard
export const FARMER_ORDERS: Order[] = [
  { id: 'ORD-F001', product: 'Organic Tomatoes', customer: 'FreshMart', price: 250.00, status: OrderStatus.Delivered },
  { id: 'ORD-F002', product: 'Crisp Lettuce', customer: 'Green Grocers', price: 150.50, status: OrderStatus.Delivered },
  { id: 'ORD-F003', product: 'Sweet Corn', customer: 'FreshMart', price: 300.00, status: OrderStatus.Shipped },
  { id: 'ORD-F004', product: 'Bell Peppers', customer: 'City Foods', price: 180.75, status: OrderStatus.Pending },
  { id: 'ORD-F005', product: 'Organic Potatoes', customer: 'Green Grocers', price: 450.00, status: OrderStatus.Cancelled },
];

export const FARMER_SALES_DATA: MonthlySales[] = [
  { name: 'Jan', sales: 4000 },
  { name: 'Feb', sales: 3000 },
  { name: 'Mar', sales: 5000 },
  { name: 'Apr', sales: 4500 },
  { name: 'May', sales: 6000 },
  { name: 'Jun', sales: 5500 },
];

// Data for Business Dashboard
export const BUSINESS_ORDERS: Order[] = [
  { id: 'ORD-B001', product: 'Organic Tomatoes', farmer: 'Sunnyvale Farms', price: 250.00, status: OrderStatus.Delivered },
  { id: 'ORD-B002', product: 'Hass Avocados', farmer: 'Green Valley', price: 500.20, status: OrderStatus.Shipped },
  { id: 'ORD-B003', product: 'Strawberries', farmer: 'Berry Best Farms', price: 350.00, status: OrderStatus.Pending },
  { id: 'ORD-B004', product: 'Artisanal Cheese', farmer: 'Happy Cow Dairy', price: 200.00, status: OrderStatus.Delivered },
  { id: 'ORD-B005', product: 'Crisp Lettuce', farmer: 'Sunnyvale Farms', price: 150.50, status: OrderStatus.Shipped },
];

export const BUSINESS_SPEND_DATA: SpendByCategory[] = [
  { name: 'Vegetables', value: 400 },
  { name: 'Fruits', value: 300 },
  { name: 'Dairy', value: 300 },
  { name: 'Grains', value: 200 },
];

// Data for Cold Storage Map
export const COLD_STORAGE_LOCATIONS: ColdStorageLocation[] = [
  {
    id: 1,
    name: 'Fresno Central Cold Storage',
    address: '123 Freezer Lane, Fresno, CA',
    capacity: '10,000 pallets',
    availability: 'Available',
    pricePerMonth: 5000,
    imageUrl: 'https://picsum.photos/seed/storage1/400/300',
    position: { top: '30%', left: '40%' },
  },
  {
    id: 2,
    name: 'Valley Cool Hub',
    address: '456 Iceberg Ave, Bakersfield, CA',
    capacity: '5,000 pallets',
    availability: 'Limited',
    pricePerMonth: 4500,
    imageUrl: 'https://picsum.photos/seed/storage2/400/300',
    position: { top: '65%', left: '55%' },
  },
  {
    id: 3,
    name: 'North State Refrigeration',
    address: '789 Frosty St, Sacramento, CA',
    capacity: '15,000 pallets',
    availability: 'Available',
    pricePerMonth: 6500,
    imageUrl: 'https://picsum.photos/seed/storage3/400/300',
    position: { top: '10%', left: '25%' },
  },
];

// Data for News Page
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 1,
    title: 'BargeeFarms Secures $10M in Series A Funding',
    excerpt: 'We are thrilled to announce our latest funding round, which will help us expand our network and enhance our platform\'s capabilities for farmers and businesses.',
    imageUrl: 'https://picsum.photos/seed/news1/400/300',
    date: 'October 26, 2023',
    author: 'Jane Smith',
  },
  {
    id: 2,
    title: 'The Future of Sustainable Agriculture: A Talk with our CEO',
    excerpt: 'Our founder, John Bargee, sits down to discuss the challenges and opportunities in modern agriculture and how technology can lead the way.',
    imageUrl: 'https://picsum.photos/seed/news2/400/300',
    date: 'October 15, 2023',
    author: 'David Chen',
  },
  {
    id: 3,
    title: 'New Feature Launch: Real-Time Harvest Tracking',
    excerpt: 'Businesses can now track produce from the moment it\'s harvested, providing unprecedented transparency in the supply chain. Learn more about this exciting new feature.',
    imageUrl: 'https://picsum.photos/seed/news3/400/300',
    date: 'September 28, 2023',
    author: 'Maria Garcia',
  },
];

// Data for Homepage Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "BargeeFarms has revolutionized how we sell our produce. The direct market access has increased our profits by over 30%, and the platform is incredibly easy to use.",
    author: "Ramesh Kumar",
    role: "Farm Owner",
    company: "Motihari",
    imageUrl: "https://picsum.photos/seed/farmer_testimonial/100/100",
  },
  {
    quote: "The transparency and reliability of BargeeFarms are unmatched. We can trace every batch of produce back to the farm, ensuring our customers get the highest quality ingredients.",
    author: "Ajay Patel",
    role: "Procurement Manager",
    company: "FreshMart Grocers",
    imageUrl: "https://picsum.photos/seed/business_testimonial/100/100",
  },
];
