export enum UserRole {
  CONTRACTOR = 'contractor',
  OWNER = 'owner',
  ADMIN = 'admin',
}

export enum MachineryCategory {
  EXCAVATOR = 'excavator',
  BULLDOZER = 'bulldozer',
  LOADER = 'loader',
  GRADER = 'grader',
  CRANE = 'crane',
  DUMP_TRUCK = 'dump_truck',
  LOWBED_TRAILER = 'lowbed_trailer',
}

export const CATEGORY_LABELS: Record<MachineryCategory, string> = {
  [MachineryCategory.EXCAVATOR]: 'Excavator',
  [MachineryCategory.BULLDOZER]: 'Bulldozer',
  [MachineryCategory.LOADER]: 'Loader',
  [MachineryCategory.GRADER]: 'Grader',
  [MachineryCategory.CRANE]: 'Crane',
  [MachineryCategory.DUMP_TRUCK]: 'Dump Truck',
  [MachineryCategory.LOWBED_TRAILER]: 'Lowbed Trailer',
};

export enum BookingStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  COMPLETED = 'completed',
}

export interface User {
  id: string;
  full_name: string;
  phone_number: string;
  email: string;
  role: UserRole;
  is_active?: boolean;
  created_at: string;
}

export interface Machinery {
  id: string;
  owner_id: string;
  title: string;
  category: MachineryCategory;
  city: string;
  daily_rental_price: number;
  description: string;
  availability_status: boolean;
  owner_name?: string;
  owner_phone?: string;
  owner_email?: string;
  primary_image?: string;
  images?: MachineryImage[];
  created_at: string;
  updated_at: string;
}

export interface MachineryImage {
  id: string;
  machinery_id: string;
  image_url: string;
  is_primary: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  machinery_id: string;
  contractor_id: string;
  owner_id: string;
  start_date: string;
  end_date: string;
  message: string;
  status: BookingStatus;
  total_price: number;
  machinery_title?: string;
  category?: string;
  contractor_name?: string;
  contractor_phone?: string;
  owner_name?: string;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: { field: string; message: string }[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface DashboardStats {
  users: { role: string; count: number }[];
  totalMachinery: number;
  totalBookings: number;
  bookingsByStatus: { status: string; count: number }[];
  machineryByCategory: { category: string; count: number }[];
}
