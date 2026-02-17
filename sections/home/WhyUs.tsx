import MaxWidthWrapper from '@/components/MaxWidthWrapper'
import SectionHeader from '@/components/SectionHeader'
import WhyUsCard from '@/components/WhyUsCard'
import { WHY_US_FEATURES } from '@/constants'
import React from 'react'

const WhyUsSection = () => {
  return (
    <section className='py-24 w-full bg-linear-to-b from-[#FFFBE6] to-white'>
      <MaxWidthWrapper>
        <SectionHeader
          title='Everything You Need to Cook Better'
          subtitle='Why choose flavorshare'
        >
          <p className='text-muted-foreground max-w-xl text-center'>
            Powerful features designed to make cooking and sharing recipes
            effortless and enjoyable.
          </p>
        </SectionHeader>

        <div className='grid grid-cols-1 max-md:mx-auto md:grid-cols-2 lg:grid-cols-3 gap-12 max-md:w-sm!'>
          {WHY_US_FEATURES.map((featuire, index) => (
            <WhyUsCard
              key={index}
              title={featuire.title}
              description={featuire.description}
              icon={featuire.icon}
            />
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  )
}

export default WhyUsSection
