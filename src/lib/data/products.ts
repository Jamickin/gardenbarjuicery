export type GardenProduct = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  gallery: string[];
  badge?: string;
  category: 'detox' | 'energy' | 'green';
  tags: string[];
};

export type GardenCategory = {
  handle: GardenProduct['category'];
  title: string;
  strapline: string;
  heroImage: string;
};

export const categories: GardenCategory[] = [
  { handle: 'detox', title: 'Super Detox Smoothies', strapline: 'Bright, clean blends to reset your day.', heroImage: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=1800&q=80' },
  { handle: 'energy', title: 'Energy Boosting Smoothies', strapline: 'Performance-focused recipes with bold flavor.', heroImage: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1800&q=80' },
  { handle: 'green', title: 'Super Green Smoothies', strapline: 'Leafy nutrition with smooth, drinkable texture.', heroImage: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1800&q=80' }
];

export const products: GardenProduct[] = [
  {
    id: 'mango-coconut',
    name: 'Mango & Coconut',
    subtitle: 'Bright. Tropical. Creamy.',
    description: 'A silky mango-led blend rounded out with coconut for a smooth finish and bright acidity.',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1553531889-56cc480ac5cb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553531889-56cc480ac5cb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=1200&q=80'
    ],
    badge: 'Bestseller',
    category: 'energy',
    tags: ['Mango', 'Coconut', 'Creamy']
  },
  {
    id: 'strawberry-banana',
    name: 'Strawberry & Banana',
    subtitle: 'Sweet with a clean finish.',
    description: 'Classic strawberry banana profile with a lighter body built for daily drinkability.',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80'
    ],
    badge: '-33%',
    category: 'detox',
    tags: ['Strawberry', 'Banana', 'Light']
  },
  {
    id: 'kale-blueberry',
    name: 'Kale & Blueberry',
    subtitle: 'Antioxidant-heavy daily blend.',
    description: 'Mineral-rich greens balanced with blueberry brightness and clean natural sweetness.',
    price: 6.29,
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464306076886-da185f6a9d05?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=1200&q=80'
    ],
    badge: 'New',
    category: 'green',
    tags: ['Kale', 'Blueberry', 'Antioxidants']
  },
  {
    id: 'orange-pumpkin',
    name: 'Orange & Pumpkin',
    subtitle: 'Citrus bite, smooth body.',
    description: 'Orange-forward flavor with a thick, satisfying texture from roasted pumpkin base.',
    price: 5.69,
    image: 'https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=1200&q=80'
    ],
    category: 'energy',
    tags: ['Orange', 'Pumpkin', 'Vitamin C']
  }
];

export const formatUsd = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

export const featuredProducts = products.slice(0, 4);
export const getProductById = (id: string) => products.find((product) => product.id === id);
export const getCategoryByHandle = (handle: string) => categories.find((category) => category.handle === handle);
export const getProductsByCategory = (handle: string) => products.filter((product) => product.category === handle);
