import { Category, TNavLink, TTrendingRecipe } from './../lib/types'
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
    time: '30',
    category: Category.Dinner,
    difficulty: 'Medium',
  },
  {
    title: 'Mediterranean Buddha Bowl',
    description:
      'Nutritious and colorful bowl packed with quinoa, roasted chickpeas, fresh veggies, and tahini dressing.',
    imageUrl: '/buddha-bowl.png',
    link: '/',
    time: '20',
    category: Category.Healthy,
    difficulty: 'Easy',
  },
  {
    title: 'Molten Chocolate Lava Cake',
    description:
      'Indulgent chocolate cake with a gooey molten center. Perfect for special occasions and chocolate lovers.',
    imageUrl: '/lava-cake.png',
    link: '/',
    time: '30',
    category: Category.Dessert,
    difficulty: 'Medium',
  },
]
