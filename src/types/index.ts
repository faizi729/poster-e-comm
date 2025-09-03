export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  avatar?: string;
  created_at: string;
}

export interface Poster {
  id: string;
  title: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  tags: string[];
  sizes: PosterSize[];
  stock: number;
  rating: number;
  reviews_count: number;
  trending: boolean;
  featured: boolean;
  created_at: string;
}

export interface PosterSize {
  size: string;
  price_modifier: number;
}

export interface CartItem {
  id: string;
  poster_id: string;
  poster: Poster;
  size: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  user_id: string;
  items: OrderItem[];
  total_amount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shipping_address: Address;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  created_at: string;
}

export interface OrderItem {
  poster_id: string;
  poster: Poster;
  size: string;
  quantity: number;
  price: number;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
}

export interface Review {
  id: string;
  poster_id: string;
  user_id: string;
  user: User;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_order_amount?: number;
  max_uses?: number;
  used_count: number;
  expires_at?: string;
  active: boolean;
  created_at: string;
}