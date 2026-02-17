import Hero from '@/components/Hero'
import CategoriesSection from '@/sections/home/Categories'
import TrendingSection from '@/sections/home/Trending'
import WhyUsSection from '@/sections/home/WhyUs'

export default function Home() {
  return (
    <div className=''>
      <Hero />
      <TrendingSection />
      <CategoriesSection />
      <WhyUsSection />
    </div>
  )
}
