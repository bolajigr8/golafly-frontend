'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  MapPin,
  Calendar,
  ArrowRight,
  User,
  Upload,
  CalendarDays,
  FileText,
  Download,
  HelpCircle,
} from 'lucide-react'
import {
  PLAYER_USER,
  CAMP,
  SCOUT_REPORT,
  MY_VIDEOS,
} from '@/store/playerDashboard'

function CountdownUnit({ val, label }: { val: string; label: string }) {
  return (
    <div className='text-center'>
      <p className='font-bold text-[#b4ff39] text-3xl sm:text-4xl leading-none'>
        {val}
      </p>
      <p className='mt-1.5 text-[9px] tracking-widest text-white/40 uppercase'>
        {label}
      </p>
    </div>
  )
}

export function HomeDashboard() {
  return (
    <div className='p-4 sm:p-6 space-y-6'>
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <p className='text-[var(--dash-text-muted)] text-sm'>Good Morning,</p>
        <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl mt-0.5'>
          {PLAYER_USER.name} 👋
        </h1>
        <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
          Here's what's happening with your journey
        </p>
      </motion.div>

      {/* Upcoming Camp Hero */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.4 }}
        className='relative overflow-hidden rounded-2xl border bg-card border-white/[0.06] bg-[var(--dash-surface)]'
      >
        <div
          className='absolute inset-0 opacity-5'
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 50%, #b4ff39 0%, transparent 60%)',
          }}
        />
        <div className='relative z-10 p-5 sm:p-7'>
          <p className='text-[#b4ff39] text-[10px] font-bold tracking-[0.2em] uppercase mb-3'>
            Upcoming Camp
          </p>
          <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5'>
            <div>
              <h2 className='text-white font-bold text-2xl sm:text-3xl leading-tight'>
                Gofly Elite{' '}
                <span className='text-[#b4ff39]'>Scouting Camp 2026</span>
              </h2>
              <div className='flex flex-wrap items-center gap-4 mt-3 text-white/60 text-sm'>
                <span className='flex items-center gap-1.5'>
                  <MapPin className='h-3.5 w-3.5 text-[#b4ff39]' />
                  {CAMP.location}
                </span>
                <span className='flex items-center gap-1.5'>
                  <Calendar className='h-3.5 w-3.5 text-[#b4ff39]' />
                  {CAMP.startDate.split(' ').slice(0, 1)} – {CAMP.endDate}
                </span>
              </div>
              <Link
                href='/player/camp'
                className='mt-4 inline-flex items-center gap-2 rounded-lg bg-[#b4ff39] px-5 py-2.5 text-[#001c10] font-bold text-sm transition-opacity hover:opacity-90'
              >
                <ArrowRight className='h-4 w-4' /> View Camp Details
              </Link>
            </div>
            <div className='flex flex-col items-center sm:items-end gap-3'>
              <p className='text-white/40 text-[10px] tracking-widest uppercase'>
                Camp Starts In
              </p>
              <div className='flex items-center gap-5 sm:gap-6'>
                <CountdownUnit val={CAMP.countdownDays} label='Days' />
                <CountdownUnit val={CAMP.countdownHrs} label='Hrs' />
                <CountdownUnit val={CAMP.countdownMins} label='Mins' />
                <CountdownUnit val={CAMP.countdownSecs} label='Secs' />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats row */}
      <div className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
        {[
          {
            label: 'Profile Completion',
            value: `${PLAYER_USER.profileCompletion}%`,
            sub: 'Almost there!',
            action: 'Complete Profile',
            href: '/player/profile',
            icon: '👤',
          },
          {
            label: 'Scout Report',
            value: `Ready — ${SCOUT_REPORT.overallScore}/10`,
            sub: 'From Gofly Elite Scouting Camp',
            action: 'View Report',
            href: '/player/scout-report',
            icon: '📋',
          },
          {
            label: 'Videos Uploaded',
            value: `${MY_VIDEOS.length} videos`,
            sub: 'Match, Skills & Training',
            action: 'View Videos',
            href: '/player/my-videos',
            icon: '🎥',
          },
          {
            label: 'Latest Update',
            value: 'Camp schedule released',
            sub: '1 hour ago',
            action: 'View All',
            href: '/player/notifications',
            icon: '🔔',
          },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 + i * 0.06, duration: 0.35 }}
            className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'
          >
            <div className='flex items-start justify-between'>
              <p className='text-[var(--dash-text-muted)] text-[11px] font-medium'>
                {card.label}
              </p>
              <span className='text-lg'>{card.icon}</span>
            </div>
            <p className='mt-2 text-[var(--dash-text)] font-bold text-sm sm:text-base leading-tight'>
              {card.value}
            </p>
            <p className='mt-0.5 text-[var(--dash-text-muted)] text-[11px]'>
              {card.sub}
            </p>
            <Link
              href={card.href}
              className='mt-3 flex items-center gap-1 text-[#b4ff39] text-[11px] font-bold'
            >
              <ArrowRight className='h-3 w-3' /> {card.action}
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <section className='space-y-3'>
        <h2 className='text-[var(--dash-text)] font-bold text-base'>
          Quick Actions
        </h2>
        <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6'>
          {[
            { icon: User, label: 'My Profile', href: '/player/profile' },
            { icon: Upload, label: 'Upload Video', href: '/player/my-videos' },
            { icon: CalendarDays, label: 'Camp Details', href: '/player/camp' },
            {
              icon: FileText,
              label: 'Scout Report',
              href: '/player/scout-report',
            },
            { icon: Download, label: 'Download Pass', href: '/player/camp' },
            {
              icon: HelpCircle,
              label: 'Contact Support',
              href: '/player/settings',
            },
          ].map(({ icon: Icon, label, href }) => (
            <Link
              key={label}
              href={href}
              className='flex flex-col items-center gap-2 rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] px-3 py-4 text-center transition-all hover:border-[#b4ff39]/30 hover:bg-[#b4ff39]/5'
            >
              <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-[#b4ff39]/10'>
                <Icon className='h-5 w-5 text-[#b4ff39]' />
              </div>
              <span className='text-[var(--dash-text)] text-xs font-semibold'>
                {label}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
