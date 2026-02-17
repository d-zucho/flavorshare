import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from './ui/card'
import { TWhyUsFeature } from '@/lib/types'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const WhyUsCard = ({ title, description, icon: Icon }: TWhyUsFeature) => {
  return (
    <Card className='shadow-lg'>
      <CardHeader className=''>
        <div className='p-2 bg-linear-to-br from-primary  to-primary-light  w-fit h-fit flex items-center justify-center rounded-lg relative shadow-md shadow-black/20 border border-primary/10'>
          {/* <div className='absolute h-full w-full rounded-lg inset-x-0 top-0 inset-shadow-[3px_8px_8px_1px_rgba(255,255,255,0.4)]'></div> */}
          <Icon
            size={32}
            className='flex items-center justify-centermb-4 text-white'
          />
          {/* <div className='absolute h-full w-full rounded-lg inset-x-0 top-0 inset-shadow-[-2px_-9px_15px_-3px_rgba(0,0,0,0.2)]'></div> */}
        </div>
      </CardHeader>
      <CardContent>
        <h3 className='text-lg font-semibold mb-2'>{title}</h3>
        <p className='text-muted-foreground text-sm'>{description}</p>
      </CardContent>
      <CardFooter className='mt-auto'>
        <Link
          href={'/'}
          className='text-sm text-primary flex items-center gap-2 font-semibold hover:font-bold transition-all duration-300 group'
        >
          <span>Learn more</span>
          <ArrowRight
            size={16}
            className='group-hover:translate-x-1 transition-all duration-300'
          />
        </Link>
      </CardFooter>
    </Card>
  )
}

export default WhyUsCard
