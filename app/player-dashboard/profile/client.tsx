'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Edit, Star } from 'lucide-react'
import { PLAYER_USER, PROFILE_STATS, MY_VIDEOS } from '@/store/playerDashboard'

type ProfileTab = 'Overview' | 'Stats' | 'Career' | 'Media'

function AttributeBar({ label, value }: { label: string; value: number }) {
  return (
    <div className='space-y-1.5'>
      <div className='flex items-center justify-between'>
        <span
          className='text-[12px]'
          style={{ color: 'var(--dash-text-muted)' }}
        >
          {label}
        </span>
        <span
          className='text-[12px] font-bold'
          style={{ color: 'var(--dash-text)' }}
        >
          {value}
        </span>
      </div>
      <div
        className='h-1.5 rounded-full overflow-hidden'
        style={{ background: 'var(--dash-border)' }}
      >
        <div
          className='h-full bg-[#b4ff39] rounded-full transition-all duration-700'
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export function ProfileClient() {
  const [tab, setTab] = useState<ProfileTab>('Overview')

  return (
    <div className='p-4 sm:p-6 space-y-5'>
      {/* Header */}
      <div className='flex items-start justify-between'>
        <div>
          <h1
            className='font-bold text-2xl sm:text-3xl'
            style={{ color: 'var(--dash-text)' }}
          >
            Profile
          </h1>
          <p
            className='text-sm mt-1'
            style={{ color: 'var(--dash-text-muted)' }}
          >
            Your football identity on GolaFly
          </p>
        </div>
        <button
          className='flex items-center gap-1.5 rounded-lg px-3 py-2 text-[#b4ff39] text-[12px] font-bold transition-colors'
          style={{ border: '1px solid var(--dash-border)' }}
        >
          <Edit className='h-3.5 w-3.5' /> Edit Profile
        </button>
      </div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className='rounded-2xl p-5 sm:p-6'
        style={{
          border: '1px solid var(--dash-border)',
          background: 'var(--dash-surface)',
        }}
      >
        <div className='flex flex-col sm:flex-row items-start sm:items-center gap-5'>
          {/* Avatar */}
          <div className='relative shrink-0'>
            <div className='h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-[#b4ff39] flex items-center justify-center'>
              <span className='text-[#001c10] font-bold text-2xl sm:text-3xl'>
                {PLAYER_USER.initials}
              </span>
            </div>
            <div
              className='absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#b4ff39]'
              style={{ border: '2px solid var(--dash-surface)' }}
            >
              <Star className='h-3 w-3 text-[#001c10]' />
            </div>
          </div>

          {/* Info */}
          <div className='flex-1 min-w-0'>
            <div className='flex items-center gap-2 flex-wrap'>
              <span className='text-[#b4ff39] text-lg'>⚽</span>
              <h2
                className='font-bold text-xl sm:text-2xl'
                style={{ color: 'var(--dash-text)' }}
              >
                {PLAYER_USER.name}
              </h2>
            </div>
            <p className='text-[#b4ff39] font-semibold text-sm mt-0.5'>
              Right Wing (RW) | Left Wing (LW)
            </p>
            <div className='flex flex-wrap items-center gap-3 mt-3 text-sm'>
              {[
                PLAYER_USER.nationality,
                `${PLAYER_USER.age}`,
                PLAYER_USER.height,
                PLAYER_USER.weight,
                PLAYER_USER.preferredFoot,
              ].map((val, i) => (
                <span
                  key={i}
                  className='rounded-md px-2.5 py-1 text-[11px] font-semibold'
                  style={{
                    border: '1px solid var(--dash-border)',
                    color: 'var(--dash-text)',
                  }}
                >
                  {val}
                </span>
              ))}
            </div>
            <div className='flex flex-wrap gap-2 mt-3'>
              {PLAYER_USER.tags.map((tag) => (
                <span
                  key={tag}
                  className='rounded-full px-3 py-1 text-[#b4ff39] text-[11px] font-semibold'
                  style={{
                    border: '1px solid rgba(180,255,57,0.3)',
                    background: 'rgba(180,255,57,0.1)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Completion */}
          <div className='text-right shrink-0'>
            <p
              className='font-bold text-3xl'
              style={{ color: 'var(--dash-text)' }}
            >
              {PLAYER_USER.profileCompletion}%
            </p>
            <p
              className='text-[11px] mt-0.5'
              style={{ color: 'var(--dash-text-muted)' }}
            >
              Profile
            </p>
            <p className='text-[#b4ff39] text-[11px] font-bold mt-1'>
              Almost there!
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div
        className='flex'
        style={{ borderBottom: '1px solid var(--dash-border)' }}
      >
        {(['Overview', 'Stats', 'Career', 'Media'] as ProfileTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className='px-4 py-2.5 text-sm font-semibold transition-colors'
            style={
              tab === t
                ? {
                    borderBottom: '2px solid #b4ff39',
                    color: '#b4ff39',
                  }
                : { color: 'var(--dash-text-muted)' }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {tab === 'Overview' && (
        <div className='grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]'>
          {/* Left */}
          <div className='space-y-5'>
            {/* Attributes */}
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center gap-2 mb-5'>
                <span className='text-[#b4ff39]'>🏃</span>
                <h3
                  className='font-bold text-sm'
                  style={{ color: 'var(--dash-text)' }}
                >
                  Attribute Overview
                </h3>
              </div>
              <div className='space-y-4'>
                {PROFILE_STATS.attributes.map((a) => (
                  <AttributeBar key={a.label} label={a.label} value={a.value} />
                ))}
              </div>
            </div>

            {/* Career Summary */}
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center justify-between mb-5'>
                <div className='flex items-center gap-2'>
                  <span className='text-[#b4ff39]'>🏆</span>
                  <h3
                    className='font-bold text-sm'
                    style={{ color: 'var(--dash-text)' }}
                  >
                    Career Summary
                  </h3>
                </div>
                <button className='text-[#b4ff39] text-[11px] font-bold'>
                  View Full Stats →
                </button>
              </div>
              <div className='flex items-center gap-6 flex-wrap'>
                {[
                  {
                    val: PROFILE_STATS.career.matches,
                    label: 'Matches',
                    icon: '⚽',
                  },
                  {
                    val: PROFILE_STATS.career.goals,
                    label: 'Goals',
                    icon: '🥅',
                  },
                  {
                    val: PROFILE_STATS.career.assists,
                    label: 'Assists',
                    icon: '🤝',
                  },
                  { val: PROFILE_STATS.career.motm, label: 'MOTM', icon: '⭐' },
                  {
                    val: PROFILE_STATS.career.minutesPlayed.toLocaleString(),
                    label: 'Minutes Played',
                    icon: '⏱',
                  },
                ].map(({ val, label, icon }) => (
                  <div key={label} className='flex items-center gap-3'>
                    <div
                      className='h-11 w-11 rounded-full flex items-center justify-center shrink-0'
                      style={{ background: 'var(--dash-border)' }}
                    >
                      <span className='text-lg'>{icon}</span>
                    </div>
                    <div>
                      <p
                        className='font-bold text-2xl leading-none'
                        style={{ color: 'var(--dash-text)' }}
                      >
                        {val}
                      </p>
                      <p
                        className='text-[11px] mt-0.5'
                        style={{ color: 'var(--dash-text-muted)' }}
                      >
                        {label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-2'>
                  <span>🎥</span>
                  <h3
                    className='font-bold text-sm'
                    style={{ color: 'var(--dash-text)' }}
                  >
                    Highlights
                  </h3>
                </div>
                <button className='text-[#b4ff39] text-[11px] font-bold'>
                  View Full Videos →
                </button>
              </div>
              <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
                {MY_VIDEOS.map((v) => (
                  <div
                    key={v.id}
                    className='rounded-xl overflow-hidden'
                    style={{ border: '1px solid var(--dash-border)' }}
                  >
                    <div
                      className='h-32 flex items-center justify-center relative'
                      style={{ background: 'var(--dash-border)' }}
                    >
                      <div
                        className='h-9 w-9 rounded-full flex items-center justify-center'
                        style={{ border: '1px solid rgba(180,255,57,0.5)' }}
                      >
                        <span className='text-[#b4ff39] text-base'>▶</span>
                      </div>
                      <span className='absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono'>
                        {v.duration}
                      </span>
                    </div>
                    <div className='p-3'>
                      <p
                        className='text-[12px] font-semibold leading-snug'
                        style={{ color: 'var(--dash-text)' }}
                      >
                        {v.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className='space-y-4'>
            {/* About */}
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center gap-2 mb-3'>
                <span>👤</span>
                <h3
                  className='font-bold text-sm'
                  style={{ color: 'var(--dash-text)' }}
                >
                  About Me
                </h3>
              </div>
              <p
                className='text-[12px] leading-relaxed'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                {PLAYER_USER.bio}
              </p>
              <div className='mt-4 space-y-0'>
                {[
                  { label: 'Current Club', value: PLAYER_USER.currentClub },
                  { label: 'Position', value: 'Right Wing' },
                  { label: 'Secondary Position', value: 'Left Wing' },
                  { label: 'Academy', value: PLAYER_USER.academy },
                  { label: 'Joined', value: '2019' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className='flex items-center justify-between text-[12px] py-2.5'
                    style={{ borderBottom: '1px solid var(--dash-border)' }}
                  >
                    <span style={{ color: 'var(--dash-text-muted)' }}>
                      {label}
                    </span>
                    <span
                      className='font-semibold'
                      style={{ color: 'var(--dash-text)' }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Attributes */}
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center gap-2 mb-4'>
                <span className='text-[#b4ff39]'>⭐</span>
                <h3
                  className='font-bold text-sm'
                  style={{ color: 'var(--dash-text)' }}
                >
                  Key Attributes
                </h3>
              </div>
              <div className='space-y-3.5'>
                {PROFILE_STATS.attributes.slice(0, 5).map((a) => (
                  <AttributeBar key={a.label} label={a.label} value={a.value} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── STATS ── */}
      {tab === 'Stats' && (
        <div className='grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]'>
          <div
            className='rounded-2xl p-5'
            style={{
              border: '1px solid var(--dash-border)',
              background: 'var(--dash-surface)',
            }}
          >
            <div className='flex items-center gap-2 mb-5'>
              <span className='text-[#b4ff39]'>🏃</span>
              <h3
                className='font-bold text-sm'
                style={{ color: 'var(--dash-text)' }}
              >
                Key Attributes
              </h3>
            </div>
            <div className='space-y-4'>
              {PROFILE_STATS.attributes.map((a) => (
                <AttributeBar key={a.label} label={a.label} value={a.value} />
              ))}
            </div>
          </div>

          <div className='space-y-4'>
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center gap-2 mb-4'>
                <span className='text-[#b4ff39]'>🏆</span>
                <h3
                  className='font-bold text-sm'
                  style={{ color: 'var(--dash-text)' }}
                >
                  Career Numbers
                </h3>
              </div>
              <div className='grid grid-cols-2 gap-3'>
                {[
                  { val: PROFILE_STATS.career.matches, label: 'Matches' },
                  { val: PROFILE_STATS.career.goals, label: 'Goals' },
                  { val: PROFILE_STATS.career.assists, label: 'Assists' },
                  { val: PROFILE_STATS.career.motm, label: 'MOTM' },
                  {
                    val: PROFILE_STATS.career.minutesPlayed.toLocaleString(),
                    label: 'Minutes',
                  },
                ].map(({ val, label }) => (
                  <div
                    key={label}
                    className='rounded-xl p-3 text-center'
                    style={{ border: '1px solid var(--dash-border)' }}
                  >
                    <p
                      className='font-bold text-lg'
                      style={{ color: 'var(--dash-text)' }}
                    >
                      {val}
                    </p>
                    <p
                      className='text-[10px] mt-0.5'
                      style={{ color: 'var(--dash-text-muted)' }}
                    >
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── CAREER ── */}
      {tab === 'Career' && (
        <div className='grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]'>
          <div
            className='rounded-2xl p-5'
            style={{
              border: '1px solid var(--dash-border)',
              background: 'var(--dash-surface)',
            }}
          >
            <div className='flex items-center justify-between mb-5'>
              <div className='flex items-center gap-2'>
                <span className='text-[#b4ff39]'>🏆</span>
                <h3
                  className='font-bold text-sm'
                  style={{ color: 'var(--dash-text)' }}
                >
                  Career Summary
                </h3>
              </div>
              <button className='text-[#b4ff39] text-[11px] font-bold'>
                View Full Stats →
              </button>
            </div>
            <div className='flex items-center gap-6 flex-wrap'>
              {[
                {
                  val: PROFILE_STATS.career.matches,
                  label: 'Matches',
                  icon: '⚽',
                },
                { val: PROFILE_STATS.career.goals, label: 'Goals', icon: '🥅' },
                {
                  val: PROFILE_STATS.career.assists,
                  label: 'Assists',
                  icon: '🤝',
                },
                { val: PROFILE_STATS.career.motm, label: 'MOTM', icon: '⭐' },
                {
                  val: PROFILE_STATS.career.minutesPlayed.toLocaleString(),
                  label: 'Minutes Played',
                  icon: '⏱',
                },
              ].map(({ val, label, icon }) => (
                <div key={label} className='flex items-center gap-3'>
                  <div
                    className='h-11 w-11 rounded-full flex items-center justify-center shrink-0'
                    style={{ background: 'var(--dash-border)' }}
                  >
                    <span className='text-lg'>{icon}</span>
                  </div>
                  <div>
                    <p
                      className='font-bold text-2xl leading-none'
                      style={{ color: 'var(--dash-text)' }}
                    >
                      {val}
                    </p>
                    <p
                      className='text-[11px] mt-0.5'
                      style={{ color: 'var(--dash-text-muted)' }}
                    >
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className='space-y-4'>
            <div
              className='rounded-2xl p-5'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div className='flex items-center gap-2 mb-3'>
                <span>👤</span>
                <h3
                  className='font-bold text-sm'
                  style={{ color: 'var(--dash-text)' }}
                >
                  About Me
                </h3>
              </div>
              <p
                className='text-[12px] leading-relaxed'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                {PLAYER_USER.bio}
              </p>
              <div className='mt-4 space-y-0'>
                {[
                  { label: 'Current Club', value: PLAYER_USER.currentClub },
                  { label: 'Position', value: 'Right Wing' },
                  { label: 'Secondary Position', value: 'Left Wing' },
                  { label: 'Academy', value: PLAYER_USER.academy },
                  { label: 'Joined', value: '2019' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className='flex items-center justify-between text-[12px] py-2.5'
                    style={{ borderBottom: '1px solid var(--dash-border)' }}
                  >
                    <span style={{ color: 'var(--dash-text-muted)' }}>
                      {label}
                    </span>
                    <span
                      className='font-semibold'
                      style={{ color: 'var(--dash-text)' }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── MEDIA ── */}
      {tab === 'Media' && (
        <div
          className='rounded-2xl p-5'
          style={{
            border: '1px solid var(--dash-border)',
            background: 'var(--dash-surface)',
          }}
        >
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-2'>
              <span>🎥</span>
              <h3
                className='font-bold text-sm'
                style={{ color: 'var(--dash-text)' }}
              >
                Highlights
              </h3>
            </div>
            <button className='text-[#b4ff39] text-[11px] font-bold'>
              View Full Videos →
            </button>
          </div>
          <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
            {MY_VIDEOS.map((v) => (
              <div
                key={v.id}
                className='rounded-xl overflow-hidden'
                style={{ border: '1px solid var(--dash-border)' }}
              >
                <div
                  className='h-32 flex items-center justify-center relative'
                  style={{ background: 'var(--dash-border)' }}
                >
                  <div
                    className='h-9 w-9 rounded-full flex items-center justify-center'
                    style={{ border: '1px solid rgba(180,255,57,0.5)' }}
                  >
                    <span className='text-[#b4ff39] text-base'>▶</span>
                  </div>
                  <span className='absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono'>
                    {v.duration}
                  </span>
                </div>
                <div className='p-3'>
                  <p
                    className='text-[12px] font-semibold leading-snug'
                    style={{ color: 'var(--dash-text)' }}
                  >
                    {v.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
