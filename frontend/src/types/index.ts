export interface Property {
  id: string | number;
  title: string;
  image: string;
  price: number;
  status: 'available' | 'sold' | 'pending';
  description?: string;
  location?: string;
}

export interface PropertyCardProps {
  property: Property;
  variant?: 'small' | 'large';
  onClick?: (property: Property) => void;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}