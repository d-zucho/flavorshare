import { HERO_STATS } from '@/constants'
import React from 'react'

const HeroStats = () => {
  return (
    <div className='w-full grid grid-cols-2 lg:grid-cols-4 gap-10 mt-16'>
      {HERO_STATS.map((stat, index) => (
        <div
          key={index}
          className='flex flex-col items-center justify-center text-center gap-1 py-6'
        >
          <span className='text-2xl md:text-3xl font-bold bg-linear-to-r from-primary to-primary-light text-transparent bg-clip-text'>
            {stat.stat}
          </span>
          <span className='text-muted-foreground/75'>{stat.info}</span>
        </div>
      ))}
    </div>
  )
}

export default HeroStats
