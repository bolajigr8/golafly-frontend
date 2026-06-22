// PlayerSidebar.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Calendar,
  User,
  FileText,
  Video,
  MessageCircle,
  Bell,
  BookOpen,
  Settings,
  ChevronRight,
  ChevronLeft,
  X,
  Sun,
  Moon,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { PLAYER_USER } from '@/store/playerDashboard'

const NAV = [
  { label: 'Home', href: '/player-dashboard', icon: Home },
  { label: 'Camp', href: '/player-dashboard/camp', icon: Calendar },
  { label: 'Profile', href: '/player-dashboard/profile', icon: User },
  {
    label: 'Scout Report',
    href: '/player-dashboard/scout-report',
    icon: FileText,
  },
  { label: 'My Videos', href: '/player-dashboard/my-videos', icon: Video },
  {
    label: 'Messages',
    href: '/player-dashboard/messages',
    icon: MessageCircle,
    count: 3,
  },
  {
    label: 'Notifications',
    href: '/player-dashboard/notifications',
    icon: Bell,
    count: 4,
  },
  { label: 'My CV', href: '/player-dashboard/my-cv', icon: BookOpen },
  { label: 'Settings', href: '/player-dashboard/settings', icon: Settings },
] as const

export let openMobilePlayerSidebar: () => void = () => {}

export function PlayerSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
    openMobilePlayerSidebar = () => setMobileOpen(true)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isDark = mounted && resolvedTheme === 'dark'
  const toggleTheme = () => {
    if (!mounted) return
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  const isActive = (href: string) =>
    href === '/player-dashboard'
      ? pathname === '/player-dashboard'
      : pathname === href || pathname.startsWith(href + '/')

  const SidebarInner = ({ isMobile = false }: { isMobile?: boolean }) => {
    const showLabel = isMobile || !collapsed

    return (
      <div
        className='flex h-full flex-col'
        style={{ background: 'var(--dash-bg)' }}
      >
        {/* Brand */}
        <div
          className={cn(
            'flex items-center px-4 py-5',
            !isMobile && collapsed && 'justify-center px-0',
          )}
          style={{ borderBottom: '1px solid var(--dash-border)' }}
        >
          {showLabel ? (
            <div className='flex items-center gap-2 flex-1'>
              <span
                className='text-[11px] font-semibold tracking-[0.18em] uppercase'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                Discover. Develop.
              </span>
              <span className='text-[11px] font-bold text-[#b4ff39] tracking-wider leading-tight'>
                Get
                <br />
                Scouted.
              </span>
            </div>
          ) : (
            <div className='h-8 w-8 rounded-lg bg-[#b4ff39]/10 flex items-center justify-center'>
              <span className='text-[#b4ff39] font-bold text-xs'>GF</span>
            </div>
          )}
          {isMobile && (
            <button
              onClick={() => setMobileOpen(false)}
              className='ml-auto p-1.5 rounded-lg transition-colors hover:bg-[var(--dash-surface)]'
              style={{ color: 'var(--dash-text-muted)' }}
            >
              <X className='h-4 w-4' />
            </button>
          )}
        </div>

        {/* User card */}
        <div
          className={cn(
            'flex items-center gap-3 px-4 py-4',
            !isMobile && collapsed && 'justify-center px-0 py-4',
          )}
          style={{ borderBottom: '1px solid var(--dash-border)' }}
        >
          <div className='flex-shrink-0 h-10 w-10 rounded-full bg-[#b4ff39] flex items-center justify-center shadow-sm'>
            <span className='text-[#001c10] font-bold text-sm'>
              {PLAYER_USER.initials}
            </span>
          </div>
          <AnimatePresence initial={false}>
            {showLabel && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className='overflow-hidden min-w-0'
              >
                <p
                  className='font-semibold text-sm whitespace-nowrap'
                  style={{ color: 'var(--dash-text)' }}
                >
                  {PLAYER_USER.name}
                </p>
                <p
                  className='text-xs whitespace-nowrap mt-0.5'
                  style={{ color: 'var(--dash-text-muted)' }}
                >
                  {PLAYER_USER.position}&nbsp;·&nbsp;{PLAYER_USER.nationality}
                </p>
                <div className='mt-2 flex items-center gap-2'>
                  <div
                    className='flex-1 h-1 rounded-full overflow-hidden'
                    style={{ background: 'var(--dash-border)' }}
                  >
                    <div
                      className='h-full bg-[#b4ff39] rounded-full'
                      style={{ width: `${PLAYER_USER.profileCompletion}%` }}
                    />
                  </div>
                  <span className='text-[#b4ff39] text-[10px] font-bold whitespace-nowrap'>
                    {PLAYER_USER.profileCompletion}%
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav — scrollable, no scrollbar, promo card inside */}
        <nav
          className='flex-1 overflow-y-auto px-2 py-3'
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style>{`nav::-webkit-scrollbar { display: none; }`}</style>

          <div className='space-y-0.5'>
            {NAV.map((item) => {
              const { label, href, icon: Icon } = item
              const count = 'count' in item ? item.count : undefined
              const active = isActive(href)

              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150',
                    !isMobile && collapsed && 'justify-center px-0',
                  )}
                  style={
                    active
                      ? {
                          background: '#b4ff39',
                          color: '#001c10',
                        }
                      : {
                          color: 'var(--dash-text-muted)',
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!active) {
                      ;(e.currentTarget as HTMLElement).style.background =
                        'var(--dash-surface)'
                      ;(e.currentTarget as HTMLElement).style.color =
                        'var(--dash-text)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      ;(e.currentTarget as HTMLElement).style.background =
                        'transparent'
                      ;(e.currentTarget as HTMLElement).style.color =
                        'var(--dash-text-muted)'
                    }
                  }}
                >
                  <Icon className='h-4 w-4 shrink-0' />
                  <AnimatePresence initial={false}>
                    {showLabel && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.15 }}
                        className='flex flex-1 items-center justify-between overflow-hidden whitespace-nowrap'
                      >
                        <span className='text-sm font-semibold'>{label}</span>
                        {count != null && (
                          <span
                            className={cn(
                              'rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none',
                              active
                                ? 'bg-black/20 text-[#001c10]'
                                : 'bg-[#b4ff39] text-[#001c10]',
                            )}
                          >
                            {count}
                          </span>
                        )}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {!isMobile && collapsed && count != null && (
                    <span className='absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#b4ff39]' />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Promo card — scrolls naturally with nav */}
          <AnimatePresence initial={false}>
            {showLabel && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className='mt-30 overflow-hidden rounded-xl p-3'
                style={{
                  border: '1px solid rgba(180, 255, 57, 0.2)',
                  background: 'rgba(180, 255, 57, 0.05)',
                }}
              >
                <p
                  className='text-sm font-semibold leading-snug'
                  style={{ color: 'var(--dash-text)' }}
                >
                  Get seen.{' '}
                  <span className='text-[#b4ff39] font-bold'>Get scouted.</span>
                </p>
                <button className='mt-2.5 w-full rounded-lg bg-[#b4ff39] px-3 py-2 text-[#001c10] text-xs font-bold transition-opacity hover:opacity-90'>
                  Explore Opportunities
                </button>
                <p
                  className='mt-2 text-[10px] leading-relaxed'
                  style={{ color: 'var(--dash-text-dim)' }}
                >
                  Keep your profile updated and improve your chances of getting
                  noticed.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Theme toggle */}
        <div
          className={cn(
            'px-2 pb-3 pt-2',
            !isMobile && collapsed && 'flex justify-center',
          )}
          style={{ borderTop: '1px solid var(--dash-border)' }}
        >
          {showLabel ? (
            <button
              onClick={toggleTheme}
              className='flex w-full items-center gap-3 rounded-xl px-3 py-2.5 transition-all hover:bg-[var(--dash-surface)]'
              style={{ color: 'var(--dash-text-muted)' }}
            >
              <div className='relative h-4 w-4 shrink-0'>
                <Sun
                  className={cn(
                    'absolute inset-0 h-4 w-4 transition-all duration-300',
                    isDark
                      ? 'opacity-100 rotate-0 scale-100'
                      : 'opacity-0 rotate-90 scale-75',
                  )}
                />
                <Moon
                  className={cn(
                    'absolute inset-0 h-4 w-4 transition-all duration-300',
                    isDark
                      ? 'opacity-0 -rotate-90 scale-75'
                      : 'opacity-100 rotate-0 scale-100',
                  )}
                />
              </div>
              <span className='text-sm font-semibold whitespace-nowrap'>
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </span>
            </button>
          ) : (
            <button
              onClick={toggleTheme}
              className='flex h-10 w-10 items-center justify-center rounded-xl transition-all hover:bg-[var(--dash-surface)]'
              style={{ color: 'var(--dash-text-muted)' }}
              aria-label='Toggle theme'
            >
              <div className='relative h-4 w-4'>
                <Sun
                  className={cn(
                    'absolute inset-0 h-4 w-4 transition-all duration-300',
                    isDark
                      ? 'opacity-100 rotate-0 scale-100'
                      : 'opacity-0 rotate-90 scale-75',
                  )}
                />
                <Moon
                  className={cn(
                    'absolute inset-0 h-4 w-4 transition-all duration-300',
                    isDark
                      ? 'opacity-0 -rotate-90 scale-75'
                      : 'opacity-100 rotate-0 scale-100',
                  )}
                />
              </div>
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Desktop */}
      <div className='relative hidden shrink-0 md:block'>
        <motion.aside
          animate={{ width: collapsed ? 72 : 220 }}
          transition={{ duration: 0.2, ease: 'easeInOut' }}
          className='flex h-screen flex-col'
          style={{
            background: isDark ? '#0B0D0C' : 'var(--card)',
            borderRight: '1px solid var(--dash-border)',
          }}
        >
          <SidebarInner />
        </motion.aside>
        <button
          onClick={() => setCollapsed((p) => !p)}
          className='absolute -right-3 top-6 z-50 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-colors hover:bg-[var(--dash-surface)]'
          style={{
            border: '1px solid var(--dash-border)',
            background: 'var(--dash-bg)',
            color: 'var(--dash-text-muted)',
          }}
        >
          {collapsed ? (
            <ChevronRight className='h-3 w-3' />
          ) : (
            <ChevronLeft className='h-3 w-3' />
          )}
        </button>
      </div>

      {/* Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key='backdrop'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='fixed inset-0 z-40 bg-black/70 md:hidden'
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key='drawer'
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className='fixed inset-y-0 left-0 z-50 w-64 md:hidden'
              style={{
                background: isDark ? '#0B0D0C' : 'var(--card)',
                borderRight: '1px solid var(--dash-border)',
              }}
            >
              <SidebarInner isMobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
