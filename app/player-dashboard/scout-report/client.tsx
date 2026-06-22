'use client'

import { motion } from 'framer-motion'
import { Download, MapPin, Calendar, Star, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PLAYER_USER, CAMP, SCOUT_REPORT } from '@/store/playerDashboard'

function ScoreBar({
  score,
  max = 10,
  color = '#b4ff39',
}: {
  score: number
  max?: number
  color?: string
}) {
  return (
    <div className='h-1.5 bg-[var(--dash-border)] rounded-full overflow-hidden mt-1.5'>
      <div
        className='h-full rounded-full transition-all duration-700'
        style={{ width: `${(score / max) * 100}%`, background: color }}
      />
    </div>
  )
}

export function ScoutReportClient() {
  return (
    <div className='p-4 sm:p-6 space-y-6'>
      {/* Header */}
      <div className='flex items-start justify-between gap-4'>
        <div>
          <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
            Scout Report
          </h1>
          <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
            Gofly Elite Scouting Camp 2026
          </p>
        </div>
        <button className='flex shrink-0 items-center gap-2 rounded-lg bg-[#b4ff39] px-4 py-2.5 text-[#001c10] text-[12px] font-bold transition-opacity hover:opacity-90'>
          <Download className='h-3.5 w-3.5' /> Download Report
        </button>
      </div>
      {/* Player hero */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5 sm:p-6'
      >
        <div className='flex flex-col sm:flex-row gap-5'>
          <div className='flex items-start gap-4 flex-1'>
            <div className='h-16 w-16 sm:h-20 sm:w-20 rounded-xl bg-[var(--dash-border)]/60 flex items-center justify-center shrink-0'>
              <span className='text-[var(--dash-text-muted)] text-2xl font-bold'>
                {PLAYER_USER.initials}
              </span>
            </div>
            <div>
              <h2 className='text-[var(--dash-text)] font-bold text-xl'>
                {PLAYER_USER.name}
              </h2>
              <p className='text-[#b4ff39] font-semibold text-sm mt-0.5'>
                Right Wing (RW) | Left Wing (LW)
              </p>
              <div className='flex flex-wrap gap-3 mt-3 text-[var(--dash-text-muted)] text-[11px]'>
                <span className='flex items-center gap-1'>
                  {PLAYER_USER.nationality} Nigeria
                </span>
                <span>20 Years Old</span>
                <span>{PLAYER_USER.height}</span>
                <span className='flex items-center gap-1'>✏️ Right Foot</span>
              </div>
              <div className='flex flex-wrap gap-3 mt-1.5 text-[var(--dash-text-muted)] text-[11px]'>
                <span className='flex items-center gap-1'>
                  <MapPin className='h-3 w-3' />
                  Camp: 20 – 22 August 2026 · Lagos, Nigeria
                </span>
              </div>
              <span className='mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#b4ff39]/30 bg-[#b4ff39]/10 px-3 py-1 text-[#b4ff39] text-[11px] font-bold'>
                🏆 Recommended for Academy Trial
              </span>
            </div>
          </div>

          {/* Scores */}
          <div className='flex gap-8 sm:gap-12 shrink-0'>
            <div className='text-center'>
              <p className='text-[var(--dash-text-muted)] text-[11px] mb-2'>
                Overall Score
              </p>
              <p className='text-[#b4ff39] font-bold text-5xl sm:text-6xl leading-none'>
                {SCOUT_REPORT.overallScore}
              </p>
              <p className='text-[var(--dash-text-muted)] text-sm'>/10</p>
              <div className='flex items-center justify-center gap-0.5 mt-2'>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-3.5 w-3.5',
                      i < 4
                        ? 'fill-[#b4ff39] text-[#b4ff39]'
                        : 'text-[var(--dash-border)]',
                    )}
                  />
                ))}
              </div>
              <p className='text-[#b4ff39] text-[11px] font-bold mt-1'>
                Excellent Potential
              </p>
            </div>
            <div className='text-center'>
              <p className='text-[var(--dash-text-muted)] text-[11px] mb-2'>
                Overall Potential
              </p>
              <p className='text-[var(--dash-text)] font-bold text-4xl sm:text-5xl leading-none'>
                {SCOUT_REPORT.overallPotential}%
              </p>
              <p className='text-[var(--dash-text-muted)] text-[11px] mt-2'>
                Good
              </p>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Attribute Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5'
      >
        <div className='flex items-center gap-2 mb-5'>
          <span>🏃</span>
          <h3 className='text-[var(--dash-text)] font-bold text-sm'>
            Attribute Breakdown
          </h3>
        </div>
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7'>
          {SCOUT_REPORT.attributes.map((a) => (
            <div key={a.label} className='text-center'>
              <p className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
                {a.score}
              </p>
              <p className='text-[var(--dash-text-muted)] text-[11px] mt-1'>
                {a.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
      // ScoutReportClient.tsx - replace from Scout Evaluation section down
      {/* Scout Evaluation */}
      <div>
        <div className='flex items-center gap-2 mb-4'>
          <span>✅</span>
          <h3 className='text-[var(--dash-text)] font-bold text-sm'>
            Scout Evaluation
          </h3>
        </div>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
          {/* Red */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className='rounded-2xl p-5'
            style={{
              border: '1px solid rgba(239,68,68,0.25)',
              background: 'rgba(239,68,68,0.04)',
            }}
          >
            <div className='flex items-center gap-2 mb-1'>
              <div className='h-2 w-2 rounded-full bg-red-400' />
              <p className='text-red-400 text-[11px] font-bold'>
                {SCOUT_REPORT.red.label}
              </p>
            </div>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[10px] mb-1'
            >
              {SCOUT_REPORT.red.count} areas
            </p>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[11px] mb-4 leading-relaxed'
            >
              Areas that require immediate attention and development.
            </p>
            <div className='space-y-3'>
              {SCOUT_REPORT.red.items.map((item) => (
                <div key={item.area}>
                  <div className='flex items-center justify-between text-[12px]'>
                    <span style={{ color: 'var(--dash-text)' }}>
                      {item.area}
                    </span>
                    <span
                      style={{ color: 'var(--dash-text-muted)' }}
                      className='font-mono'
                    >
                      {item.score}/10
                    </span>
                  </div>
                  <ScoreBar score={item.score} color='#ef4444' />
                </div>
              ))}
            </div>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[11px] mt-4 mb-2 font-semibold'
            >
              Focus
            </p>
            {SCOUT_REPORT.red.focus.map((f) => (
              <p
                key={f}
                className='flex items-start gap-1.5 text-[11px] mt-1'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                <ArrowRight className='h-3 w-3 shrink-0 mt-0.5 text-red-400' />
                {f}
              </p>
            ))}
          </motion.div>

          {/* Amber */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className='rounded-2xl p-5'
            style={{
              border: '1px solid rgba(245,158,11,0.25)',
              background: 'rgba(245,158,11,0.04)',
            }}
          >
            <div className='flex items-center gap-2 mb-1'>
              <div className='h-2 w-2 rounded-full bg-amber-400' />
              <p className='text-amber-400 text-[11px] font-bold'>
                {SCOUT_REPORT.amber.label}
              </p>
            </div>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[10px] mb-1'
            >
              {SCOUT_REPORT.amber.count} areas
            </p>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[11px] mb-4 leading-relaxed'
            >
              Areas showing potential but need consistent work.
            </p>
            <div className='space-y-3'>
              {SCOUT_REPORT.amber.items.map((item) => (
                <div key={item.area}>
                  <div className='flex items-center justify-between text-[12px]'>
                    <span style={{ color: 'var(--dash-text)' }}>
                      {item.area}
                    </span>
                    <span
                      style={{ color: 'var(--dash-text-muted)' }}
                      className='font-mono'
                    >
                      {item.score}/10
                    </span>
                  </div>
                  <ScoreBar score={item.score} color='#f59e0b' />
                </div>
              ))}
            </div>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[11px] mt-4 mb-2 font-semibold'
            >
              Focus
            </p>
            {SCOUT_REPORT.amber.focus.map((f) => (
              <p
                key={f}
                className='flex items-start gap-1.5 text-[11px] mt-1'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                <ArrowRight className='h-3 w-3 shrink-0 mt-0.5 text-amber-400' />
                {f}
              </p>
            ))}
          </motion.div>

          {/* Green */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className='rounded-2xl p-5'
            style={{
              border: '1px solid rgba(180,255,57,0.2)',
              background: 'rgba(180,255,57,0.04)',
            }}
          >
            <div className='flex items-center gap-2 mb-1'>
              <div className='h-2 w-2 rounded-full bg-[#b4ff39]' />
              <p className='text-[#b4ff39] text-[11px] font-bold'>
                {SCOUT_REPORT.green.label}
              </p>
            </div>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[10px] mb-1'
            >
              {SCOUT_REPORT.green.count} areas
            </p>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[11px] mb-4 leading-relaxed'
            >
              Strong attributes that stand out.
            </p>
            <div className='space-y-3'>
              {SCOUT_REPORT.green.items.map((item) => (
                <div key={item.area}>
                  <div className='flex items-center justify-between text-[12px]'>
                    <span style={{ color: 'var(--dash-text)' }}>
                      {item.area}
                    </span>
                    <span
                      style={{ color: 'var(--dash-text-muted)' }}
                      className='font-mono'
                    >
                      {item.score}/10
                    </span>
                  </div>
                  <ScoreBar score={item.score} color='#b4ff39' />
                </div>
              ))}
            </div>
            <p
              style={{ color: 'var(--dash-text-muted)' }}
              className='text-[11px] mt-4 mb-2 font-semibold'
            >
              Keep Doing
            </p>
            {SCOUT_REPORT.green.keepDoing.map((f) => (
              <p
                key={f}
                className='flex items-start gap-1.5 text-[11px] mt-1'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                <ArrowRight className='h-3 w-3 shrink-0 mt-0.5 text-[#b4ff39]' />
                {f}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
      {/* Summary + Comparison */}
      <div className='grid grid-cols-1 gap-5 lg:grid-cols-2'>
        {/* Scout Summary */}
        <div
          className='rounded-2xl p-5'
          style={{
            border: '1px solid var(--dash-border)',
            background: 'var(--dash-surface)',
          }}
        >
          <div className='flex items-center gap-2 mb-4'>
            <span>💬</span>
            <h3
              className='font-bold text-sm'
              style={{ color: 'var(--dash-text)' }}
            >
              Scout Summary
            </h3>
          </div>
          <div
            className='pl-4 py-1'
            style={{ borderLeft: '2px solid #b4ff39' }}
          >
            <p
              className='text-[12px] sm:text-[13px] leading-relaxed'
              style={{ color: 'var(--dash-text-muted)' }}
            >
              {SCOUT_REPORT.summary}
            </p>
          </div>
          <div
            className='mt-5 pt-4 flex items-center justify-between flex-wrap gap-3'
            style={{ borderTop: '1px solid var(--dash-border)' }}
          >
            <div className='flex items-center gap-2.5'>
              <div
                className='h-9 w-9 rounded-full flex items-center justify-center'
                style={{
                  background: 'rgba(180,255,57,0.1)',
                  border: '1px solid rgba(180,255,57,0.2)',
                }}
              >
                <span className='text-[#b4ff39] font-bold text-[11px]'>
                  {SCOUT_REPORT.scout.initials}
                </span>
              </div>
              <div>
                <p
                  className='text-[12px] font-bold'
                  style={{ color: 'var(--dash-text)' }}
                >
                  {SCOUT_REPORT.scout.name}
                </p>
                <p
                  className='text-[11px]'
                  style={{ color: 'var(--dash-text-muted)' }}
                >
                  {SCOUT_REPORT.scout.role}
                </p>
              </div>
            </div>
            <div className='text-right'>
              <p
                className='text-[10px]'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                Scouted on
              </p>
              <p
                className='text-[12px] font-bold'
                style={{ color: 'var(--dash-text)' }}
              >
                {SCOUT_REPORT.scoutedOn}
              </p>
            </div>
          </div>
        </div>

        {/* Player Comparison */}
        <div
          className='rounded-2xl p-5'
          style={{
            border: '1px solid var(--dash-border)',
            background: 'var(--dash-surface)',
          }}
        >
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-2'>
              <span>👤</span>
              <h3
                className='font-bold text-sm'
                style={{ color: 'var(--dash-text)' }}
              >
                Player Comparison
              </h3>
            </div>
            <span
              className='text-[11px]'
              style={{ color: 'var(--dash-text-muted)' }}
            >
              vs other RW in camp
            </span>
          </div>
          <p className='text-[#b4ff39] font-bold text-4xl sm:text-5xl'>
            {SCOUT_REPORT.comparison.rank}
          </p>
          <p
            className='text-[12px] mt-1'
            style={{ color: 'var(--dash-text-muted)' }}
          >
            out of {SCOUT_REPORT.comparison.outOf} players in your position
          </p>
          <div className='mt-4 space-y-3'>
            {SCOUT_REPORT.comparison.metrics.map((m) => (
              <div key={m.label} className='flex items-center gap-3'>
                <span
                  className='text-[12px] w-20 shrink-0'
                  style={{ color: 'var(--dash-text)' }}
                >
                  {m.label}
                </span>
                <div
                  className='flex-1 h-1.5 rounded-full overflow-hidden'
                  style={{ background: 'var(--dash-border)' }}
                >
                  <div
                    className='h-full rounded-full bg-[#b4ff39]'
                    style={{
                      width: `${100 - parseInt(m.rank.replace('Top ', ''))}%`,
                    }}
                  />
                </div>
                <span className='text-[#b4ff39] text-[11px] font-bold w-14 text-right shrink-0'>
                  {m.rank}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Development Plan */}
      <div>
        <div className='flex items-center gap-2 mb-4'>
          <span>💡</span>
          <h3
            className='font-bold text-sm'
            style={{ color: 'var(--dash-text)' }}
          >
            Development Plan Suggestion
          </h3>
        </div>
        <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
          {SCOUT_REPORT.developmentPlan.map((item, i) => (
            <motion.div
              key={item.area}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className='rounded-xl p-4'
              style={{
                border: '1px solid var(--dash-border)',
                background: 'var(--dash-surface)',
              }}
            >
              <div
                className='h-6 w-6 rounded-full flex items-center justify-center mb-3'
                style={{
                  background:
                    item.priority === 'High'
                      ? 'rgba(239,68,68,0.15)'
                      : item.priority === 'Strength'
                        ? 'rgba(180,255,57,0.15)'
                        : 'rgba(245,158,11,0.15)',
                }}
              >
                <div
                  className='h-2 w-2 rounded-full'
                  style={{
                    background:
                      item.priority === 'High'
                        ? '#ef4444'
                        : item.priority === 'Strength'
                          ? '#b4ff39'
                          : '#f59e0b',
                  }}
                />
              </div>
              <p
                className='text-[12px] font-bold leading-snug'
                style={{ color: 'var(--dash-text)' }}
              >
                {item.area}
              </p>
              <p
                className='text-[10px] mt-1'
                style={{ color: 'var(--dash-text-muted)' }}
              >
                {item.duration} · {item.priority} Priority
              </p>
            </motion.div>
          ))}
        </div>
        <p
          className='text-center text-[12px] italic mt-6'
          style={{ color: 'var(--dash-text-muted)' }}
        >
          "Talent wins games, but teamwork and intelligence win championships."
        </p>
      </div>
      {/* Summary + Comparison */}
      <div className='grid grid-cols-1 gap-5 lg:grid-cols-2'>
        {/* Scout Summary */}
        <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5'>
          <div className='flex items-center gap-2 mb-4'>
            <span>💬</span>
            <h3 className='text-[var(--dash-text)] font-bold text-sm'>
              Scout Summary
            </h3>
          </div>
          <div className='border-l-2 border-[#b4ff39] pl-4'>
            <p className='text-[var(--dash-text-muted)] text-[12px] sm:text-[13px] leading-relaxed'>
              {SCOUT_REPORT.summary}
            </p>
          </div>
          <div className='mt-5 flex items-center justify-between flex-wrap gap-3'>
            <div className='flex items-center gap-2.5'>
              <div className='h-9 w-9 rounded-full bg-[#b4ff39]/10 border border-[#b4ff39]/20 flex items-center justify-center'>
                <span className='text-[#b4ff39] font-bold text-[11px]'>
                  {SCOUT_REPORT.scout.initials}
                </span>
              </div>
              <div>
                <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                  {SCOUT_REPORT.scout.name}
                </p>
                <p className='text-[var(--dash-text-muted)] text-[11px]'>
                  {SCOUT_REPORT.scout.role}
                </p>
              </div>
            </div>
            <div className='text-right'>
              <p className='text-[var(--dash-text-muted)] text-[10px]'>
                Scouted on
              </p>
              <p className='text-[var(--dash-text)] text-[12px] font-bold'>
                {SCOUT_REPORT.scoutedOn}
              </p>
            </div>
          </div>
        </div>

        {/* Player Comparison */}
        <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5'>
          <div className='flex items-center justify-between mb-4'>
            <div className='flex items-center gap-2'>
              <span>👤</span>
              <h3 className='text-[var(--dash-text)] font-bold text-sm'>
                Player Comparison
              </h3>
            </div>
            <span className='text-[var(--dash-text-muted)] text-[11px]'>
              vs other RW in camp
            </span>
          </div>
          <p className='text-[#b4ff39] font-bold text-4xl sm:text-5xl'>
            {SCOUT_REPORT.comparison.rank}
          </p>
          <p className='text-[var(--dash-text-muted)] text-[12px] mt-1'>
            out of {SCOUT_REPORT.comparison.outOf} players in your position
          </p>
          <div className='mt-4 space-y-3'>
            {SCOUT_REPORT.comparison.metrics.map((m) => (
              <div key={m.label} className='flex items-center gap-3'>
                <span className='text-[var(--dash-text)] text-[12px] w-20 shrink-0'>
                  {m.label}
                </span>
                <div className='flex-1 h-1.5 bg-[var(--dash-border)] rounded-full overflow-hidden'>
                  <div
                    className='h-full bg-[#b4ff39] rounded-full'
                    style={{
                      width: `${100 - parseInt(m.rank.replace('Top ', ''))}%`,
                    }}
                  />
                </div>
                <span className='text-[#b4ff39] text-[11px] font-bold w-14 text-right shrink-0'>
                  {m.rank}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Development Plan */}
      <div>
        <div className='flex items-center gap-2 mb-4'>
          <span>💡</span>
          <h3 className='text-[var(--dash-text)] font-bold text-sm'>
            Development Plan Suggestion
          </h3>
        </div>
        <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
          {SCOUT_REPORT.developmentPlan.map((item, i) => (
            <motion.div
              key={item.area}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className='rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-4'
            >
              <div
                className={cn(
                  'h-6 w-6 rounded-full flex items-center justify-center mb-3',
                  item.priority === 'High'
                    ? 'bg-red-500/15'
                    : item.priority === 'Strength'
                      ? 'bg-[#b4ff39]/15'
                      : 'bg-amber-500/15',
                )}
              >
                <div
                  className={cn(
                    'h-2 w-2 rounded-full',
                    item.priority === 'High'
                      ? 'bg-red-400'
                      : item.priority === 'Strength'
                        ? 'bg-[#b4ff39]'
                        : 'bg-amber-400',
                  )}
                />
              </div>
              <p className='text-[var(--dash-text)] text-[12px] font-bold leading-snug'>
                {item.area}
              </p>
              <p className='text-[var(--dash-text-muted)] text-[10px] mt-1'>
                {item.duration} · {item.priority} Priority
              </p>
            </motion.div>
          ))}
        </div>
        <p className='text-center text-[var(--dash-text-muted)] text-[12px] italic mt-6'>
          "Talent wins games, but teamwork and intelligence win championships."
        </p>
      </div>
    </div>
  )
}
