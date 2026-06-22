import type { Metadata } from 'next'
import { Suspense } from 'react'
import { SettingsClient } from './client'

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Manage your account, preferences and privacy.',
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading settings...
        </div>
      }
    >
      <SettingsClient />
    </Suspense>
  )
}
