import type { Metadata } from 'next'
import { Suspense } from 'react'
import { MyVideosClient } from './client'

export const metadata: Metadata = {
  title: 'My Videos',
  description: 'Show your talent. Get discovered.',
}

export default function MyVideosPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading videos...
        </div>
      }
    >
      <MyVideosClient />
    </Suspense>
  )
}
