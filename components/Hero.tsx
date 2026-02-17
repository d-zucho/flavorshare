import Image from 'next/image'
import MaxWidthWrapper from './MaxWidthWrapper'
import { Field } from './ui/field'
import { Input } from './ui/input'
import HeroStats from './HeroStats'

const Hero = () => {
  return (
    <section className='my-2 bg-linear-to-b from-background to-white pt-20 pb-24'>
      <MaxWidthWrapper>
        {/* Flex Wrapper */}
        <div className='flex flex-col lg:flex-row justify-between gap-10'>
          <div className='flex flex-col items-center justify-center lg:items-start gap-4 lg:gap-6 flex-1 '>
            <h1 className='font-bold text-4xl md:text-6xl lg:text-7xl text-title text-center lg:text-left tracking-tight leading-[1.1]'>
              Discover, Share & Cook
              <span className='bg-linear-to-r from-primary to-primary-light text-transparent bg-clip-text font-bold text-4xl md:text-6xl lg:text-7xl'>
                {' '}
                Delicious Recipes
              </span>
            </h1>
            <p className='text-muted-foreground max-w-prose text-center md:text-left leading-loose md:text-lg'>
              Connect with food lovers worldwide. Share your culinary creations,
              discover new flavors, and build your personal cookbook with
              thousands of tested recipes.
            </p>
            <div className='w-md flex relative'>
              <Field className='absolute left-0 top-0 h-full w-full pointer-events-none'></Field>
              <Input
                type='email'
                placeholder='Enter your email'
                className='placeholder:text-muted-foreground/50 h-16 rounded-full focus:border-none shadow-md'
              />
              <button className='bg-linear-to-r from-primary to bg-primary-light text-white absolute right-0 top-0 h-full rounded-r-full px-5 hover:shadow-lg hover:cursor-pointer transition-all duration-300'>
                Start Cooking
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className='flex-1 order-1'>
            <div className='lg:w-full lg:h-full aspect-auto relative  mx-auto rounded-4xl! z-0'>
              <div className='absolute inset-0 bg-primary p-1 z-10 rotate-5 rounded-4xl' />
              <Image
                src={'/hero.png'}
                alt='Group sharing recipess'
                width={500}
                height={350}
                className='object-cover object-bottom rounded-4xl h-80 lg:h-125 mx-auto shadow-lg shadow-black/30 relative z-20'
              />
            </div>
          </div>
        </div>
        <HeroStats />
      </MaxWidthWrapper>
    </section>
  )
}

export default Hero
