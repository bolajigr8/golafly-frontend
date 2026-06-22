import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PlayerSidebar } from '@/components/player-dashboard/PlayerSidebar'
import { PlayerTopbar } from '@/components/player-dashboard/PlayerTopbar'

export const metadata: Metadata = {
  title: { default: 'Player Dashboard — GolaFly', template: '%s | GolaFly' },
  description:
    'Manage your football profile, scout reports, camp details and more.',
}

export default function PlayerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex h-screen overflow-hidden bg-[var(--dash-bg)]'>
      <PlayerSidebar />
      <div className='flex flex-1 flex-col overflow-hidden'>
        <Suspense
          fallback={
            <div className='h-14 border-b border-[var(--dash-border)] bg-[var(--dash-bg)]' />
          }
        >
          <PlayerTopbar />
        </Suspense>
        <main className='flex-1 px-4  overflow-y-auto'>
          <Suspense
            fallback={
              <div className='flex items-center justify-center h-64'>
                <div className='h-8 w-8 rounded-full border-2 border-[#b4ff39] border-t-transparent animate-spin' />
              </div>
            }
          >
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  )
}
