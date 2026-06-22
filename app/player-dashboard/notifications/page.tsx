import type { Metadata } from 'next'
import { Suspense } from 'react'
import { NotificationsClient } from './client'

export const metadata: Metadata = {
  title: 'Notifications',
  description: 'Stay updated with everything that matters.',
}

export default function NotificationsPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading notifications...
        </div>
      }
    >
      <NotificationsClient />
    </Suspense>
  )
}
