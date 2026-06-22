import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProfileClient } from './client'

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Your football identity on GolaFly.',
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading profile...
        </div>
      }
    >
      <ProfileClient />
    </Suspense>
  )
}
