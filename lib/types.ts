import { TablerIcon } from '@tabler/icons-react'
import { LucideIcon } from 'lucide-react'

export type TNavLink = {
  label: string
  href: string
}

export type TCategory = {
  name: string
  imageUrl: string
  link: string
  bg: string
}

export enum Category {
  Breakfast = 'Breakfast',
  Lunch = 'Lunch',
  Dinner = 'Dinner',
  Dessert = 'Dessert',
  Healthy = 'Healthy',
  Snacks = 'Snacks',
  Bakery = 'Bakery',
}

export type TTrendingRecipe = {
  title: string
  description: string
  imageUrl: string
  link: string
  time: string
  category: Category // add from enuum
  difficulty: 'Easy' | 'Medium' | 'Hard'
}

export type TWhyUsFeature = {
  title: string
  description: string
  icon: LucideIcon | TablerIcon
}
