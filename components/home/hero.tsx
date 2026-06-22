'use client'

import { useState, useEffect } from 'react'
import { Play, ChevronDown, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { VideoModal } from '@/components/shared/video-modal'
import { Routes } from '@/routes'

const SLIDE_COUNT = 2
const SLIDE_INTERVAL = 6000

const stats = [
  { value: '37', label: 'Partner clubs - Europe & Africa' },
  { value: '120+', label: 'Players represented' },
  { value: '14', label: 'Countries served' },
  { value: 'FIFA', label: 'Licensed agent' },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  const slides = [
    {
      // Figma node 205:3
      src: '/golafly/375ca775-1d44-442a-95b1-3fba035097b3.png',
      tags: ['Football Tourism', 'Player Management', 'Sports Marketing'],
      title: (
        <h1
          className='font-black leading-none tracking-tighter text-white uppercase'
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
          }}
        >
          Your
          <br />
          Pathway
          <br />
          In <span className='text-[#a3ff00]'>Global</span>
          <br />
          <span className='text-[#a3ff00]'>Football</span>
        </h1>
      ),
      description:
        'Unlock opportunities and experience the world through elite football tours, professional trials, and full-service player management.',
      actions: (
        <div className='flex flex-wrap gap-3 items-center'>
          <button
            onClick={() => setIsVideoOpen(true)}
            className='bg-black/60 border border-white/20 backdrop-blur-md text-white px-6 py-3.5 rounded-full font-bold uppercase text-xs flex items-center gap-3 hover:bg-black/80 transition-all'
          >
            <span className='w-6 h-6 bg-[#a3ff00] rounded-full flex items-center justify-center flex-shrink-0'>
              <Play size={10} className='text-black fill-current ml-0.5' />
            </span>
            Watch Reel
          </button>
          <a
            href='#programs'
            className='px-6 py-3.5 rounded-full border border-white/30 font-bold text-white text-xs uppercase flex items-center gap-2 hover:bg-white/10 transition-colors backdrop-blur-md'
          >
            Explore Programs <ChevronDown size={16} />
          </a>
        </div>
      ),
    },
    {
      // Figma node 205:2
      src: '/golafly/10.png',
      tags: ['Scouting Camp', 'Barcelona', 'July 15–28'],
      title: (
        <h1
          className='font-black leading-none tracking-tighter text-white uppercase'
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
          }}
        >
          Your Stage
          <br />
          Is <span className='text-[#a3ff00]'>Barcelona</span>
        </h1>
      ),
      description:
        '5 days of professional training, tactical sessions, and individual scouting reports. Ages 17–23. Accommodation and meals included.',
      actions: (
        <div className='flex flex-wrap gap-3 items-center'>
          <Link
            href={Routes.footballTourism}
            className='bg-[#a3ff00] text-black px-6 py-3.5 rounded-full font-black uppercase text-xs flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-[#a3ff00]/30'
          >
            Apply Now <ArrowRight size={14} />
          </Link>
          <Link
            href={'/tourism-packages/3'}
            className='px-6 py-3.5 rounded-full border border-white/30 font-bold text-white text-xs uppercase flex items-center gap-2 hover:bg-white/10 transition-colors backdrop-blur-md'
          >
            Camp Details <ChevronDown size={16} />
          </Link>
        </div>
      ),
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDE_COUNT)
    }, SLIDE_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  return (
    <>
      <div
        className='relative w-full overflow-hidden bg-black'
        style={{ minHeight: '100svh' }}
      >
        {/* Background images — both slides rendered, cross-faded via opacity.
            This lets next/image preload + optimize both, and keeps the
            first (LCP) image eligible for priority/preload. */}
        {slides.map((s, i) => (
          <div
            key={`bg-${i}`}
            className='absolute inset-0 transition-opacity duration-1000 ease-in-out'
            style={{ opacity: i === current ? 1 : 0, zIndex: 0 }}
            aria-hidden={i !== current}
          >
            <Image
              src={s.src}
              alt=''
              fill
              priority={i === 0}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              loading={i === 0 ? 'eager' : 'lazy'}
              quality={75}
              sizes='100vw'
              className='object-cover object-top'
            />
          </div>
        ))}

        {/* Overlay effects — separated from the cross-fade so they don't
            re-mount/re-animate on every slide change */}
        <div
          className='absolute inset-0 pointer-events-none'
          style={{ zIndex: 1 }}
        >
          {/* Dark-to-transparent gradient — left side */}
          <div
            className='absolute inset-0'
            style={{
              background: `linear-gradient(
                90deg,
                rgba(0,0,0,0.96) 0%,
                rgba(5,15,5,0.92) 18%,
                rgba(15,40,10,0.78) 38%,
                rgba(35,90,15,0.38) 62%,
                rgba(163,255,0,0.06) 100%
              )`,
            }}
          />

          {/* Neon green glow (right side) */}
          <div
            className='absolute inset-0'
            style={{
              background: `radial-gradient(
                circle at 78% 35%,
                rgba(163,255,0,0.25) 0%,
                rgba(163,255,0,0.08) 22%,
                transparent 55%
              )`,
              mixBlendMode: 'screen',
            }}
          />

          {/* Subtle grid */}
          <div
            className='absolute inset-0 opacity-[0.04]'
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '72px 72px',
            }}
          />

          {/* Diagonal accent slashes */}
          <div className='absolute inset-0 overflow-hidden'>
            <svg
              viewBox='0 0 1440 900'
              preserveAspectRatio='none'
              className='w-full h-full'
            >
              <path
                d='M-40,220 L360,60 L400,90 L0,280 Z'
                fill='#a3ff00'
                opacity='.10'
              />
              <path
                d='M-40,320 L460,90 L480,110 L-10,360 Z'
                fill='#a3ff00'
                opacity='.06'
              />
            </svg>
          </div>
        </div>

        {/* Foreground content */}
        <div
          className='relative flex flex-col'
          style={{ minHeight: '100svh', zIndex: 10 }}
        >
          <div className='flex-1 flex flex-col justify-center container mx-auto px-6 pt-28 md:pt-36 pb-16'>
            <AnimatePresence mode='wait'>
              <motion.div
                key={`content-${current}`}
                className='max-w-2xl'
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Tags — single inline row with bullet separators */}
                <p className='mb-6 text-[10px] uppercase tracking-[0.22em] text-[#a3ff00] font-bold flex flex-wrap items-center gap-x-2 gap-y-1'>
                  {slide.tags.map((tag) => (
                    <span key={tag} className='flex items-center gap-2'>
                      <span className='w-1.5 h-1.5 rounded-full bg-[#a3ff00] shadow-[0_0_6px_#a3ff00] flex-shrink-0' />
                      {tag}
                    </span>
                  ))}
                </p>

                {/* Title */}
                <div className='drop-shadow-[0_0_30px_rgba(163,255,0,0.08)] mb-6'>
                  {slide.title}
                </div>

                {/* Description */}
                <p className='text-zinc-300 text-sm md:text-base max-w-lg mb-10 leading-relaxed'>
                  {slide.description}
                </p>

                {/* CTA buttons */}
                {slide.actions}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className='pb-8 flex justify-center gap-2'>
            {Array.from({ length: SLIDE_COUNT }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'w-8 bg-[#a3ff00]'
                    : 'w-1.5 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <footer
        className='border-t border-white/10 bg-black py-16'
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        <div className='container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12'>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className='flex flex-col gap-3'
            >
              <span className='text-5xl md:text-6xl font-black text-[#a3ff00] tracking-tighter drop-shadow-[0_0_18px_rgba(163,255,0,0.35)]'>
                {stat.value}
              </span>
              <span className='text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold leading-tight'>
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </footer>

      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </>
  )
}
