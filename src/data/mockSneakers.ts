import type { Sneaker } from '../types';

export const categories = ["Все", "Бег", "Повседневные", "Теннис", "Баскетбол"];

export const mockSneakers: Sneaker[] = [
  {
    id: '1',
    name: 'Air Jordan 1 Retro High OG "Dark Mocha"',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?q=80&w=600&auto=format&fit=crop',
    category: 'Баскетбол',
    description: 'Оригинальный силуэт Air Jordan 1 в премиальном исполнении. Комбинация натуральной кожи и нубука.',
    featured: true,
    sizes: [40, 41, 42, 43, 44]
  },
  {
    id: '2',
    name: 'Yeezy Boost 350 V2 "Onyx"',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop',
    category: 'Повседневные',
    description: 'Минималистичный дизайн в глубоком черном цвете. Конструкция Primeknit и подошва Boost.',
    featured: true,
    sizes: [39, 40, 41, 42]
  },
  {
    id: '3',
    name: 'Nike Dunk Low "Panda"',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?q=80&w=600&auto=format&fit=crop',
    category: 'Теннис',
    description: 'Легендарная черно-белая расцветка, которая стала настоящей классикой современного стритвира.',
    featured: true,
    sizes: [38, 39, 40, 41, 42, 43]
  },
  {
    id: '4',
    name: 'New Balance 2002R "Protection Pack"',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop',
    category: 'Повседневные',
    description: 'Премиальная модель с уникальным деконструированным дизайном.',
    featured: false,
    sizes: [41, 42, 43, 44.5]
  },
  {
    id: '5',
    name: 'Nike ZoomX Vaporfly NEXT% 2',
    price: 42000,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=600&auto=format&fit=crop',
    category: 'Бег',
    description: 'Флагманские беговые кроссовки с карбоновой пластиной для максимальной скорости.',
    featured: true,
    sizes: [41, 42, 43, 44]
  },
  {
    id: '6',
    name: 'Nike Air Force 1 \'07 White',
    price: 13000,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop',
    category: 'Повседневные',
    description: 'Абсолютная классика. Белоснежные кроссовки, которые идеально дополнят любой гардероб.',
    featured: false,
    sizes: [38, 39, 40, 41, 42, 43, 44]
  }
];
