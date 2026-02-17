import Image from 'next/image'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card'
import { Clock, Flame } from 'lucide-react'
import { buttonVariants } from './ui/button'
import Link from 'next/link'
import { TTrendingRecipe } from '@/lib/types'
import { Badge } from './ui/badge'

const RecipeCard = ({
  title,
  description,
  imageUrl,
  link,
  time,
  category,
  difficulty,
}: TTrendingRecipe) => {
  // const [isLoading, setIsLoading] = useState(true)

  // const handleImageLoad = () => {
  //   setIsLoading(false)
  //   console.log('Image Loaded!')
  // }

  return (
    <Card className='pt-0 overflow-clip group max-w-sm mx-auto'>
      <CardHeader className='relative h-50 '>
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes='(max-width: 500px) 500px, 500px'
          className='object-cover object-center'
          // onLoad={handleImageLoad}
        />

        <Badge
          variant={category}
          className='absolute top-4 left-4 inset-shadow-[-1px_-5px_15px_-3px_rgba(0,0,0,0.5)] border-0 px-3 py-1.5 font-semibold'
        >
          {category}
        </Badge>
      </CardHeader>
      <div className='px-5'>
        <CardTitle className='text-lg font-bold'>{title}</CardTitle>
        <CardDescription className='mt-2 line-clamp-2'>
          {description}
        </CardDescription>
        <CardAction className='mt-4'>
          <Link
            className={buttonVariants({
              className:
                'w-full group-hover:shadow-md shadow-black/20 relative overflow-clip',
            })}
            href={'/'}
          >
            <div className='absolute h-full w-full rounded-lg inset-x-0 top-0 inset-shadow-[1px_5px_8px_1px_rgba(255,255,255,0.4)]'></div>
            Learn More
            <div className='absolute h-full w-full rounded-lg inset-x-0 top-0 inset-shadow-[-1px_-5px_15px_-3px_rgba(0,0,0,0.3)]'></div>
          </Link>
        </CardAction>
      </div>
      <CardFooter className='space-x-6 mt-auto'>
        <div className='flex gap-2 items-center'>
          <Clock size={12} className='text-muted-foreground' />
          <span className='text-xs text-muted-foreground'>{time}</span>
        </div>
        <div className='flex gap-2 '>
          <Flame size={16} className='items-center text-muted-foreground' />
          <span className='text-xs text-muted-foreground'>{difficulty}</span>
        </div>
      </CardFooter>
    </Card>
  )
}

export default RecipeCard
