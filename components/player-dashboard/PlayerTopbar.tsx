// PlayerTopbar.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Bell, ChevronRight, Menu, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PLAYER_USER, NOTIFICATIONS } from '@/store/playerDashboard'
import { openMobilePlayerSidebar } from './PlayerSidebar'

const ROUTE_LABELS: Record<string, string> = {
  '/player-dashboard': 'Home',
  '/player-dashboard/camp': 'Camp',
  '/player-dashboard/profile': 'Profile',
  '/player-dashboard/scout-report': 'Scout Report',
  '/player-dashboard/my-videos': 'My Videos',
  '/player-dashboard/messages': 'Messages',
  '/player-dashboard/notifications': 'Notifications',
  '/player-dashboard/my-cv': 'My CV',
  '/player-dashboard/settings': 'Settings',
}

export function PlayerTopbar() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentLabel = ROUTE_LABELS[pathname] ?? 'Dashboard'
  const isHome = pathname === '/player-dashboard'
  const unread = NOTIFICATIONS.filter((n) => n.unread).length
  const isDark = mounted && resolvedTheme === 'dark'

  const toggleTheme = () => {
    if (!mounted) return
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className='flex h-14 shrink-0 items-center justify-between border-b border-[var(--dash-border)] bg-[var(--dash-bg)] px-4 sm:px-6'>
      {/* Left — hamburger + breadcrumb */}
      <div className='flex items-center gap-3'>
        <button
          className='rounded-lg p-1.5 text-[var(--dash-text)] transition-colors hover:bg-[var(--dash-surface)] md:hidden'
          onClick={() => openMobilePlayerSidebar()}
          aria-label='Open menu'
        >
          <Menu className='h-5 w-5' />
        </button>
        <nav className='flex items-center gap-1.5 font-mono text-[12px]'>
          <Link
            href='/player-dashboard'
            className='text-[var(--dash-text-muted)] transition-colors hover:text-[var(--dash-text)]'
          >
            Home
          </Link>
          {!isHome && (
            <>
              <ChevronRight className='h-3 w-3 text-[var(--dash-text-muted)]' />
              <span className='font-semibold text-[#b4ff39]'>
                {currentLabel}
              </span>
            </>
          )}
        </nav>
      </div>

      {/* Right — actions */}
      <div className='flex items-center gap-1 sm:gap-2'>
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className='relative inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--dash-text-muted)] transition-all hover:bg-[var(--dash-surface)] hover:text-[var(--dash-text)]'
          aria-label='Toggle theme'
        >
          <Sun
            className={cn(
              'absolute h-4 w-4 transition-all duration-300',
              isDark
                ? 'opacity-100 rotate-0 scale-100'
                : 'opacity-0 rotate-90 scale-75',
            )}
          />
          <Moon
            className={cn(
              'absolute h-4 w-4 transition-all duration-300',
              isDark
                ? 'opacity-0 -rotate-90 scale-75'
                : 'opacity-100 rotate-0 scale-100',
            )}
          />
        </button>

        {/* Divider */}
        <div className='mx-1 h-5 w-px bg-[var(--dash-border)]' />

        {/* Bell */}
        <Link
          href='/player-dashboard/notifications'
          className='relative rounded-lg p-1.5 text-[var(--dash-text)] transition-colors hover:bg-[var(--dash-surface)]'
        >
          <Bell className='h-5 w-5' />
          {unread > 0 && (
            <span className='absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#b4ff39] font-mono text-[9px] font-bold text-[#001c10]'>
              {unread}
            </span>
          )}
        </Link>

        {/* User */}
        <Link
          href='/player-dashboard/profile'
          className='flex items-center gap-2.5 rounded-xl px-2 py-1 transition-colors hover:bg-[var(--dash-surface)]'
        >
          <div className='flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#b4ff39]'>
            <span className='font-bold text-sm text-[#001c10]'>
              {PLAYER_USER.initials}
            </span>
          </div>
          <div className='hidden text-left sm:block'>
            <p className='text-[13px] font-bold leading-tight text-[var(--dash-text)]'>
              {PLAYER_USER.name}
            </p>
            <p className='font-mono text-[10px] leading-tight text-[var(--dash-text-muted)]'>
              {PLAYER_USER.position} · {PLAYER_USER.profileCompletion}% Complete
            </p>
          </div>
        </Link>
      </div>
    </header>
  )
}
