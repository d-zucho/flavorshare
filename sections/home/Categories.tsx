import CategoryCard from '@/components/CategoryCard'
import MaxWidthWrapper from '@/components/MaxWidthWrapper'
import SectionHeader from '@/components/SectionHeader'
import { CATEGORIES } from '@/constants'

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
        </div>
      </MaxWidthWrapper>
    </section>
  )
}

export default CategoriesSection
