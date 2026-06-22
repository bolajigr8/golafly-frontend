'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  ChevronDown,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
} from 'lucide-react'
import { FaWhatsapp, FaTiktok } from 'react-icons/fa'
import { Routes, ProgramType } from '@/routes'
import { useGetProgramCategoriesAdmin } from '@/hooks/use-programs-admin'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { ThemeToggle } from '@/components/shared/theme-toggle'

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/golafly/',
    icon: Instagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61589922166546',
    icon: Facebook,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@golafly?si=cFqwkcYCy1q9yuZ5',
    icon: Youtube,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/68992893',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    href: 'https://x.com/golafly?s=20',
    icon: Twitter,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@golafly',
    icon: FaTiktok,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/447466398696',
    icon: FaWhatsapp,
  },
]

const Navbar = () => {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProgramsDropdownOpen, setIsProgramsDropdownOpen] = useState(false)
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false)

  // Fetch categories dynamically
  const { data: categoriesResponse } = useGetProgramCategoriesAdmin()
  const categories = (categoriesResponse?.data || []).filter(
    (cat: any) => cat.status,
  )

  const isActive = (path: string) => pathname === path
  const isProgramsActive = () =>
    categories.some(
      (cat: any) => pathname === Routes.programLandingCategory(cat.slug),
    )
  const isCompanyActive = () =>
    pathname === Routes.about ||
    pathname === Routes.blog ||
    pathname === '/partner'

  const applyNowUrl = Routes.applyNow

  return (
    <>
      {/* Desktop Navbar */}
      <nav className='hidden lg:block fixed top-0 left-0 right-0 z-50 bg-nav-bg py-3 backdrop-blur-sm'>
        <div className='container-custom flex items-center justify-between px-custom'>
          {/* Logo Section */}
          <Link href={Routes.home} className='flex items-center gap-2'>
            <img src='/golaflyIcon.png' alt='Golafly Logo' className='w-20' />
            <span className='text-lp-text-heading font-bold text-lg tracking-[2px] uppercase'>
              GOLAFLY
            </span>
          </Link>

          {/* Navigation Links */}
          <div className='flex gap-8 items-start'>
            <Link href={Routes.home} className='flex flex-col relative'>
              <span
                className={`font-semibold text-sm uppercase transition-colors ${
                  isActive(Routes.home)
                    ? 'text-brand-gold-main'
                    : 'text-nav-text hover:text-brand-gold-main'
                }`}
              >
                Home
              </span>
              {isActive(Routes.home) && (
                <div className='absolute bottom-[-8px] left-0 right-0 h-[2px] bg-brand-gold-main' />
              )}
            </Link>
            <Popover>
              <PopoverTrigger className='flex flex-col relative'>
                <span
                  className={`font-semibold text-sm uppercase transition-colors flex items-center gap-1 ${
                    isProgramsActive()
                      ? 'text-brand-gold-main'
                      : 'text-nav-text hover:text-brand-gold-main'
                  }`}
                >
                  Programs
                  <ChevronDown className='size-3' />
                </span>
                {isProgramsActive() && (
                  <div className='absolute bottom-[-8px] left-0 right-0 h-[2px] bg-brand-gold-main' />
                )}
              </PopoverTrigger>
              <PopoverContent className='w-[220px] bg-nav-dropdown backdrop-blur-sm border border-nav-border p-2'>
                <div className='flex flex-col'>
                  {categories.length > 0 ? (
                    categories.map((cat: any) => (
                      <Link
                        key={cat.id}
                        href={Routes.programLandingCategory(cat.slug)}
                        className={`px-3 py-2 text-sm hover:bg-nav-hover rounded transition-colors ${
                          isActive(Routes.programLandingCategory(cat.slug))
                            ? 'text-brand-gold-main'
                            : 'text-nav-text hover:text-brand-gold-main'
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {cat.name}
                      </Link>
                    ))
                  ) : (
                    <p className='px-3 py-2 text-xs text-lp-text-muted'>
                      Loading...
                    </p>
                  )}
                </div>
              </PopoverContent>
            </Popover>
            <Link href={Routes.offers} className='flex flex-col relative'>
              <span
                className={`font-semibold text-sm uppercase transition-colors ${
                  isActive(Routes.offers)
                    ? 'text-brand-gold-main'
                    : 'text-nav-text hover:text-brand-gold-main'
                }`}
              >
                Offers
              </span>
              {isActive(Routes.offers) && (
                <div className='absolute bottom-[-8px] left-0 right-0 h-[2px] bg-brand-gold-main' />
              )}
            </Link>
            <Link href={Routes.academy} className='flex flex-col relative'>
              <span
                className={`font-semibold text-sm uppercase transition-colors ${
                  isActive(Routes.academy)
                    ? 'text-brand-gold-main'
                    : 'text-nav-text hover:text-brand-gold-main'
                }`}
              >
                Academies
              </span>
              {isActive(Routes.academy) && (
                <div className='absolute bottom-[-8px] left-0 right-0 h-[2px] bg-brand-gold-main' />
              )}
            </Link>
            <Popover>
              <PopoverTrigger className='flex flex-col relative'>
                <span
                  className={`font-semibold text-sm uppercase transition-colors flex items-center gap-1 ${
                    isCompanyActive()
                      ? 'text-brand-gold-main'
                      : 'text-nav-text hover:text-brand-gold-main'
                  }`}
                >
                  Company
                  <ChevronDown className='size-3' />
                </span>
                {isCompanyActive() && (
                  <div className='absolute bottom-[-8px] left-0 right-0 h-[2px] bg-brand-gold-main' />
                )}
              </PopoverTrigger>
              <PopoverContent className='w-[220px] bg-nav-dropdown backdrop-blur-sm border border-nav-border p-2'>
                <div className='flex flex-col'>
                  <Link
                    href={Routes.about}
                    className={`px-3 py-2 text-sm hover:bg-nav-hover rounded transition-colors ${
                      isActive(Routes.about)
                        ? 'text-brand-gold-main'
                        : 'text-nav-text hover:text-brand-gold-main'
                    }`}
                  >
                    About Us
                  </Link>
                  <Link
                    href={Routes.blog}
                    className={`px-3 py-2 text-sm hover:bg-nav-hover rounded transition-colors ${
                      isActive(Routes.blog)
                        ? 'text-brand-gold-main'
                        : 'text-nav-text hover:text-brand-gold-main'
                    }`}
                  >
                    Blog
                  </Link>
                  <Link
                    href={Routes.faq}
                    className={`px-3 py-2 text-sm hover:bg-nav-hover rounded transition-colors ${
                      isActive(Routes.faq)
                        ? 'text-brand-gold-main'
                        : 'text-nav-text hover:text-brand-gold-main'
                    }`}
                  >
                    FAQ
                  </Link>
                  <Link
                    href='/partner'
                    className={`px-3 py-2 text-sm hover:bg-nav-hover rounded transition-colors ${
                      isActive('/partner')
                        ? 'text-brand-gold-main'
                        : 'text-nav-text hover:text-brand-gold-main'
                    }`}
                  >
                    Partner with Us
                  </Link>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Contact & CTA Section */}
          <div className='flex items-center gap-6'>
            <div className='flex flex-col items-end text-right'>
              <p className='text-nav-text-muted text-xs leading-[16.8px]'>
                +44 7466 398696
              </p>
              <p className='text-nav-text-muted text-xs leading-[16.8px]'>
                contact@golafly.com
              </p>
              <a
                href='https://calendly.com/golafly-ltd/30min'
                target='_blank'
                rel='noopener noreferrer'
                className='mt-1 text-nav-text-muted text-xs leading-[16.8px] underline underline-offset-2 hover:text-brand-gold-main transition-colors'
              >
                Book a call
              </a>
              <div className='mt-2 flex items-center gap-2'>
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={name}
                    className='text-nav-text-muted hover:text-brand-gold-main transition-colors'
                  >
                    <Icon className='size-3.5' />
                  </a>
                ))}
              </div>
            </div>
            <ThemeToggle />
            <Link href={applyNowUrl} className='btn-primary'>
              APPLY NOW
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className='lg:hidden fixed top-0 left-0 right-0 z-50 bg-nav-bg border-b border-nav-border backdrop-blur-md'>
        <div className='flex items-center justify-between px-4 py-3'>
          {/* Logo Section */}

          <Link href={Routes.home} className='flex items-center gap-2'>
            <img src='/golaflyIcon.png' alt='Golafly Logo' className='w-20' />
            <span className='text-lp-text-heading font-bold text-sm tracking-[1.5px] uppercase'>
              GOLAFLY
            </span>
          </Link>

          {/* Right Section - Apply Now + Menu */}
          <div className='flex items-center gap-2'>
            <ThemeToggle />
            <Link
              href={applyNowUrl}
              className='btn-primary !px-4 !py-0 !h-[36px] !min-h-[auto] !min-w-[auto] !text-xs'
            >
              Apply now
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='btn-outline !px-2 !py-0 !h-[36px] !min-h-[auto] !min-w-[auto] !text-xs '
              aria-label='Toggle menu'
            >
              {isMobileMenuOpen ? (
                <X className='size-5 text-nav-text' />
              ) : (
                <Menu className='size-5 text-nav-text' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className='bg-nav-dropdown border-t border-nav-border'>
            <div className='flex flex-col divide-y divide-nav-border'>
              <Link
                href={Routes.home}
                className={`font-semibold text-sm uppercase px-4 py-3 hover:bg-nav-hover transition-colors ${
                  isActive(Routes.home)
                    ? 'text-brand-gold-main'
                    : 'text-nav-text hover:text-brand-gold-main'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>

              <div>
                <button
                  onClick={() =>
                    setIsProgramsDropdownOpen(!isProgramsDropdownOpen)
                  }
                  className={`w-full font-semibold text-sm uppercase px-4 py-3 hover:bg-nav-hover transition-colors flex items-center justify-between ${
                    isProgramsActive()
                      ? 'text-brand-gold-main'
                      : 'text-nav-text hover:text-brand-gold-main'
                  }`}
                >
                  <span>Programs</span>
                  <ChevronDown
                    className={`size-4 transition-transform ${
                      isProgramsDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isProgramsDropdownOpen && (
                  <div className='bg-nav-hover flex flex-col'>
                    {categories.length > 0 ? (
                      categories.map((cat: any) => (
                        <Link
                          key={cat.id}
                          href={Routes.programLandingCategory(cat.slug)}
                          className={`text-sm px-8 py-2.5 hover:bg-nav-hover transition-colors ${
                            isActive(Routes.programLandingCategory(cat.slug))
                              ? 'text-brand-gold-main'
                              : 'text-nav-text-muted hover:text-brand-gold-main'
                          }`}
                          onClick={() => {
                            setIsMobileMenuOpen(false)
                            setIsProgramsDropdownOpen(false)
                          }}
                        >
                          {cat.name}
                        </Link>
                      ))
                    ) : (
                      <p className='text-xs px-8 py-2.5 text-lp-text-muted'>
                        Loading...
                      </p>
                    )}
                  </div>
                )}
              </div>

              <Link
                href={Routes.offers}
                className={`font-semibold text-sm uppercase px-4 py-3 hover:bg-nav-hover transition-colors ${
                  isActive(Routes.offers)
                    ? 'text-brand-gold-main'
                    : 'text-nav-text hover:text-brand-gold-main'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Offers
              </Link>

              <Link
                href={Routes.academy}
                className={`font-semibold text-sm uppercase px-4 py-3 hover:bg-nav-hover transition-colors ${
                  isActive(Routes.academy)
                    ? 'text-brand-gold-main'
                    : 'text-nav-text hover:text-brand-gold-main'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Academies
              </Link>

              <div>
                <button
                  onClick={() =>
                    setIsCompanyDropdownOpen(!isCompanyDropdownOpen)
                  }
                  className={`w-full font-semibold text-sm uppercase px-4 py-3 hover:bg-nav-hover transition-colors flex items-center justify-between ${
                    isCompanyActive()
                      ? 'text-brand-gold-main'
                      : 'text-nav-text hover:text-brand-gold-main'
                  }`}
                >
                  <span>Company</span>
                  <ChevronDown
                    className={`size-4 transition-transform ${
                      isCompanyDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isCompanyDropdownOpen && (
                  <div className='bg-nav-hover flex flex-col'>
                    <Link
                      href={Routes.about}
                      className={`text-sm px-8 py-2.5 hover:bg-nav-hover transition-colors ${
                        isActive(Routes.about)
                          ? 'text-brand-gold-main'
                          : 'text-nav-text-muted hover:text-brand-gold-main'
                      }`}
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        setIsCompanyDropdownOpen(false)
                      }}
                    >
                      About Us
                    </Link>
                    <Link
                      href={Routes.blog}
                      className={`text-sm px-8 py-2.5 hover:bg-nav-hover transition-colors ${
                        isActive(Routes.blog)
                          ? 'text-brand-gold-main'
                          : 'text-nav-text-muted hover:text-brand-gold-main'
                      }`}
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        setIsCompanyDropdownOpen(false)
                      }}
                    >
                      Blog
                    </Link>
                    <Link
                      href={Routes.faq}
                      className={`text-sm px-8 py-2.5 hover:bg-nav-hover transition-colors ${
                        isActive(Routes.faq)
                          ? 'text-brand-gold-main'
                          : 'text-nav-text-muted hover:text-brand-gold-main'
                      }`}
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        setIsCompanyDropdownOpen(false)
                      }}
                    >
                      FAQ
                    </Link>
                    <Link
                      href='/partner'
                      className={`text-sm px-8 py-2.5 hover:bg-nav-hover transition-colors ${
                        isActive('/partner')
                          ? 'text-brand-gold-main'
                          : 'text-nav-text-muted hover:text-brand-gold-main'
                      }`}
                      onClick={() => {
                        setIsMobileMenuOpen(false)
                        setIsCompanyDropdownOpen(false)
                      }}
                    >
                      Partner with Us
                    </Link>
                  </div>
                )}
              </div>

              <div className='px-4 py-4 bg-nav-hover'>
                <p className='text-nav-text-muted text-xs mb-1.5'>
                  +44 7466 398696
                </p>
                <p className='text-nav-text-muted text-xs'>
                  contact@golafly.com
                </p>
                <a
                  href='https://calendly.com/golafly-ltd/30min'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='mt-1 inline-block text-nav-text-muted text-xs underline underline-offset-2 hover:text-brand-gold-main transition-colors'
                >
                  Book a call
                </a>
                <div className='mt-2 flex items-center gap-2'>
                  {socialLinks.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={name}
                      className='text-nav-text-muted hover:text-brand-gold-main transition-colors'
                    >
                      <Icon className='size-4' />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}

export default Navbar
