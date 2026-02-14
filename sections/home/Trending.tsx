import MaxWidthWrapper from '@/components/MaxWidthWrapper'
import RecipeCard from '@/components/RecipeCard'
import SectionHeader from '@/components/SectionHeader'
import { buttonVariants } from '@/components/ui/button'
import { TRENDING_RECIPES } from '@/constants'
import Link from 'next/link'

const TrendingSection = () => {
  return (
    <section className='py-32 w-full max-w-full overflow-x-hidden'>
      <MaxWidthWrapper>
        <div>
          {/* <div className='w-full flex flex-col justify-center items-center gap-4 mb-12'>
            <span className='uppercase tracking-widest font-bold text-sm text-primary bg-primary-light w-fit px-4 py-1 rounded-full mx-auto'>
              Featured This Week
            </span>
            <h2 className='font-bold text-5xl'>Trending Recipes</h2>
            <p className='text-muted-foreground max-w-xl text-center'>
              Discover what the community is cooking right now. These recipes
              are loved by thousands of home chefs.
            </p>
            </div> */}
          <SectionHeader title='Trending Recipes' subtitle='Featured This Week'>
            <p className='text-muted-foreground max-w-xl text-center'>
              Discover what the community is cooking right now. These recipes
              are loved by thousands of home chefs.
            </p>
          </SectionHeader>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {TRENDING_RECIPES.map((recipe, index) => (
              <RecipeCard key={index} {...recipe} />
            ))}
          </div>
          <div className='w-fit mx-auto'>
            <Link
              href={'/'}
              className={buttonVariants({
                variant: 'default',
                className: 'mt-12 mx-auto px-12 shadow-md',
              })}
            >
              View All Recipes
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  )
}

export default TrendingSection
