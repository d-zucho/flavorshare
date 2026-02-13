import { NAV_LINKS } from '@/constants'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet'
import { MenuIcon } from 'lucide-react'
import Link from 'next/link'
import { buttonVariants } from '../ui/button'

const MobileNav = () => {
  return (
    <Sheet>
      <SheetTrigger asChild className='flex items-center justify-center'>
        <MenuIcon className='text-black' size={24} />
      </SheetTrigger>
      <SheetHeader className='sr-only'>
        <SheetTitle>FlavorShare</SheetTitle>
        <SheetDescription>
          The ultimate platform for sharing and discovering flavors
        </SheetDescription>
      </SheetHeader>
      <SheetContent className=''>
        <div>
          <div className='flex items-center justify-center border bg-primary-light/20 h-28 rounded-b-2xl shadow-sm mb-8'>
            {/* logo */}
            <div className='w-fit py-3 px-4 size-12 bg-linear-to-r from-primary to-primary/60 flex items-center justify-center rounded-md border border-orage-500 shrink-0'>
              <img
                src='/icons/logo.png'
                alt='Flavor Share Logo'
                width={20}
                height={40}
                className='shrink-0'
              />
            </div>
            <Link href='/' className='ml-2 font-bold text-2xl'>
              FlavorShare
            </Link>
          </div>
          <nav className='flex flex-col items-center gap-12 ml-4'>
            {NAV_LINKS.map((link) => (
              <SheetClose key={link.href} asChild>
                <Link
                  href={link.href}
                  className='text-nav-link font-medium hover:text-primary duration-300 transition-colors text-2xl'
                >
                  {link.label}
                </Link>
              </SheetClose>
            ))}
          </nav>

          <div className='flex flex-col mt-20 items-center justify-center gap-6'>
            <Link
              href={'/'}
              className={buttonVariants({
                variant: 'default',
                className: 'w-3/4 text-lg! py-6',
              })}
            >
              Get Started
            </Link>
            <Link
              className={buttonVariants({
                variant: 'outline',
                className: 'w-3/4 text-lg! py-6',
              })}
              href={'/'}
            >
              Sign In
            </Link>
          </div>
        </div>
      </SheetContent>
      <SheetFooter></SheetFooter>
    </Sheet>
  )
}

export default MobileNav
