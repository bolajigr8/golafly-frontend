import type { Metadata } from 'next'
import { Suspense } from 'react'
import { MyCVClient } from './client'

export const metadata: Metadata = {
  title: 'My CV',
  description:
    'Your professional football profile. Share. Download. Get Discovered.',
}

export default function MyCVPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading CV...
        </div>
      }
    >
      <MyCVClient />
    </Suspense>
  )
}
