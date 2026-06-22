'use client'

import { Routes } from '@/routes'
import { MoveRight } from 'lucide-react'
import ReusableHero from '../shared/ReusableHero'

const Hero = () => {
  const bottomNav = [
    { label: 'Spain', route: Routes.matchdayExperiences },
    { label: 'Portugal', route: Routes.trialShowCase },
    { label: 'Germany', route: Routes.playerManagement },
    { label: 'Italy', route: Routes.sportsMarketing },
    { label: '1 week - 6 months', route: Routes.iconicVenues },
  ]
  return (
    <>
      <ReusableHero
        title={
          <h1 className='text-6xl md:text-8xl font-bold leading-[0.9] mb-8 tracking-tighter text-white'>
            Train At <br />
            Professional <br />
            <span className='text-[#76B900] '>Academics</span> <br />
          </h1>
        }
        description='Short-term football development experiences from 1 week to 6
                months at partner academies across Spain, Portugal, Germany, and
                Italy.'
        src='/fd9580b44bb8e95e5069f3bfee8901a9c142c8c4.png'
        tags={['Football Academy']}
        actions={
          <div className='flex flex-wrap gap-4 items-center'>
            <a
              href='#top-tier'
              className='bg-[#a3ff00] text-black px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-[#b4ff33] transition-colors shadow-xl shadow-[#a3ff00]/30'
            >
              Browse Academics
              <div className='w-6 h-6 flex items-center justify-center'>
                <MoveRight size={12} className='text-[#000] fill-current' />
              </div>
            </a>
          </div>
        }
        bottomNav={bottomNav}
      />
    </>
  )
}

export default Hero
