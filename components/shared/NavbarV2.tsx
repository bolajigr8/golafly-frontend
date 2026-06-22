'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Sun,
  Moon,
  Menu,
  X,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from 'lucide-react'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'
import { Routes } from '@/routes'
import {
  LANGS,
  setGoogleTranslateLanguage,
  getActiveLang,
  type LangCode,
} from './google-translate'
import { useGetProgramCategoriesAdmin } from '@/hooks/use-programs-admin'

const SOCIAL_LINKS = [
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
  { name: 'Twitter', href: 'https://x.com/golafly?s=20', icon: Twitter },
  { name: 'TikTok', href: 'https://www.tiktok.com/@golafly', icon: FaTiktok },
  { name: 'WhatsApp', href: 'https://wa.me/447466398696', icon: FaWhatsapp },
]

const NAVBAR_SOCIALS = SOCIAL_LINKS.filter((s) =>
  ['Instagram', 'Facebook', 'LinkedIn', 'Twitter'].includes(s.name),
)

type Category = {
  id: number | string
  name: string
  slug: string
  status?: boolean
}

const COMPANY_LINKS = [
  { label: 'About Us', href: Routes.about },
  { label: 'Blog', href: Routes.blog },
  { label: 'FAQ', href: Routes.faq },
]

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()
  const { data: categoriesResponse } = useGetProgramCategoriesAdmin()
  const categories: Category[] = (
    (categoriesResponse?.data || []) as Category[]
  ).filter((cat) => cat.status)

  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [programsOpen, setProgramsOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<
    null | 'programs' | 'company'
  >(null)
  const [activeLang, setActiveLang] = useState<LangCode>('en')

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
    setActiveLang(getActiveLang())
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false)
    setProgramsOpen(false)
    setCompanyOpen(false)
    setLangOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const isDark = mounted && resolvedTheme === 'dark'
  const toggleTheme = () => {
    if (!mounted) return
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  const isActive = (path: string) => pathname === path
  const isProgramsActive = () =>
    categories.some(
      (cat) => pathname === Routes.programLandingCategory(cat.slug),
    )
  const isCompanyActive = () =>
    COMPANY_LINKS.some((link) => pathname === link.href)

  const navLinks = [
    { name: 'Home', href: Routes.home, active: isActive(Routes.home) },
    { name: 'Offers', href: Routes.offers, active: isActive(Routes.offers) },
    {
      name: 'Academies',
      href: Routes.academy,
      active: isActive(Routes.academy),
    },
  ]

  return (
    <>
      <header className='fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4'>
        <motion.nav
          className={cn(
            'relative flex h-full w-full items-center gap-4 rounded-full border px-4 py-2.5 backdrop-blur-[9px] transition-all duration-300 sm:gap-6 sm:px-6 sm:py-3',
            'border-black/10 bg-white/85 text-zinc-900 dark:border-white/10 dark:bg-black/80 dark:text-zinc-50',
            scrolled && 'shadow-md shadow-black/5',
          )}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Brand */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link href={Routes.home} className='flex shrink-0 items-center'>
              <img
                alt='Golafly'
                src='/golafly/logo.png'
                className='h-10 object-contain sm:h-12'
              />
            </Link>
          </motion.div>

          {/* Desktop links */}
          <div className='hidden gap-6 font-mono text-xs font-normal tracking-wider lg:flex lg:gap-7'>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
              >
                <Link
                  href={link.href}
                  className={cn(
                    'relative uppercase transition-colors hover:text-[#a3ff00]',
                    'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#a3ff00] after:transition-all after:duration-300 hover:after:w-full',
                    link.active && 'text-[#a3ff00] after:w-full',
                  )}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}

            {/* Programs dropdown */}
            <div
              className='relative'
              onMouseEnter={() => setProgramsOpen(true)}
              onMouseLeave={() => setProgramsOpen(false)}
            >
              <button
                type='button'
                onClick={() => setProgramsOpen((o) => !o)}
                aria-expanded={programsOpen}
                aria-haspopup='menu'
                className={cn(
                  'relative flex items-center gap-1 uppercase tracking-wider transition-colors hover:text-[#a3ff00]',
                  'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#a3ff00] after:transition-all after:duration-300 hover:after:w-full',
                  isProgramsActive() && 'text-[#a3ff00] after:w-full',
                )}
              >
                Programs
                <ChevronDown
                  className={cn(
                    'size-3 transition-transform',
                    programsOpen && 'rotate-180',
                  )}
                  strokeWidth={2}
                />
              </button>

              <AnimatePresence>
                {programsOpen && (
                  <motion.div
                    className='absolute left-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900'
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className='flex flex-col py-1.5'>
                      {categories.length === 0 && (
                        <span className='px-4 py-2.5 text-[12px] text-zinc-500'>
                          No programs available
                        </span>
                      )}
                      {categories.map((cat) => {
                        const href = Routes.programLandingCategory(cat.slug)
                        const active = isActive(href)
                        return (
                          <Link
                            key={cat.id}
                            href={href}
                            onClick={() => setProgramsOpen(false)}
                            className={cn(
                              'px-4 py-2.5 text-[12px] font-medium tracking-wider transition-colors hover:bg-[#a3ff00]/10 hover:text-[#a3ff00]',
                              active && 'bg-[#a3ff00]/10 text-[#a3ff00]',
                            )}
                          >
                            {cat.name}
                          </Link>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Company dropdown */}
            <div
              className='relative'
              onMouseEnter={() => setCompanyOpen(true)}
              onMouseLeave={() => setCompanyOpen(false)}
            >
              <button
                type='button'
                onClick={() => setCompanyOpen((o) => !o)}
                aria-expanded={companyOpen}
                aria-haspopup='menu'
                className={cn(
                  'relative flex items-center gap-1 uppercase tracking-wider transition-colors hover:text-[#a3ff00]',
                  'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#a3ff00] after:transition-all after:duration-300 hover:after:w-full',
                  isCompanyActive() && 'text-[#a3ff00] after:w-full',
                )}
              >
                Company
                <ChevronDown
                  className={cn(
                    'size-3 transition-transform',
                    companyOpen && 'rotate-180',
                  )}
                  strokeWidth={2}
                />
              </button>

              <AnimatePresence>
                {companyOpen && (
                  <motion.div
                    className='absolute left-0 top-full z-50 mt-3 w-52 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900'
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className='flex flex-col py-1.5'>
                      {COMPANY_LINKS.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setCompanyOpen(false)}
                          className={cn(
                            'px-4 py-2.5 text-[12px] font-medium tracking-wider transition-colors hover:bg-[#a3ff00]/10 hover:text-[#a3ff00]',
                            isActive(link.href) &&
                              'bg-[#a3ff00]/10 text-[#a3ff00]',
                          )}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className='flex-1' />

          {/* Right section */}
          <motion.div
            className='flex items-center gap-2 sm:gap-3'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            {/* Socials — desktop (visible in both light and dark mode) */}
            {mounted && (
              <div className='hidden gap-1 lg:flex'>
                {NAVBAR_SOCIALS.map(({ name, href, icon: Icon }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={name}
                    className='inline-flex size-8 items-center justify-center rounded-lg text-zinc-500 transition-all hover:bg-black/5 hover:text-[#76B900] dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-[#a3ff00]'
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Icon className='size-4' />
                  </motion.a>
                ))}
              </div>
            )}

            {/* Language picker — desktop */}
            <div className='relative hidden sm:block'>
              <motion.button
                onClick={() => setLangOpen((o) => !o)}
                className='flex items-center gap-1.5 rounded-full border border-black/10 px-2.5 py-1.5 text-xs tracking-wider transition-all hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5'
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-label='Select language'
              >
                <Globe className='size-3.5' strokeWidth={1.5} />
                <span>
                  {LANGS.find((l) => l.code === activeLang)?.flag ?? '🌐'}
                </span>
                <span className='uppercase'>
                  {activeLang === 'zh-CN' ? 'ZH' : activeLang.toUpperCase()}
                </span>
              </motion.button>

              <AnimatePresence>
                {langOpen && (
                  <>
                    <div
                      className='fixed inset-0 z-40'
                      onClick={() => setLangOpen(false)}
                    />
                    <motion.div
                      className='absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900'
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className='max-h-72 overflow-y-auto py-1'>
                        {LANGS.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setActiveLang(lang.code)
                              setGoogleTranslateLanguage(lang.code)
                              setLangOpen(false)
                            }}
                            className={cn(
                              'flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-[12px] transition-colors hover:bg-[#a3ff00]/10 hover:text-[#76B900] dark:hover:text-[#a3ff00]',
                              activeLang === lang.code &&
                                'bg-[#a3ff00]/10 font-semibold text-[#76B900] dark:text-[#a3ff00]',
                            )}
                          >
                            <span>{lang.flag}</span>
                            <span>{lang.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              className='inline-flex items-center justify-center rounded-full border border-black/10 p-1.5 transition-all hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5'
              aria-label='Toggle theme'
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92, rotate: 15 }}
            >
              {isDark && mounted ? (
                <Sun className='size-4' strokeWidth={1.5} />
              ) : (
                <Moon className='size-4' strokeWidth={1.5} />
              )}
            </motion.button>

            {/* Apply Now — desktop */}
            <motion.div
              className='hidden sm:block'
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href={Routes.applyNow}
                className='inline-flex items-center gap-2 rounded-full bg-[#a3ff00] px-5 py-2.5 text-xs font-bold tracking-wider text-black shadow-sm transition-all hover:shadow-[0_0_16px_rgba(183,255,0,0.45)]'
              >
                Apply Now
                <ArrowRight className='size-3' strokeWidth={2.5} />
              </Link>
            </motion.div>

            {/* Mobile lang button */}
            <div className='relative sm:hidden'>
              <motion.button
                onClick={() => setLangOpen((o) => !o)}
                className='flex items-center gap-1 rounded-full border border-black/10 px-2 py-1.5 text-xs transition-all hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5'
                whileTap={{ scale: 0.96 }}
                aria-label='Select language'
              >
                <Globe className='size-3.5' strokeWidth={1.5} />
                <span>
                  {LANGS.find((l) => l.code === activeLang)?.flag ?? '🌐'}
                </span>
              </motion.button>

              <AnimatePresence>
                {langOpen && (
                  <>
                    <div
                      className='fixed inset-0 z-40'
                      onClick={() => setLangOpen(false)}
                    />
                    <motion.div
                      className='absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900'
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className='max-h-64 overflow-y-auto py-1'>
                        {LANGS.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setActiveLang(lang.code)
                              setGoogleTranslateLanguage(lang.code)
                              setLangOpen(false)
                            }}
                            className={cn(
                              'flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-[12px] transition-colors hover:bg-[#a3ff00]/10 hover:text-[#76B900] dark:hover:text-[#a3ff00]',
                              activeLang === lang.code &&
                                'bg-[#a3ff00]/10 font-semibold text-[#76B900] dark:text-[#a3ff00]',
                            )}
                          >
                            <span>{lang.flag}</span>
                            <span>{lang.label}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger — mobile */}
            <motion.button
              onClick={() => setMenuOpen((o) => !o)}
              className='inline-flex items-center justify-center rounded-full border border-black/10 p-1.5 dark:border-white/10 lg:hidden'
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              whileTap={{ scale: 0.92 }}
            >
              {menuOpen ? (
                <X className='size-4' />
              ) : (
                <Menu className='size-4' />
              )}
            </motion.button>
          </motion.div>
        </motion.nav>
      </header>

      {/* ── Mobile slide-down menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className='fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              className='fixed inset-x-3 top-[80px] z-50 max-h-[calc(100vh-100px)] overflow-y-auto rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-black lg:hidden'
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <nav className='flex flex-col divide-y divide-black/5 dark:divide-white/5'>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.2 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center justify-between px-5 py-4 font-mono text-sm uppercase tracking-wider transition-colors',
                        link.active
                          ? 'text-[#a3ff00]'
                          : 'text-zinc-800 hover:text-[#a3ff00] dark:text-zinc-200',
                      )}
                    >
                      <span>{link.name}</span>
                      {link.active && (
                        <span className='h-1.5 w-1.5 rounded-full bg-[#a3ff00] shadow-[0_0_6px_rgba(183,255,0,0.6)]' />
                      )}
                    </Link>
                  </motion.div>
                ))}

                {/* Programs section — collapsible */}
                <div>
                  <button
                    type='button'
                    onClick={() =>
                      setMobileSection((s) =>
                        s === 'programs' ? null : 'programs',
                      )
                    }
                    className={cn(
                      'flex w-full items-center justify-between px-5 py-4 font-mono text-sm uppercase tracking-wider transition-colors',
                      isProgramsActive()
                        ? 'text-[#a3ff00]'
                        : 'text-zinc-800 hover:text-[#a3ff00] dark:text-zinc-200',
                    )}
                    aria-expanded={mobileSection === 'programs'}
                  >
                    <span>Programs</span>
                    <ChevronDown
                      className={cn(
                        'size-4 transition-transform',
                        mobileSection === 'programs' && 'rotate-180',
                      )}
                      strokeWidth={2}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSection === 'programs' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className='overflow-hidden'
                      >
                        <div className='flex flex-col bg-black/[0.02] dark:bg-white/[0.03]'>
                          {categories.length === 0 && (
                            <span className='px-8 py-3 text-xs text-zinc-500'>
                              No programs available
                            </span>
                          )}
                          {categories.map((cat) => {
                            const href = Routes.programLandingCategory(cat.slug)
                            return (
                              <Link
                                key={cat.id}
                                href={href}
                                className={cn(
                                  'px-8 py-3 text-[13px] tracking-wide transition-colors hover:text-[#a3ff00]',
                                  isActive(href)
                                    ? 'text-[#a3ff00]'
                                    : 'text-zinc-700 dark:text-zinc-300',
                                )}
                              >
                                {cat.name}
                              </Link>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Company section — collapsible */}
                <div>
                  <button
                    type='button'
                    onClick={() =>
                      setMobileSection((s) =>
                        s === 'company' ? null : 'company',
                      )
                    }
                    className={cn(
                      'flex w-full items-center justify-between px-5 py-4 font-mono text-sm uppercase tracking-wider transition-colors',
                      isCompanyActive()
                        ? 'text-[#a3ff00]'
                        : 'text-zinc-800 hover:text-[#a3ff00] dark:text-zinc-200',
                    )}
                    aria-expanded={mobileSection === 'company'}
                  >
                    <span>Company</span>
                    <ChevronDown
                      className={cn(
                        'size-4 transition-transform',
                        mobileSection === 'company' && 'rotate-180',
                      )}
                      strokeWidth={2}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileSection === 'company' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className='overflow-hidden'
                      >
                        <div className='flex flex-col bg-black/[0.02] dark:bg-white/[0.03]'>
                          {COMPANY_LINKS.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              className={cn(
                                'px-8 py-3 text-[13px] tracking-wide transition-colors hover:text-[#a3ff00]',
                                isActive(link.href)
                                  ? 'text-[#a3ff00]'
                                  : 'text-zinc-700 dark:text-zinc-300',
                              )}
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </nav>

              {/* Bottom row */}
              <div className='flex items-center justify-between gap-3 border-t border-black/5 px-5 py-4 dark:border-white/5'>
                <Link
                  href={Routes.applyNow}
                  className='flex items-center gap-2 rounded-full bg-[#a3ff00] px-4 py-2 text-xs font-bold tracking-wider text-black'
                  onClick={() => setMenuOpen(false)}
                >
                  Apply Now
                  <ArrowRight className='size-3' strokeWidth={2.5} />
                </Link>
                <button
                  onClick={toggleTheme}
                  className='flex items-center gap-2 rounded-full border border-black/10 px-3 py-2 text-xs text-zinc-800 dark:border-white/10 dark:text-zinc-200'
                >
                  {isDark && mounted ? (
                    <>
                      <Sun className='size-3.5' strokeWidth={1.5} />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className='size-3.5' strokeWidth={1.5} />
                      <span>Dark</span>
                    </>
                  )}
                </button>
              </div>

              {/* Socials */}
              <div className='border-t border-black/5 px-5 py-4 dark:border-white/5'>
                <p className='mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500'>
                  Connect with us
                </p>
                <div className='flex flex-wrap gap-2'>
                  {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={name}
                      className='inline-flex size-9 items-center justify-center rounded-lg border border-black/10 text-zinc-600 transition-colors hover:border-[#a3ff00] hover:text-[#a3ff00] dark:border-white/10 dark:text-zinc-200 dark:hover:border-[#a3ff00] dark:hover:text-[#a3ff00]'
                    >
                      <Icon className='size-4' />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
