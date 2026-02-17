import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { TCategory } from '@/lib/types'

const CategoryCard = ({ name, imageUrl, link, bg }: TCategory) => {
  // set switch case for bg color
  switch (name) {
    case 'Breakfast':
      bg =
        'bg-red-500/20 hover:border-red-500/50 hover:border transition-all duration-300'
      break
    case 'Lunch':
      bg =
        'bg-orange-500/20 hover:border-orange-500/50 hover:border transition-all duration-300'
      break
    case 'Dinner':
      bg =
        'bg-yellow-500/20 hover:border-yellow-500/50 hover:border transition-all duration-300'
      break
    case 'Dessert':
      bg =
        'bg-pink-500/20 hover:border-pink-500/50 hover:border transition-all duration-300'
      break
    case 'Healthy':
      bg =
        'bg-green-500/20 hover:border-green-500/50 hover:border transition-all duration-300'
      break
    case 'Snacks':
      bg =
        'bg-blue-500/20 hover:border-blue-500/50 hover:border transition-all duration-300'
      break
    default:
      bg =
        'bg-gray-500/20 hover:border-gray-500/50 hover:border transition-all duration-300'
  }
  return (
    <Card
      className={`w-fit cursor-pointer border-0 transition-transform hover:scale-103 ${bg} `}
    >
      <CardHeader className='relative'>
        <Image
          src={imageUrl}
          alt={name}
          width={40}
          height={40}
          className='mx-auto'
        />
      </CardHeader>
      <CardContent className='flex flex-col gap-2'>
        <CardTitle className='font-semibold text-title text-center'>
          {name}
        </CardTitle>
        <p className='text-sm text-center text-muted-foreground'>
          2999 recipes
        </p>
      </CardContent>
    </Card>
  )
}

export default CategoryCard
