'use client'

import React, { useState } from 'react'
import { ChevronDown, MoveRight } from 'lucide-react'
import { VideoModal } from '@/components/shared/video-modal'
import { Routes } from '@/routes'
import ReusableHero from '../shared/ReusableHero'
import { useRouter } from 'next/navigation'

const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const router = useRouter()

  const bottomNav = [
    { label: 'Talent Scouting', route: Routes.matchdayExperiences },
    { label: 'Career Planning', route: Routes.trialShowCase },
    { label: 'Trial Management', route: Routes.playerManagement },
    { label: 'Contract Support', route: Routes.sportsMarketing },
    { label: 'FIFA Licensed', route: Routes.iconicVenues },
  ]

  return (
    <>
      <ReusableHero
        title={
          <h1 className='text-6xl md:text-8xl font-bold leading-[0.9] mb-8 tracking-tighter text-white'>
            Professional <br />
            Opportunities <br /> & {''}
            <span className='text-[#76B900] '>Club Offers</span> <br />
          </h1>
        }
        description='Explore exclusive trials and contract offers from top clubs.
                Apply through Golafly to be considered by our management team.'
        // src="/fd9580b44bb8e95e5069f3bfee8901a9c142c8c4.png"
        tags={['Professional Opportunities', 'Club Trials']}
        actions={
          <div className='flex flex-wrap gap-4 items-center'>
            <button
              onClick={() => router.push('/apply-now')}
              className='bg-[#a3ff00] text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#b4ff33] transition-colors shadow-xl shadow-[#a3ff00]/30'
            >
              Start Application
              <div className='w-6 h-6 flex items-center justify-center'>
                <MoveRight size={12} className='text-[#000] fill-current' />
              </div>
            </button>
            {/* <a
              href="#programs"
              className="px-8 py-4 rounded-full border border-black/10 dark:border-white/20 font-bold text-gray-700 dark:text-white flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Explore Programs <ChevronDown size={18} />
            </a> */}
          </div>
        }
        bottomNav={bottomNav}
      />

      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </>
  )
}

export default Hero
