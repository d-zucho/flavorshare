import Hero from '@/components/Hero'
import Hero2 from '@/components/Hero2'
import TrendingSection from '@/sections/home/Trending'
import Image from 'next/image'

export default function Home() {
  return (
    <div className='overflow-x-hidden'>
      <Hero />
      <TrendingSection />
    </div>
  )
}
