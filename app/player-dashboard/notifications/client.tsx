'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NOTIFICATIONS } from '@/store/playerDashboard'

type NotiTab =
  | 'All'
  | 'Unread'
  | 'Reports'
  | 'Camp'
  | 'Messages'
  | 'Opportunities'
  | 'System'

const ICON_MAP: Record<string, string> = {
  report: '📋',
  camp: '📅',
  eye: '👁️',
  message: '💬',
  trophy: '🏆',
  megaphone: '📣',
  shield: '🛡️',
  video: '🎥',
}

export function NotificationsClient() {
  const [tab, setTab] = useState<NotiTab>('All')
  const unread = NOTIFICATIONS.filter((n) => n.unread).length

  const filtered =
    tab === 'All'
      ? NOTIFICATIONS
      : tab === 'Unread'
        ? NOTIFICATIONS.filter((n) => n.unread)
        : NOTIFICATIONS.filter((n) => n.category === tab)

  return (
    <div className='p-4 sm:p-6 space-y-5'>
      {/* Header */}
      <div className='flex items-start justify-between gap-4'>
        <div>
          <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
            Notifications
          </h1>
          <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
            Stay updated with everything that matters
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <button className='flex items-center gap-1.5 rounded-lg border border-[var(--dash-border)] px-3 py-2 text-[var(--dash-text-muted)] text-[12px] font-semibold transition-colors hover:text-[var(--dash-text)]'>
            <Settings className='h-3.5 w-3.5' /> Notification Settings
          </button>
        </div>
      </div>

      {/* Tabs + mark all */}
      <div className='flex items-center justify-between gap-3 flex-wrap'>
        <div className='flex overflow-x-auto [&::-webkit-scrollbar]:hidden gap-2'>
          {(
            [
              'All',
              'Unread',
              'Reports',
              'Camp',
              'Messages',
              'Opportunities',
              'System',
            ] as NotiTab[]
          ).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors',
                tab === t
                  ? 'bg-[#b4ff39] text-[#001c10]'
                  : 'border border-[var(--dash-border)] text-[var(--dash-text-muted)] hover:text-[var(--dash-text)]',
              )}
            >
              {t}
              {t === 'Unread' && unread > 0 && (
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none',
                    tab === t
                      ? 'bg-[#001c10] text-[#b4ff39]'
                      : 'bg-[#b4ff39] text-[#001c10]',
                  )}
                >
                  {unread}
                </span>
              )}
            </button>
          ))}
        </div>
        <button className='text-[#b4ff39] text-[12px] font-bold shrink-0'>
          Mark all as read
        </button>
      </div>

      {/* List */}
      <div className='space-y-2'>
        {filtered.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className={cn(
              'flex items-start gap-4 rounded-2xl border p-4 transition-colors',
              n.unread
                ? 'border-[#b4ff39]/20 bg-[#b4ff39]/5'
                : 'border-[var(--dash-border)] bg-[var(--dash-surface)]',
            )}
          >
            <div
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base',
                n.unread ? 'bg-[#b4ff39]/15' : 'bg-[var(--dash-border)]/40',
              )}
            >
              {ICON_MAP[n.icon] ?? '🔔'}
            </div>
            <div className='flex-1 min-w-0'>
              <div className='flex items-start justify-between gap-2'>
                <p
                  className={cn(
                    'text-[13px] font-bold leading-snug',
                    n.unread
                      ? 'text-[var(--dash-text)]'
                      : 'text-[var(--dash-text-muted)]',
                  )}
                >
                  {n.title}
                </p>
                <span className='text-[var(--dash-text-muted)] text-[11px] shrink-0'>
                  {n.time}
                </span>
              </div>
              <p className='text-[var(--dash-text-muted)] text-[12px] mt-0.5 leading-relaxed'>
                {n.desc}
              </p>
              <button className='mt-2 flex items-center gap-1 text-[#b4ff39] text-[11px] font-bold'>
                → {n.action}
              </button>
            </div>
            <div className='flex items-center gap-2 shrink-0'>
              {n.unread && (
                <span className='h-2 w-2 rounded-full bg-[#b4ff39]' />
              )}
              <ChevronRight className='h-4 w-4 text-[var(--dash-text-muted)]' />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
