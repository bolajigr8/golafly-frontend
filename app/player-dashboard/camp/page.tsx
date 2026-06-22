import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CampClient } from './client'

export const metadata: Metadata = {
  title: 'Camp',
  description: 'Your camps, schedule and documents.',
}

export default function CampPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading camp details...
        </div>
      }
    >
      <CampClient />
    </Suspense>
  )
}
