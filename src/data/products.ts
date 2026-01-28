import { categories } from './categories';

export interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  price: number;
  stock: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  unit: string;
  brand?: string;
}

export const products: Product[] = [
  // Grains & Rice
  {
    id: '1',
    name: 'Basmati Rice Premium',
    sku: 'RICE-001',
    categoryId: categories[0].id,
    price: 120,
    stock: 45,
    status: 'in-stock',
    unit: 'kg',
    brand: 'India Gate'
  },
  {
    id: '2',
    name: 'Sona Masoori Rice',
    sku: 'RICE-002',
    categoryId: categories[0].id,
    price: 85,
    stock: 8,
    status: 'low-stock',
    unit: 'kg',
    brand: 'Patanjali'
  },
  {
    id: '3',
    name: 'Toor Dal (Arhar)',
    sku: 'DAL-001',
    categoryId: categories[0].id,
    price: 140,
    stock: 32,
    status: 'in-stock',
    unit: 'kg',
    brand: 'Tata Sampann'
  },
  {
    id: '4',
    name: 'Moong Dal',
    sku: 'DAL-002',
    categoryId: categories[0].id,
    price: 160,
    stock: 0,
    status: 'out-of-stock',
    unit: 'kg',
    brand: 'Aashirvaad'
  },

  // Oils & Ghee
  {
    id: '5',
    name: 'Refined Sunflower Oil',
    sku: 'OIL-001',
    categoryId: categories[1].id,
    price: 145,
    stock: 28,
    status: 'in-stock',
    unit: 'liter',
    brand: 'Saffola'
  },
  {
    id: '6',
    name: 'Mustard Oil',
    sku: 'OIL-002',
    categoryId: categories[1].id,
    price: 125,
    stock: 5,
    status: 'low-stock',
    unit: 'liter',
    brand: 'Fortune'
  },
  {
    id: '7',
    name: 'Pure Ghee',
    sku: 'GHEE-001',
    categoryId: categories[1].id,
    price: 450,
    stock: 12,
    status: 'in-stock',
    unit: 'kg',
    brand: 'Amul'
  },

  // Spices
  {
    id: '8',
    name: 'Turmeric Powder',
    sku: 'SPC-001',
    categoryId: categories[2].id,
    price: 75,
    stock: 38,
    status: 'in-stock',
    unit: '100g',
    brand: 'Everest'
  },
  {
    id: '9',
    name: 'Red Chili Powder',
    sku: 'SPC-002',
    categoryId: categories[2].id,
    price: 65,
    stock: 42,
    status: 'in-stock',
    unit: '100g',
    brand: 'MDH'
  },
  {
    id: '10',
    name: 'Coriander Powder',
    sku: 'SPC-003',
    categoryId: categories[2].id,
    price: 55,
    stock: 3,
    status: 'low-stock',
    unit: '100g',
    brand: 'Badshah'
  },

  // Dairy & Milk
  {
    id: '11',
    name: 'Fresh Milk',
    sku: 'MLK-001',
    categoryId: categories[3].id,
    price: 56,
    stock: 50,
    status: 'in-stock',
    unit: 'liter',
    brand: 'Amul'
  },
  {
    id: '12',
    name: 'Curd (Dahi)',
    sku: 'MLK-002',
    categoryId: categories[3].id,
    price: 45,
    stock: 25,
    status: 'in-stock',
    unit: '500g',
    brand: 'Mother Dairy'
  },
  {
    id: '13',
    name: 'Paneer',
    sku: 'MLK-003',
    categoryId: categories[3].id,
    price: 120,
    stock: 18,
    status: 'in-stock',
    unit: '500g',
    brand: 'Amul'
  },

  // Snacks & Biscuits
  {
    id: '14',
    name: 'Marie Gold Biscuits',
    sku: 'BSC-001',
    categoryId: categories[4].id,
    price: 40,
    stock: 65,
    status: 'in-stock',
    unit: '200g',
    brand: 'Britannia'
  },
  {
    id: '15',
    name: 'Good Day Cashew',
    sku: 'BSC-002',
    categoryId: categories[4].id,
    price: 50,
    stock: 4,
    status: 'low-stock',
    unit: '150g',
    brand: 'Britannia'
  },
  {
    id: '16',
    name: 'Lays Potato Chips',
    sku: 'SNK-001',
    categoryId: categories[4].id,
    price: 20,
    stock: 0,
    status: 'out-of-stock',
    unit: '50g',
    brand: 'Lays'
  },

  // Personal Care
  {
    id: '17',
    name: 'Lifebuoy Soap',
    sku: 'SOAP-001',
    categoryId: categories[5].id,
    price: 35,
    stock: 48,
    status: 'in-stock',
    unit: 'piece',
    brand: 'Lifebuoy'
  },
  {
    id: '18',
    name: 'Dove Beauty Soap',
    sku: 'SOAP-002',
    categoryId: categories[5].id,
    price: 65,
    stock: 22,
    status: 'in-stock',
    unit: 'piece',
    brand: 'Dove'
  },
  {
    id: '19',
    name: 'Colgate Toothpaste',
    sku: 'TP-001',
    categoryId: categories[5].id,
    price: 85,
    stock: 7,
    status: 'low-stock',
    unit: '100g',
    brand: 'Colgate'
  },

  // Cleaning Supplies
  {
    id: '20',
    name: 'Harpic Toilet Cleaner',
    sku: 'CLN-001',
    categoryId: categories[6].id,
    price: 120,
    stock: 15,
    status: 'in-stock',
    unit: 'liter',
    brand: 'Harpic'
  },
  {
    id: '21',
    name: 'Vim Dishwash Bar',
    sku: 'CLN-002',
    categoryId: categories[6].id,
    price: 40,
    stock: 33,
    status: 'in-stock',
    unit: 'piece',
    brand: 'Vim'
  },

  // Beverages
  {
    id: '22',
    name: 'Taj Mahal Tea',
    sku: 'TEA-001',
    categoryId: categories[7].id,
    price: 95,
    stock: 28,
    status: 'in-stock',
    unit: '250g',
    brand: 'Taj Mahal'
  },
  {
    id: '23',
    name: 'Bru Coffee',
    sku: 'CF-001',
    categoryId: categories[7].id,
    price: 180,
    stock: 19,
    status: 'in-stock',
    unit: '200g',
    brand: 'Bru'
  },
  {
    id: '24',
    name: 'Coca Cola',
    sku: 'DRK-001',
    categoryId: categories[7].id,
    price: 45,
    stock: 2,
    status: 'low-stock',
    unit: '750ml',
    brand: 'Coca Cola'
  }
];
