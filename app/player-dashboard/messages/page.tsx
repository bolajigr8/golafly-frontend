import type { Metadata } from 'next'
import { Suspense } from 'react'
import { MessagesClient } from './client'

export const metadata: Metadata = {
  title: 'Messages',
  description: 'Chat with scouts, coaches and support.',
}

export default function MessagesPage() {
  return (
    <Suspense
      fallback={
        <div className='p-6 text-[var(--dash-text-muted)] text-sm'>
          Loading messages...
        </div>
      }
    >
      <MessagesClient />
    </Suspense>
  )
}
