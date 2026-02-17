import Hero from '@/components/Hero'
import CategoriesSection from '@/sections/home/Categories'
import TrendingSection from '@/sections/home/Trending'

export default function Home() {
  return (
    <div className=''>
      <Hero />
      <TrendingSection />
      <CategoriesSection />
    </div>
  )
}
