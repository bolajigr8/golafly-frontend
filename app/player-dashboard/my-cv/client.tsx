'use client'

import { motion } from 'framer-motion'
import {
  Share2,
  Download,
  QrCode,
  Eye,
  Globe,
  Link,
  Mail,
  MoreHorizontal,
  Star,
  Trophy,
} from 'lucide-react'
import {
  PLAYER_USER,
  SCOUT_REPORT,
  PROFILE_STATS,
  MY_VIDEOS,
} from '@/store/playerDashboard'

function AttributeBar({ label, value }: { label: string; value: number }) {
  return (
    <div className='flex items-center gap-3 text-[12px]'>
      <span className='text-[var(--dash-text-muted)] w-24 shrink-0'>
        {label}
      </span>
      <div className='flex-1 h-1.5 bg-[var(--dash-border)] rounded-full overflow-hidden'>
        <div
          className='h-full bg-[#b4ff39] rounded-full'
          style={{ width: `${value}%` }}
        />
      </div>
      <span className='text-[var(--dash-text)] font-bold w-7 text-right'>
        {value}
      </span>
    </div>
  )
}

export function MyCVClient() {
  return (
    <div className='p-4 sm:p-6 space-y-5'>
      {/* Header */}
      <div className='flex items-start justify-between gap-4 flex-wrap'>
        <div>
          <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
            My CV
          </h1>
          <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
            Your professional football profile. Share. Download. Get Discovered.
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <button className='flex items-center gap-1.5 rounded-lg border border-[var(--dash-border)] px-3 py-2 text-[var(--dash-text-muted)] text-[12px] font-semibold transition-colors hover:text-[var(--dash-text)]'>
            <Share2 className='h-3.5 w-3.5' /> Share Profile
          </button>
          <button className='flex items-center gap-2 rounded-lg bg-[#b4ff39] px-4 py-2.5 text-[#001c10] text-[12px] font-bold transition-opacity hover:opacity-90'>
            <Download className='h-3.5 w-3.5' /> Download PDF
          </button>
        </div>
      </div>

      <div className='grid grid-cols-1 gap-5 xl:grid-cols-[1fr_300px]'>
        {/* Main */}
        <div className='space-y-5'>
          {/* Player header card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5 sm:p-6'
          >
            <div className='flex flex-col sm:flex-row gap-5'>
              <div className='h-20 w-20 sm:h-24 sm:w-24 rounded-xl bg-[var(--dash-border)]/60 flex items-center justify-center shrink-0'>
                <span className='text-[var(--dash-text-muted)] text-2xl font-bold'>
                  {PLAYER_USER.initials}
                </span>
              </div>
              <div className='flex-1'>
                <h2 className='text-[var(--dash-text)] font-bold text-xl sm:text-2xl'>
                  {PLAYER_USER.name}
                </h2>
                <p className='text-[#b4ff39] font-semibold text-sm mt-0.5'>
                  Right Wing (RW) | Left Wing (LW)
                </p>
                <div className='flex flex-wrap gap-4 mt-3 text-[var(--dash-text-muted)] text-[12px]'>
                  <span className='flex items-center gap-1.5'>
                    🇳🇬 {PLAYER_USER.nationality}
                  </span>
                  <span className='flex items-center gap-1.5'>
                    📅 {PLAYER_USER.age} Years Old ({PLAYER_USER.dob})
                  </span>
                  <span>{PLAYER_USER.height}</span>
                  <span className='flex items-center gap-1.5'>
                    ✏️ Right Foot
                  </span>
                </div>
                <div className='grid grid-cols-2 gap-x-6 gap-y-2 mt-3 text-[12px]'>
                  {[
                    {
                      label: 'Current Club',
                      value: PLAYER_USER.currentClub,
                      icon: '⚽',
                    },
                    {
                      label: 'Academy',
                      value: PLAYER_USER.academy,
                      icon: '🛡️',
                    },
                    {
                      label: 'Player ID',
                      value: PLAYER_USER.playerId,
                      icon: '🪪',
                    },
                    {
                      label: 'Language',
                      value: PLAYER_USER.language,
                      icon: '🌐',
                    },
                  ].map(({ label, value, icon }) => (
                    <div key={label} className='flex items-center gap-2'>
                      <span>{icon}</span>
                      <div>
                        <p className='text-[var(--dash-text-muted)] text-[10px]'>
                          {label}
                        </p>
                        <p className='text-[var(--dash-text)] font-semibold'>
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three columns */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
            {/* Bio */}
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <p className='text-[var(--dash-text)] text-[12px] font-bold mb-3 text-center'>
                Player Bio
              </p>
              <p className='text-[var(--dash-text-muted)] text-[11px] leading-relaxed'>
                {PLAYER_USER.bio}
              </p>
              <div className='mt-4 space-y-2 border-t border-[var(--dash-border)] pt-3'>
                {[
                  { label: 'Date of Birth', value: PLAYER_USER.dob },
                  { label: 'Nationality', value: 'Nigerian' },
                  { label: 'City', value: PLAYER_USER.city },
                  { label: 'Height', value: PLAYER_USER.height },
                  { label: 'Weight', value: '68 kg' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className='flex items-center justify-between text-[11px]'
                  >
                    <span className='text-[var(--dash-text-muted)]'>
                      {label}
                    </span>
                    <span className='text-[var(--dash-text)] font-semibold'>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Attributes */}
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <p className='text-[var(--dash-text)] text-[12px] font-bold mb-3 text-center'>
                Attributes Overview
              </p>
              <div className='space-y-3'>
                {PROFILE_STATS.attributes.map((a) => (
                  <AttributeBar key={a.label} label={a.label} value={a.value} />
                ))}
              </div>
            </div>

            {/* Positions */}
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <p className='text-[var(--dash-text)] text-[12px] font-bold mb-3 text-center'>
                Positions
              </p>
              <div className='space-y-3'>
                <div className='flex items-center gap-2 rounded-lg border border-[#b4ff39]/20 bg-[#b4ff39]/5 p-3'>
                  <span className='h-2 w-2 rounded-full bg-[#b4ff39]' />
                  <div>
                    <p className='text-[var(--dash-text-muted)] text-[10px]'>
                      Primary Position
                    </p>
                    <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                      Right Wing (RW)
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-2 rounded-lg border border-[var(--dash-border)] bg-[var(--dash-border)]/20 p-3'>
                  <span className='h-2 w-2 rounded-full bg-[var(--dash-text-muted)]' />
                  <div>
                    <p className='text-[var(--dash-text-muted)] text-[10px]'>
                      Secondary Position
                    </p>
                    <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                      Left Wing (LW)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Videos + Achievements */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            {/* Videos */}
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <div className='flex items-center justify-between mb-3'>
                <div className='flex items-center gap-2'>
                  <span>🎥</span>
                  <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                    Video Highlights
                  </p>
                </div>
                <button className='text-[#b4ff39] text-[11px] font-bold'>
                  View All →
                </button>
              </div>
              <div className='grid grid-cols-3 gap-2'>
                {MY_VIDEOS.map((v) => (
                  <div
                    key={v.id}
                    className='rounded-lg border border-[var(--dash-border)] bg-[var(--dash-border)]/20 overflow-hidden'
                  >
                    <div className='h-20 flex items-center justify-center relative'>
                      <span className='text-[#b4ff39] text-lg'>▶</span>
                      <span className='absolute bottom-1 right-1 bg-black/70 text-white text-[9px] px-1 py-0.5 rounded font-mono'>
                        {v.duration}
                      </span>
                    </div>
                    <p className='px-2 py-1.5 text-[var(--dash-text-muted)] text-[10px] line-clamp-2 leading-snug'>
                      {v.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <div className='flex items-center gap-2 mb-3'>
                <Trophy className='h-4 w-4 text-[#b4ff39]' />
                <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                  Achievements
                </p>
              </div>
              <div className='space-y-3'>
                {[
                  {
                    title: 'Top Scorer — Lagos Academy U19',
                    sub: '2024/25 Season',
                  },
                  { title: 'Man of the Match', sub: 'vs Beyond Limits FA' },
                  {
                    title: 'Best Winger Award',
                    sub: 'GolaFly Elite Camp 2024',
                  },
                ].map(({ title, sub }) => (
                  <div key={title} className='flex items-start gap-3'>
                    <div className='h-8 w-8 rounded-lg bg-[#b4ff39]/10 flex items-center justify-center shrink-0'>
                      <Trophy className='h-3.5 w-3.5 text-[#b4ff39]' />
                    </div>
                    <div>
                      <p className='text-[var(--dash-text)] text-[12px] font-semibold'>
                        {title}
                      </p>
                      <p className='text-[var(--dash-text-muted)] text-[10px] mt-0.5'>
                        {sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visibility + Profile Links */}
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <div className='flex items-center gap-2 mb-2'>
                <Eye className='h-4 w-4 text-[#b4ff39]' />
                <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                  Scout Visibility
                </p>
              </div>
              <p className='text-[var(--dash-text-muted)] text-[12px]'>
                Your profile is visible to{' '}
                <span className='text-[var(--dash-text)] font-bold'>
                  126 scouts
                </span>{' '}
                and{' '}
                <span className='text-[var(--dash-text)] font-bold'>
                  43 clubs
                </span>
                .
              </p>
              <button className='mt-3 flex items-center gap-1.5 text-[#b4ff39] text-[11px] font-bold'>
                → Manage Visibility
              </button>
            </div>
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
              <div className='flex items-center gap-2 mb-3'>
                <Globe className='h-4 w-4 text-[#b4ff39]' />
                <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                  Profile Links
                </p>
              </div>
              <div className='flex items-center gap-4'>
                {[
                  { icon: Link, label: 'Copy Link' },
                  { icon: Mail, label: 'Share to Email' },
                  { icon: MoreHorizontal, label: 'More' },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    className='flex flex-col items-center gap-1.5'
                  >
                    <div className='h-9 w-9 rounded-xl border border-[var(--dash-border)] flex items-center justify-center hover:border-[#b4ff39]/30 transition-colors'>
                      <Icon className='h-4 w-4 text-[var(--dash-text-muted)]' />
                    </div>
                    <span className='text-[var(--dash-text-muted)] text-[10px]'>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <aside className='space-y-4'>
          {/* Scout Rating */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5 text-center'>
            <p className='text-[var(--dash-text)] text-[13px] font-bold mb-3'>
              Scout Rating
            </p>
            <p className='text-[#b4ff39] font-bold text-5xl'>
              {SCOUT_REPORT.overallScore}
              <span className='text-[var(--dash-text-muted)] text-2xl'>
                /10
              </span>
            </p>
            <p className='text-[#b4ff39] font-bold text-[12px] mt-2'>
              Excellent Potential
            </p>
            <div className='flex items-center justify-center gap-1 mt-2'>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < 4 ? 'fill-[#b4ff39] text-[#b4ff39]' : 'text-[var(--dash-border)]'}`}
                />
              ))}
            </div>
            <button className='mt-3 flex items-center justify-center gap-1.5 mx-auto text-[#b4ff39] text-[12px] font-bold'>
              → View Scout Report
            </button>
          </div>

          {/* Career Stats */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
            <div className='flex items-center gap-2 mb-3'>
              <span>⚽</span>
              <p className='text-[var(--dash-text)] text-[13px] font-bold'>
                Career Stats
              </p>
            </div>
            <div className='space-y-2'>
              {[
                { label: 'Matches Played', value: 28 },
                { label: 'Goals', value: 9 },
                { label: 'Assists', value: 11 },
                { label: 'Yellow Cards', value: 2 },
                { label: 'Red Cards', value: 0 },
                { label: 'Minutes Played', value: '1,842' },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className='flex items-center justify-between text-[12px] py-0.5'
                >
                  <span className='text-[var(--dash-text-muted)]'>{label}</span>
                  <span className='text-[var(--dash-text)] font-bold'>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Player Info */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'>
            <div className='flex items-center gap-2 mb-3'>
              <span>👤</span>
              <p className='text-[var(--dash-text)] text-[13px] font-bold'>
                Player Info
              </p>
            </div>
            <div className='space-y-2'>
              {[
                { label: 'Preferred Foot', value: 'Right' },
                { label: 'Playing Style', value: 'Winger' },
                { label: 'Strengths', value: 'Dribbling, Pace, 1v1, Crossing' },
                { label: 'Weaknesses', value: 'Defensive Work, Weak Foot' },
                { label: 'Work Rate', value: 'High' },
                { label: 'Current Level', value: 'Academy' },
                { label: 'Availability', value: 'Available' },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className='flex items-start justify-between gap-2 text-[12px] py-0.5'
                >
                  <span className='text-[var(--dash-text-muted)] shrink-0'>
                    {label}
                  </span>
                  <span className='text-[var(--dash-text)] font-semibold text-right'>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* QR Code */}
          <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4 flex items-center gap-4'>
            <div className='h-16 w-16 rounded-lg border border-[var(--dash-border)] bg-white flex items-center justify-center shrink-0'>
              <QrCode className='h-10 w-10 text-[#001c10]' />
            </div>
            <div>
              <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                QR Code
              </p>
              <p className='text-[var(--dash-text-muted)] text-[11px] mt-0.5'>
                Scan to view my profile.
              </p>
              <button className='mt-2 flex items-center gap-1.5 text-[#b4ff39] text-[11px] font-bold'>
                <QrCode className='h-3 w-3' /> Generate QR
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
