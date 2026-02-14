import React from 'react'

const SectionHeader = ({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children?: React.ReactNode
}) => {
  return (
    <div className='w-full flex flex-col justify-center items-center gap-4 mb-12'>
      <span className='uppercase tracking-widest font-bold text-sm text-primary bg-primary-light w-fit px-4 py-1 rounded-full mx-auto'>
        {subtitle}
      </span>
      <h2 className='font-bold text-5xl'>{title}</h2>
      {children}
    </div>
  )
}

export default SectionHeader
