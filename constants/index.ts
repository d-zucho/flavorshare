import { Category, TCategory, TNavLink, TTrendingRecipe } from './../lib/types'
export const NAV_LINKS: TNavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/explore', label: 'Explore' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
]

export const HERO_STATS: { stat: string; info: string }[] = [
  { stat: '10K+', info: 'Active Users' },
  { stat: '100K+', info: 'Recipes Shared' },
  { stat: '25K+', info: 'Daily Cooks' },
  { stat: '4.9', info: 'Average Rating' },
]

export const TRENDING_RECIPES: TTrendingRecipe[] = [
  {
    title: 'Creamy Carbonara',
    description:
      'Authentic Italian carbonara with crispy bacon, fresh eggs, and aged parmesan. A classic comfort food.',
    imageUrl: '/creamy-carbanera.png',
    link: '/',
    time: '30 min',
    category: Category.Dinner,
    difficulty: 'Medium',
  },
  {
    title: 'Mediterranean Buddha Bowl',
    description:
      'Nutritious and colorful bowl packed with quinoa, roasted chickpeas, fresh veggies, and tahini dressing.',
    imageUrl: '/buddha-bowl.png',
    link: '/',
    time: '20 min',
    category: Category.Healthy,
    difficulty: 'Easy',
  },
  {
    title: 'Molten Chocolate Lava Cake',
    description:
      'Indulgent chocolate cake with a gooey molten center. Perfect for special occasions and chocolate lovers.',
    imageUrl: '/lava-cake.png',
    link: '/',
    time: '30 min',
    category: Category.Dessert,
    difficulty: 'Medium',
  },
  {
    title: 'Thai Green Curry',
    description:
      'Aromatic Thai curry with tender chicken, fresh vegetables, and creamy coconut milk. Bold and flavorful.',
    imageUrl: '/green-curry.png',
    link: '/',
    time: '35 min',
    category: Category.Dinner,
    difficulty: 'Medium',
  },
  {
    title: 'Artisan Sourdough Bread',
    description:
      'Traditional sourdough with eprfect crust and airy crumb. Learn the art of bread making from scratch.',
    imageUrl: '/sourdough-bread.png',
    link: '/',
    time: '24 hrs',
    category: Category.Bakery,
    difficulty: 'Hard',
  },
  {
    title: 'Classic Greek Salad',
    description:
      'Fresh and vibrant salad with crisp vegetables, tangy feta, and kalamata olives. Light and refreshing.',
    imageUrl: '/greek-salad.png',
    link: '/',
    time: '15 min',
    category: Category.Healthy,
    difficulty: 'Easy',
  },
]

export const CATEGORIES: TCategory[] = [
  {
    name: 'Breakfast',
    imageUrl: '/icons/breakfast.svg',
    link: '/categories/breakfast',
    bg: '#ef4444',
  },
  {
    name: 'Lunch',
    imageUrl: '/icons/lunch.svg',
    link: '/categories/lunch',
    bg: '#ff6b35',
  },
  {
    name: 'Dinner',
    imageUrl: '/icons/dinner.svg',
    link: '/categories/dinner',
    bg: '#d97706',
  },
  {
    name: 'Dessert',
    imageUrl: '/icons/dessert.svg',
    link: '/categories/dessert',
    bg: '#ec4899',
  },
  {
    name: 'Healthy',
    imageUrl: '/icons/healthy.svg',
    link: '/categories/healthy',
    bg: '#22c55e',
  },
  {
    name: 'Snacks',
    imageUrl: '/icons/snacks.svg',
    link: '/categories/snacks',
    bg: '#a855f7',
  },
]
