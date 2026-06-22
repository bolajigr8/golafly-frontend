import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ScoutReportClient } from './client'

export const metadata: Metadata = {
  title: 'Scout Report',
  description: 'Your scout report from GolaFly Elite Scouting Camp 2026.',
}

export default function ScoutReportPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading scout report...
        </div>
      }
    >
      <ScoutReportClient />
    </Suspense>
  )
}
