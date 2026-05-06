import { Professional, Service } from './types';

// CONFIGURATION: Google Sheets Integration
// Replace the empty string below with your Google Apps Script Web App URL
export const GOOGLE_SHEETS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzcEifdpZ6ZRXv-17xbWDrQOtHdrYsUBuTvSTxA_PYLssJzaGTJ5ZN0qiI4wkpp5ENY/exec"; 

export const SERVICES: Service[] = [
  // Makeup Services
  {
    id: 'm1',
    name: 'Bridal Makeup',
    category: 'Makeup Services',
    price: 8000,
    duration: '180 mins',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'm2',
    name: 'Ring Ceremony Makeup',
    category: 'Makeup Services',
    price: 5000,
    duration: '120 mins',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'm3',
    name: 'Party Makeup',
    category: 'Makeup Services',
    price: 2500,
    duration: '90 mins',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'm4',
    name: 'HD Makeup',
    category: 'Makeup Services',
    price: 4000,
    duration: '120 mins',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'm5',
    name: 'Haldi Makeup',
    category: 'Makeup Services',
    price: 3000,
    duration: '90 mins',
    image: 'https://images.unsplash.com/photo-1595475243692-3b65bc2a8f41?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'm6',
    name: 'Mehndi Makeup',
    category: 'Makeup Services',
    price: 3000,
    duration: '90 mins',
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'm7',
    name: 'Shoot / Photoshoot Makeup',
    category: 'Makeup Services',
    price: 4500,
    duration: '120 mins',
    image: 'https://images.unsplash.com/photo-1512496011931-d21d88e35223?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  // Hairstyling Services
  {
    id: 'h1',
    name: 'Basic Hairstyle (Straight / Simple)',
    category: 'Hairstyling Services',
    price: 800,
    duration: '30 mins',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'h2',
    name: 'Party Hairstyle (Curls / Waves)',
    category: 'Hairstyling Services',
    price: 1200,
    duration: '45 mins',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'h3',
    name: 'Bridal Hairstyle (Bun / Juda)',
    category: 'Hairstyling Services',
    price: 2500,
    duration: '60 mins',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'h4',
    name: 'Designer Hairstyle (Advanced / Fancy)',
    category: 'Hairstyling Services',
    price: 2000,
    duration: '60 mins',
    image: 'https://images.unsplash.com/photo-1595475243692-3b65bc2a8f41?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
];

export const PROFESSIONALS: Professional[] = [
  {
    id: 'p1',
    name: 'Nisha',
    mobile: '919876543210', // Dummy Indian number
    city: 'Delhi',
    areas: ['Mukundpur', 'Azadpur', 'Adarsh Nagar', 'Model Town', 'North Delhi'],
    isAvailable: true,
    rating: 4.8,
    jobsCompleted: 145,
    image: 'https://picsum.photos/200/200?random=10',
  },
  {
    id: 'p2',
    name: 'Shivani',
    mobile: '919876543211', // Dummy Indian number
    city: 'Delhi',
    areas: ['Sonia Vihar', 'Khajuri', 'Yamuna Vihar', 'East Delhi'],
    isAvailable: true,
    rating: 4.7,
    jobsCompleted: 98,
    image: 'https://picsum.photos/200/200?random=11',
  },
  {
    id: 'p3',
    name: 'Diksha',
    mobile: '919876543212', // Dummy Indian number
    city: 'Noida',
    areas: ['Noida', 'Sector 18', 'Sector 62', 'Sector 15', 'Greater Noida'],
    isAvailable: true,
    rating: 4.9,
    jobsCompleted: 210,
    image: 'https://picsum.photos/200/200?random=12',
  },
];

export const COMMISSION_RATE = 0.20; // 20% platform fee