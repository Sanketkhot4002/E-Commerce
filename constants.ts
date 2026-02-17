
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aura Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with premium sound quality and 40-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    image: 'https://picsum.photos/id/26/600/600',
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Classic Leather Messenger Bag',
    description: 'Handcrafted genuine leather bag perfect for laptops up to 15 inches.',
    price: 149.50,
    category: 'Fashion',
    image: 'https://picsum.photos/id/11/600/600',
    rating: 4.7,
    reviews: 89
  },
  {
    id: '3',
    name: 'Minimalist Wall Clock',
    description: 'Silent movement wooden clock with a modern matte finish.',
    price: 45.00,
    category: 'Home',
    image: 'https://picsum.photos/id/175/600/600',
    rating: 4.5,
    reviews: 56
  },
  {
    id: '4',
    name: 'Silk Skin Serum',
    description: 'Organic vitamin C serum for a glowing complexion and overnight repair.',
    price: 68.00,
    category: 'Beauty',
    image: 'https://picsum.photos/id/30/600/600',
    rating: 4.9,
    reviews: 210
  },
  {
    id: '5',
    name: 'Solar Smart Watch',
    description: 'Next-gen smartwatch with solar charging and advanced fitness tracking.',
    price: 349.00,
    category: 'Electronics',
    image: 'https://picsum.photos/id/48/600/600',
    rating: 4.6,
    reviews: 178
  },
  {
    id: '6',
    name: 'Merino Wool Scarf',
    description: 'Ultra-soft sustainable wool scarf available in multiple earthy tones.',
    price: 85.00,
    category: 'Fashion',
    image: 'https://picsum.photos/id/103/600/600',
    rating: 4.4,
    reviews: 42
  }
];

export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Beauty'];
