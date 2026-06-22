import type { Metadata } from 'next'
import { Suspense } from 'react'
import { HomeDashboard } from '@/components/player-dashboard/home/HomeDashboard'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Your GolaFly player dashboard overview.',
}

export default function PlayerHomePage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading...
        </div>
      }
    >
      <HomeDashboard />
    </Suspense>
  )
}
