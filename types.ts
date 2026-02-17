
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  suggestedProducts?: Product[];
}

export enum Category {
  Electronics = 'Electronics',
  Fashion = 'Fashion',
  Home = 'Home',
  Beauty = 'Beauty',
  All = 'All'
}
