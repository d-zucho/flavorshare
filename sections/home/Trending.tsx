import MaxWidthWrapper from '@/components/MaxWidthWrapper'
import RecipeCard from '@/components/RecipeCard'
import SectionHeader from '@/components/SectionHeader'
import { buttonVariants } from '@/components/ui/button'
import { TRENDING_RECIPES } from '@/constants'
import Link from 'next/link'

const TrendingSection = () => {
  return (
    <section className='py-24 w-full max-w-full overflow-x-hidden'>
      <MaxWidthWrapper>
        <div>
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
