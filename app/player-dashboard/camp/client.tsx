'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  Calendar,
  Clock,
  Download,
  CheckCircle,
  CreditCard,
  Package,
  FileText,
  HelpCircle,
  Lightbulb,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { CAMP } from '@/store/playerDashboard'

type CampTab = 'My Camp' | 'Past Camps'

export function CampClient() {
  const [tab, setTab] = useState<CampTab>('My Camp')

  return (
    <div className='p-4 sm:p-6 space-y-6'>
      {/* Header */}
      <div>
        <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
          Camp
        </h1>
        <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
          Your camps, schedule and documents
        </p>
      </div>

      {/* Tabs */}
      <div className='flex border-b border-[var(--dash-border)]'>
        {(['My Camp', 'Past Camps'] as CampTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'px-4 py-2.5 text-sm font-semibold transition-colors',
              tab === t
                ? 'border-b-2 border-[#b4ff39] text-[#b4ff39]'
                : 'text-[var(--dash-text-muted)] hover:text-[var(--dash-text)]',
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className='grid grid-cols-1 gap-6 xl:grid-cols-[1fr_300px]'>
        {/* Main */}
        <div className='space-y-5'>
          {/* Camp Hero */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className='relative overflow-hidden rounded-2xl'
            style={{
              background: 'linear-gradient(135deg, #0B0D0C 0%, #121513 100%)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div className='relative z-10 p-6'>
              <h2 className='text-white font-bold text-2xl sm:text-3xl leading-tight'>
                Gofly Elite{' '}
                <span className='text-[#b4ff39]'>
                  Scouting
                  <br />
                  Camp 2026
                </span>
              </h2>
              <div className='flex flex-wrap gap-4 mt-3 text-white/60 text-sm'>
                <span className='flex items-center gap-1.5'>
                  <MapPin className='h-3.5 w-3.5 text-[#b4ff39]' />
                  {CAMP.location}
                </span>
                <span className='flex items-center gap-1.5'>
                  <Calendar className='h-3.5 w-3.5 text-[#b4ff39]' />
                  20 – 22 August 2026
                </span>
              </div>
              <div className='mt-5 flex items-center gap-8'>
                {[
                  { val: CAMP.countdownDays, label: 'Days' },
                  { val: CAMP.countdownHrs, label: 'Hrs' },
                  { val: CAMP.countdownMins, label: 'Mins' },
                  { val: CAMP.countdownSecs, label: 'Secs' },
                ].map(({ val, label }) => (
                  <div key={label} className='text-center'>
                    <p className='text-[#b4ff39] font-bold text-3xl sm:text-4xl leading-none'>
                      {val}
                    </p>
                    <p className='text-white/40 text-[9px] tracking-widest mt-1 uppercase'>
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <p className='text-white/30 text-xs mt-2'>Camp Starts In</p>
              <button className='mt-4 inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-white text-sm font-bold transition-colors hover:border-[#b4ff39]/40 hover:text-[#b4ff39]'>
                → View Full Schedule
              </button>
            </div>
          </motion.div>

          {/* Status row */}
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
            {[
              {
                icon: CheckCircle,
                label: 'Registration Status',
                value: 'Confirmed',
                color: 'text-[#b4ff39]',
              },
              {
                icon: Download,
                label: 'Camp Pass',
                value: 'Download',
                color: 'text-[#b4ff39]',
                clickable: true,
              },
              {
                icon: CreditCard,
                label: 'Payments',
                value: 'Paid in Full',
                color: 'text-[#b4ff39]',
              },
              {
                icon: Package,
                label: 'What to Bring',
                value: 'View List',
                color: 'text-[#b4ff39]',
                clickable: true,
              },
            ].map(({ icon: Icon, label, value, color, clickable }) => (
              <div
                key={label}
                className='rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-3.5'
              >
                <div className='flex items-center gap-2 mb-2'>
                  <Icon className='h-3.5 w-3.5 text-[var(--dash-text-muted)]' />
                  <span className='text-[var(--dash-text-muted)] text-[11px]'>
                    {label}
                  </span>
                </div>
                {clickable ? (
                  <button className={cn('text-sm font-bold', color)}>
                    {value}
                  </button>
                ) : (
                  <p className={cn('text-sm font-bold', color)}>{value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Schedule */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] overflow-hidden'>
            <div className='flex items-center gap-2 px-5 py-4 border-b border-[var(--dash-border)]'>
              <Clock className='h-4 w-4 text-[#b4ff39]' />
              <h3 className='text-[var(--dash-text)] font-bold text-sm'>
                Camp Schedule
              </h3>
            </div>
            <div className='overflow-x-auto'>
              <div className='grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--dash-border)] min-w-[500px]'>
                {CAMP.schedule.map((day) => (
                  <div key={day.day} className='p-4'>
                    <div className='flex items-center gap-2 mb-3'>
                      <span className='inline-block rounded-md bg-[#b4ff39] px-2 py-0.5 text-[#001c10] text-[11px] font-bold'>
                        {day.day}
                      </span>
                      <span className='text-[var(--dash-text-muted)] text-[11px]'>
                        {day.date}
                      </span>
                    </div>
                    <div className='space-y-2'>
                      {day.sessions.map((s) => (
                        <div key={s.time} className='flex items-start gap-3'>
                          <span className='text-[var(--dash-text-muted)] text-[11px] font-mono w-10 shrink-0 pt-0.5'>
                            {s.time}
                          </span>
                          <span className='text-[var(--dash-text)] text-[12px]'>
                            {s.activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className='px-5 py-3 border-t border-[var(--dash-border)] flex items-center gap-2'>
              <div className='h-3.5 w-3.5 text-[var(--dash-text-muted)]' />
              <p className='text-[var(--dash-text-muted)] text-[11px]'>
                Schedule is subject to change. You will be notified of any
                updates.
              </p>
            </div>
          </div>

          {/* Camp Info */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5'>
            <div className='flex items-center gap-2 mb-4'>
              <div className='h-4 w-4 text-[#b4ff39]' />
              <h3 className='text-[var(--dash-text)] font-bold text-sm'>
                Camp Information
              </h3>
            </div>
            <div className='grid grid-cols-2 gap-4 sm:grid-cols-4'>
              {[
                { icon: MapPin, label: 'Venue', value: CAMP.venue },
                { icon: Calendar, label: 'Check-In', value: CAMP.checkIn },
                { icon: Calendar, label: 'Check-Out', value: CAMP.checkOut },
                {
                  icon: Package,
                  label: 'What to Bring',
                  value: CAMP.whatToBring,
                },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <div className='flex items-center gap-1.5 mb-1'>
                    <Icon className='h-3.5 w-3.5 text-[#b4ff39]' />
                    <span className='text-[var(--dash-text-muted)] text-[11px]'>
                      {label}
                    </span>
                  </div>
                  <p className='text-[var(--dash-text)] text-[12px] font-semibold leading-snug'>
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <aside className='space-y-4'>
          {/* Map placeholder */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] overflow-hidden'>
            <div className='flex items-center justify-between px-4 py-3 border-b border-[var(--dash-border)]'>
              <div className='flex items-center gap-2'>
                <MapPin className='h-3.5 w-3.5 text-[#b4ff39]' />
                <span className='text-[var(--dash-text)] text-sm font-semibold'>
                  Camp Location
                </span>
              </div>
              <button className='text-[#b4ff39] text-[11px] font-bold'>
                View on Map
              </button>
            </div>
            <div className='h-36 bg-[var(--dash-border)]/30 flex items-center justify-center'>
              <MapPin className='h-8 w-8 text-[var(--dash-text-muted)]' />
            </div>
            <div className='p-4'>
              <p className='text-[var(--dash-text)] text-sm font-bold'>
                Lagos National Stadium
              </p>
              <p className='text-[var(--dash-text-muted)] text-[11px] mt-0.5'>
                Surulere, Lagos, Nigeria
              </p>
              <button className='mt-3 flex items-center gap-1.5 text-[#b4ff39] text-[11px] font-bold'>
                <MapPin className='h-3 w-3' /> Get Directions
              </button>
            </div>
          </div>

          {/* Documents */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
            <div className='flex items-center gap-2 mb-3'>
              <FileText className='h-4 w-4 text-[#b4ff39]' />
              <h3 className='text-[var(--dash-text)] text-sm font-bold'>
                Camp Documents
              </h3>
            </div>
            <div className='space-y-2'>
              {CAMP.documents.map((doc) => (
                <div
                  key={doc.name}
                  className='flex items-center justify-between gap-2 rounded-lg border border-[var(--dash-border)] px-3 py-2.5'
                >
                  <div className='flex items-center gap-2 min-w-0'>
                    <FileText className='h-3.5 w-3.5 text-[var(--dash-text-muted)] shrink-0' />
                    <div className='min-w-0'>
                      <p className='text-[var(--dash-text)] text-[11px] font-semibold truncate'>
                        {doc.name}
                      </p>
                      <p className='text-[var(--dash-text-muted)] text-[10px]'>
                        PDF · {doc.size}
                      </p>
                    </div>
                  </div>
                  <button className='shrink-0 p-1.5 rounded-lg bg-[#b4ff39]/10 text-[#b4ff39] hover:bg-[#b4ff39]/20 transition-colors'>
                    <Download className='h-3.5 w-3.5' />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Help */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
            <h3 className='text-[var(--dash-text)] text-sm font-bold'>
              Need Help?
            </h3>
            <p className='text-[var(--dash-text-muted)] text-[12px] mt-1'>
              Our support team is here to assist you with any questions.
            </p>
            <button className='mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--dash-border)] py-2.5 text-[var(--dash-text)] text-[12px] font-bold transition-colors hover:border-[#b4ff39]/40 hover:text-[#b4ff39]'>
              <HelpCircle className='h-4 w-4' /> Contact Support
            </button>
          </div>

          {/* Tips */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
            <h3 className='text-[var(--dash-text)] text-sm font-bold'>
              Prepare for the Camp
            </h3>
            <p className='text-[var(--dash-text-muted)] text-[12px] mt-0.5'>
              Get the most out of your camp experience.
            </p>
            <button className='mt-3 flex items-center gap-1.5 text-[#b4ff39] text-[12px] font-bold'>
              <Lightbulb className='h-3.5 w-3.5' /> View Tips
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
