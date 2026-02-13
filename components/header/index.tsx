import Link from 'next/link'
import MaxWidthWrapper from '../MaxWidthWrapper'
import Image from 'next/image'
import { NAV_LINKS } from '@/constants'
import { buttonVariants } from '../ui/button'
import MobileNav from './MobileNav'

const Header = () => {
  return (
    <header className='py-5 bg-white shadow-sm'>
      <MaxWidthWrapper>
        <div className='flex justify-between items-center'>
          {/* Logo */}
          <div className='flex items-center'>
            <div>
              <div className='w-fit py-3 px-4 size-12 bg-linear-to-r from-primary to-primary/70 flex items-center justify-center rounded-md border border-orage-500 shrink-0'>
                <Image
                  src='/icons/logo.png'
                  alt='Flavor Share Logo'
                  width={20}
                  height={40}
                  className='shrink-0'
                />
              </div>
            </div>
            <Link href='/' className='ml-2 font-bold text-2xl'>
              FlavorShare
            </Link>

            {/* Navigation Links */}
            <nav className='hidden lg:flex items-center gap-6 ml-4'>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className='text-nav-link font-medium hover:text-primary duration-300 transition-colors'
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className='hidden lg:flex items-center gap-6'>
            <Link
              href={'/'}
              className={buttonVariants({
                variant: 'default',
              })}
            >
              Get Started
            </Link>
            <Link
              className={buttonVariants({
                variant: 'outline',
                className: 'min-w-30',
              })}
              href={'/'}
            >
              Sign In
            </Link>
          </div>
          <div className='lg:hidden flex items-center justify-center hover:cursor-pointer'>
            <MobileNav />
          </div>
        </div>
      </MaxWidthWrapper>
    </header>
  )
}

export default Header
