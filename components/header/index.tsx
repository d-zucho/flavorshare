import Link from 'next/link'
import MaxWidthWrapper from '../MaxWidthWrapper'
import Image from 'next/image'
import { AUTH_LINKS, NAV_LINKS } from '@/constants'
import { buttonVariants } from '../ui/button'

const Header = () => {
  return (
    <header>
      <MaxWidthWrapper>
        <div className='flex justify-between items-center'>
          {/* Logo */}
          <div className='flex items-center'>
            <div className='w-fit py-3 px-4 size-12 bg-linear-to-r from-primary to-primary/70 flex items-center justify-center rounded-md'>
              <Image
                src='/icons/logo.png'
                alt='Flavor Share Logo'
                width={20}
                height={40}
              />
            </div>
            <Link href='/' className='ml-2 font-bold text-2xl'>
              FlavLinkare
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className='flex items-center gap-6'>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className='text-nav-link hover:text-primary duration-300 transition-colors'
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className='flex items-center gap-6'>
            <Link
              href={'/'}
              className={buttonVariants({
                variant: 'default',
              })}
            >
              Get Started
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
    </header>
  )
}

export default Header
