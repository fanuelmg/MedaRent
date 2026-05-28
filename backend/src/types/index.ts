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
  password: string;
  role: UserRole;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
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
  created_at: Date;
  updated_at: Date;
}

export interface MachineryImage {
  id: string;
  machinery_id: string;
  image_url: string;
  is_primary: boolean;
  created_at: Date;
}

export interface Booking {
  id: string;
  machinery_id: string;
  contractor_id: string;
  owner_id: string;
  start_date: Date;
  end_date: Date;
  message: string;
  status: BookingStatus;
  total_price: number;
  created_at: Date;
  updated_at: Date;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface MachinerySearchQuery extends PaginationQuery {
  search?: string;
  category?: MachineryCategory;
  city?: string;
  min_price?: number;
  max_price?: number;
  availability?: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
