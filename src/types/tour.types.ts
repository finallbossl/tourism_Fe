// ========== Tour Types ==========

export type TourType = 'DAY_TRIP' | 'MULTI_DAY' | 'ADVENTURE' | 'CULTURAL' | 'BEACH' | 'FOOD';
export type TourStatus = 'ACTIVE' | 'INACTIVE' | 'FULL' | 'CANCELLED';
export type DifficultyLevel = 'EASY' | 'MODERATE' | 'HARD';

export interface Tour {
  id: number;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  duration: number; // days
  maxGroupSize: number;
  currentBookings: number;
  tourType: TourType;
  difficulty: DifficultyLevel;
  status: TourStatus;
  thumbnailUrl: string;
  images: string[];
  highlights: string[];
  included: string[];
  notIncluded: string[];
  destination: {
    id: number;
    name: string;
    province: string;
  };
  rating: number;
  reviewCount: number;
  departureLocation: string;
  departureTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface TourListItem {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  price: number;
  discountPrice?: number;
  duration: number;
  tourType: TourType;
  difficulty: DifficultyLevel;
  status: TourStatus;
  thumbnailUrl: string;
  rating: number;
  reviewCount: number;
  destinationName: string;
  maxGroupSize: number;
  currentBookings: number;
}

export interface TourFilterParams {
  keyword?: string;
  tourType?: TourType;
  minPrice?: number;
  maxPrice?: number;
  duration?: number;
  difficulty?: DifficultyLevel;
  destinationId?: number;
  page?: number;
  size?: number;
  sort?: string;
}
