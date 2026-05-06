export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string; // e.g., "45 mins"
  image: string;
}

export interface Professional {
  id: string;
  name: string;
  mobile: string; // Added for WhatsApp integration
  city: string; // Added city field
  areas: string[]; // List of areas they cover
  isAvailable: boolean;
  rating: number;
  jobsCompleted: number;
  image: string;
}

export enum BookingStatus {
  PENDING = 'Pending',
  ASSIGNED = 'Assigned',
  ON_THE_WAY = 'On the way',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  city: string;
  area: string;
  address: string;
  date: string;
  time: string;
  notes?: string;
  assignedProfessionalId?: string;
  assignedProfessionalName?: string;
  status: BookingStatus;
  commission: number;
}