import Image from 'next/image'
import MaxWidthWrapper from './MaxWidthWrapper'
import { Input } from './ui/input'

const Hero2 = () => {
  return (
    <section className='my-32'>
      <MaxWidthWrapper>
        {/* Flex Wrapper */}
        <div className='flex flex-col lg:flex-row justify-between gap-10'>
          <div className='flex flex-col  justify-center lg:items-start gap-4 lg:gap-6 flex-1 order-2 lg:order-1'>
            <h1 className='font-bold text-3xl md:text-6xl lg:text-7xl text-title  tracking-tight leading-[1.1]'>
              Discover, Share & Cook
              <span className='bg-linear-to-r from-primary to-primary-light text-transparent bg-clip-text'>
                {' '}
                Delicious Recipes
              </span>
            </h1>
            <p className='text-muted-foreground max-w-md text-left leading-loose md:text-lg'>
              Connect with food lovers worldwide. Share your culinary creations,
              discover new flavors, and build your personal cookbook with
              thousands of tested recipes.
            </p>
            <div className='w-md flex relative'>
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
          <div className='flex-1 order-1 lg:order-2'>
            <div className='lg:w-full lg:h-full aspect-auto relative overflow-hidden mx-auto rounded-4xl!'>
              <Image
                src={'/hero.png'}
                alt='Group sharing recipess'
                width={500}
                height={500}
                className='object-cover object-bottom rounded-4xl'
              />
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  )
}

export default Hero2
