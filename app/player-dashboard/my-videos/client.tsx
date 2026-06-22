'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Upload,
  Eye,
  ThumbsUp,
  Star,
  Play,
  MoreVertical,
  CheckCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { MY_VIDEOS } from '@/store/playerDashboard'

type VideoTab =
  | 'All Videos'
  | 'Match Highlights'
  | 'Skills'
  | 'Training'
  | 'Other'
type SortTab = 'Newest' | 'Oldest' | 'Most Viewed'

export function MyVideosClient() {
  const [tab, setTab] = useState<VideoTab>('All Videos')
  const [sort, setSort] = useState<SortTab>('Newest')

  const filtered =
    tab === 'All Videos'
      ? MY_VIDEOS
      : MY_VIDEOS.filter((v) => v.category === tab)

  const totalViews = MY_VIDEOS.reduce((a, v) => a + v.views, 0)
  const totalLikes = MY_VIDEOS.reduce((a, v) => a + v.likes, 0)
  const totalScoutViews = MY_VIDEOS.reduce((a, v) => a + v.scoutViews, 0)

  return (
    <div className='p-4 sm:p-6 space-y-6'>
      {/* Header */}
      <div className='flex items-start justify-between gap-4 flex-wrap'>
        <div>
          <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
            My Videos
          </h1>
          <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
            Show your talent. Get discovered.
          </p>
        </div>
        <button className='flex items-center gap-2 rounded-lg bg-[#b4ff39] px-4 py-2.5 text-[#001c10] text-sm font-bold transition-opacity hover:opacity-90'>
          <Upload className='h-4 w-4' /> Upload Video
        </button>
      </div>

      {/* Stats */}
      <div className='grid grid-cols-2 gap-3 sm:grid-cols-5'>
        {[
          { icon: Play, val: MY_VIDEOS.length, label: 'Videos Uploaded' },
          { icon: Eye, val: totalViews, label: 'Total Views' },
          { icon: ThumbsUp, val: totalLikes, label: 'Likes' },
          { icon: Star, val: totalScoutViews, label: 'Scout Views' },
          { icon: CheckCircle, val: '78%', label: 'Profile Impact' },
        ].map(({ icon: Icon, val, label }) => (
          <div
            key={label}
            className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4 flex items-center gap-3'
          >
            <div className='h-9 w-9 rounded-xl bg-[#b4ff39]/10 flex items-center justify-center shrink-0'>
              <Icon className='h-4 w-4 text-[#b4ff39]' />
            </div>
            <div>
              <p className='text-[var(--dash-text)] font-bold text-lg leading-none'>
                {val}
              </p>
              <p className='text-[var(--dash-text-muted)] text-[10px] mt-0.5'>
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs + sort */}
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <div className='flex overflow-x-auto border-b border-[var(--dash-border)] [&::-webkit-scrollbar]:hidden'>
          {(
            [
              'All Videos',
              'Match Highlights',
              'Skills',
              'Training',
              'Other',
            ] as VideoTab[]
          ).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                'shrink-0 px-3 py-2.5 text-[12px] sm:text-[13px] font-semibold transition-colors whitespace-nowrap',
                tab === t
                  ? 'border-b-2 border-[#b4ff39] text-[#b4ff39]'
                  : 'text-[var(--dash-text-muted)] hover:text-[var(--dash-text)]',
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className='flex items-center gap-2 shrink-0'>
          {(['Newest', 'Oldest', 'Most Viewed'] as SortTab[]).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={cn(
                'rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors',
                sort === s
                  ? 'bg-[#b4ff39] text-[#001c10]'
                  : 'border border-[var(--dash-border)] text-[var(--dash-text-muted)] hover:text-[var(--dash-text)]',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Video list */}
      <div className='space-y-3'>
        {filtered.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.35 }}
            className='flex gap-4 rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'
          >
            {/* Thumbnail */}
            <div className='relative h-24 w-36 sm:h-28 sm:w-44 shrink-0 rounded-xl bg-[var(--dash-border)]/40 flex items-center justify-center overflow-hidden'>
              <div className='h-10 w-10 rounded-full border border-[#b4ff39]/40 flex items-center justify-center'>
                <Play className='h-4 w-4 text-[#b4ff39] ml-0.5' />
              </div>
              <span className='absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono'>
                {v.duration}
              </span>
            </div>

            {/* Content */}
            <div className='flex-1 min-w-0'>
              <div className='flex items-start justify-between gap-2'>
                <div className='min-w-0'>
                  <p className='text-[var(--dash-text)] font-bold text-sm leading-snug'>
                    {v.title}
                  </p>
                  <div className='flex items-center gap-2 mt-1 text-[var(--dash-text-muted)] text-[11px]'>
                    <span className='flex items-center gap-1'>
                      <span>📂</span>
                      {v.category}
                    </span>
                    <span>·</span>
                    <span className='flex items-center gap-1'>
                      <span>📅</span>Uploaded {v.uploaded}
                    </span>
                  </div>
                  <p className='text-[var(--dash-text-muted)] text-[11px] mt-1.5 leading-relaxed line-clamp-2'>
                    {v.description}
                  </p>
                  <div className='flex flex-wrap gap-1.5 mt-2'>
                    {v.tags.map((tag) => (
                      <span
                        key={tag}
                        className='rounded-full border border-[var(--dash-border)] px-2 py-0.5 text-[var(--dash-text-muted)] text-[10px] font-semibold'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button className='p-1 text-[var(--dash-text-muted)] hover:text-[var(--dash-text)] shrink-0'>
                  <MoreVertical className='h-4 w-4' />
                </button>
              </div>

              {/* Stats */}
              <div className='mt-3 flex items-center gap-5 text-[var(--dash-text-muted)] text-[11px]'>
                <span className='flex items-center gap-1'>
                  <Eye className='h-3.5 w-3.5' />
                  <span className='font-semibold text-[var(--dash-text)]'>
                    {v.views}
                  </span>{' '}
                  Views
                </span>
                <span className='flex items-center gap-1'>
                  <ThumbsUp className='h-3.5 w-3.5' />
                  <span className='font-semibold text-[var(--dash-text)]'>
                    {v.likes}
                  </span>{' '}
                  Likes
                </span>
                <span className='flex items-center gap-1'>
                  <Star className='h-3.5 w-3.5 text-[#b4ff39]' />
                  Scout Views{' '}
                  <span className='font-bold text-[#b4ff39]'>
                    {v.scoutViews}
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tips banner */}
      <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5'>
        <div className='flex items-start gap-3'>
          <span className='text-[#b4ff39] text-lg'>💡</span>
          <div>
            <p className='text-[var(--dash-text)] font-bold text-sm'>
              Tips for better visibility
            </p>
            <p className='text-[var(--dash-text-muted)] text-[12px] mt-0.5'>
              High quality videos increase your chances of getting noticed by
              scouts.
            </p>
            <div className='flex flex-wrap gap-4 mt-3 text-[12px] text-[var(--dash-text-muted)]'>
              {[
                'Use good lighting and clear video quality',
                'Show different aspects of your game',
                'Keep videos updated and relevant',
              ].map((tip) => (
                <span key={tip} className='flex items-center gap-1.5'>
                  <CheckCircle className='h-3.5 w-3.5 text-[#b4ff39]' />
                  {tip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
