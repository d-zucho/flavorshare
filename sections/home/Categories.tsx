import CategoryCard from '@/components/CategoryCard'
import MaxWidthWrapper from '@/components/MaxWidthWrapper'
import SectionHeader from '@/components/SectionHeader'
import { buttonVariants } from '@/components/ui/button'
import { CATEGORIES } from '@/constants'
import Link from 'next/link'

const CategoriesSection = () => {
  return (
    <section className='py-24 w-full bg-white'>
      <MaxWidthWrapper>
        <div>
          <SectionHeader
            title='Explore Recipe Categories'
            subtitle='Browse by Category'
          >
            <p className='text-muted-foreground max-w-xl text-center'>
              From breakfast to dinner, appetizers to desserts. Find exactly
              what you're craving.
            </p>
          </SectionHeader>

          <div className='flex flex-row flex-wrap justify-center gap-4 justify-items-center'>
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.name}
                name={category.name}
                bg={category.bg}
                imageUrl={category.imageUrl}
                link={category.link}
              />
            ))}
          </div>
          <div className='w-full flex items-center mt-12'>
            <Link
              href={'/'}
              className={buttonVariants({
                variant: 'default',
                className: 'mx-auto w-fit block relative',
              })}
            >
              <div className='absolute h-full w-full rounded-lg inset-x-0 top-0 inset-shadow-[1px_5px_8px_1px_rgba(255,255,255,0.4)]'></div>
              Explore all categories
              <div className='absolute h-full w-full rounded-lg inset-x-0 top-0 inset-shadow-[-1px_-5px_15px_-3px_rgba(0,0,0,0.3)]'></div>
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  )
}

export default CategoriesSection
