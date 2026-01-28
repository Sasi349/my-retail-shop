export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: '1', name: 'Grains & Rice', icon: '🌾' },
  { id: '2', name: 'Oils & Ghee', icon: '🫒' },
  { id: '3', name: 'Spices', icon: '🌶️' },
  { id: '4', name: 'Dairy & Milk', icon: '🥛' },
  { id: '5', name: 'Snacks & Biscuits', icon: '🍪' },
  { id: '6', name: 'Personal Care', icon: '🧴' },
  { id: '7', name: 'Cleaning Supplies', icon: '🧽' },
  { id: '8', name: 'Beverages', icon: '🥤' },
];
