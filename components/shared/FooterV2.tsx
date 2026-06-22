'use client'

import Link from 'next/link'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'
import { useState } from 'react'
import { Routes } from '@/routes'

// Figma assets — node 190:2
const FOOT_BG = '/golafly/f0a42d752c8086e9be6b45641ffeb2e31cc642cc.png'
const FOOT_GRID = '/golafly/80f0d270a559b792b5b5bf890834121eb11d171f.png'
const LOGO_IMG = '/golafly/logo.png'

const FOOTER_SOCIALS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/golafly/',
    icon: Instagram,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/68992893',
    icon: Linkedin,
  },
  { name: 'Twitter', href: 'https://x.com/golafly?s=20', icon: Twitter },
  { name: 'WhatsApp', href: 'https://wa.me/447466398696', icon: FaWhatsapp },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61589922166546',
    icon: Facebook,
  },
  { name: 'TikTok', href: 'https://www.tiktok.com/@golafly', icon: FaTiktok },
]

const FOOTER_COLUMNS = [
  {
    heading: 'Program',
    links: [
      { label: 'Football Tourism', href: Routes.footballTourism },
      { label: 'Sports Marketing', href: Routes.sportsMarketing },
      { label: 'Player Management', href: Routes.playerManagement },
    ],
  },
  {
    heading: 'Tourism',
    links: [
      { label: 'Trials & Showcase', href: Routes.trialShowCase },
      { label: 'Match-day Experience', href: Routes.matchdayExperiences },
      { label: 'Iconic Football Venues', href: Routes.iconicVenues },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: Routes.about },
      { label: 'Blog', href: Routes.blog },
      { label: 'FAQ', href: Routes.faq },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms & Conditions', href: Routes.legalTerms },
      { label: 'Privacy Policy', href: Routes.legalPrivacy },
      { label: 'Refund Policy', href: Routes.legalRefund },
    ],
  },
] as const

const OFFICES = [
  { city: 'London', lines: ['128 City Road · EC1V 2NX', 'United Kingdom'] },
  { city: 'Barcelona', lines: ['C/ Cal Ciso 69 · 08038', 'Spain'] },
] as const

export default function Footer() {
  const [email, setEmail] = useState('')

  return (
    <footer className='relative w-full overflow-hidden bg-black border-t border-[rgba(183,255,0,0.2)] shadow-[0px_-1px_0px_0px_rgba(183,255,0,0.04)]'>
      {/* ── Background texture layers ── */}
      <div className='pointer-events-none absolute inset-0 z-0'>
        {/* Diagonal lines */}
        <img
          src={FOOT_BG}
          alt=''
          className='absolute inset-0 h-full w-full object-cover'
        />
        {/* Grid overlay */}
        <img
          src={FOOT_GRID}
          alt=''
          className='absolute inset-0 h-full w-full object-cover'
        />
      </div>

      {/* ── Inset glow ── */}
      <div className='pointer-events-none absolute inset-0 z-0 shadow-[inset_0px_1px_60px_0px_rgba(183,255,0,0.04)]' />

      {/* ── Content ── */}
      <div className='relative z-10 mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 sm:py-16 lg:px-8'>
        {/* Newsletter row */}
        <section className='flex flex-col gap-10 border-b border-[rgba(183,255,0,0.08)] pb-14 lg:flex-row lg:items-start lg:justify-between'>
          {/* Copy */}
          <div className='max-w-md space-y-3'>
            <div className='flex items-center gap-2.5'>
              <span className='inline-block size-1.5 rounded-full bg-[#b7ff00] shadow-[0_0_8px_rgba(183,255,0,0.55)]' />
              <span className='font-mono text-[11px] tracking-[2.86px] text-[#b7ff00]'>
                Stay Connected
              </span>
            </div>
            <h3 className='text-[26px] font-bold leading-[1.12] tracking-[-0.13px] text-[#f5f7f3]'>
              Exclusive trial windows,
              <br />
              offers &amp; football insights.
            </h3>
            <p className='max-w-xs text-sm leading-relaxed text-[#a6b0a3]'>
              Join 2,400+ players, coaches, and brands receiving our monthly
              briefing.
            </p>
          </div>

          {/* Form */}
          <div className='flex max-w-[420px] w-full flex-col gap-3 lg:items-end'>
            <p className='font-mono text-[11px] tracking-[2.42px] text-[#a6b0a3] lg:text-right'>
              Get the Golafly briefing
            </p>
            <div className='flex w-full items-center rounded-full border border-[rgba(183,255,0,0.2)] bg-[rgba(18,21,19,0.75)] px-[22px] py-[7px] backdrop-blur-sm'>
              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='you@email.com'
                className='min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#6c7668]'
              />
              <button
                type='button'
                className='ml-3 shrink-0 rounded-full bg-[#b7ff00] px-5 py-[9px] text-[11px] font-bold tracking-[1.76px] text-black shadow-[0_0_6px_rgba(183,255,0,0.35)] transition-all hover:shadow-[0_0_14px_rgba(183,255,0,0.55)]'
              >
                Subscribe
              </button>
            </div>
            <p className='text-sm text-[#6c7668] lg:text-right'>
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </section>

        {/* Main grid */}
        <section className='grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1fr_repeat(5,auto)]'>
          {/* Brand column */}
          <div className='space-y-5'>
            <Link href={Routes.home} className='inline-flex opacity-90'>
              <img
                src={LOGO_IMG}
                alt='Golafly'
                className='h-14 sm:h-18 object-contain'
              />
            </Link>
            <p className='max-w-[255px] text-sm leading-relaxed text-[#a6b0a3]'>
              Global football development, tourism, and sports marketing.
              Connecting talent, brands, and fans to real opportunities
              worldwide.
            </p>
            <div className='space-y-1 font-mono text-[11px] tracking-[1.32px] text-[#6c7668]'>
              <p>
                <a
                  href='mailto:contact@golafly.com'
                  className='transition-colors hover:text-[#b7ff00]'
                >
                  contact@golafly.com
                </a>
              </p>
              <p>
                <a
                  href='tel:+447466398696'
                  className='transition-colors hover:text-[#b7ff00]'
                >
                  +44 7466 398696
                </a>
              </p>
            </div>
            <div className='flex flex-wrap gap-2'>
              {FOOTER_SOCIALS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={name}
                  className='inline-flex size-[34px] items-center justify-center rounded-lg border border-[rgba(183,255,0,0.12)] text-[#a6b0a3] transition-all hover:border-[rgba(183,255,0,0.4)] hover:text-[#b7ff00]'
                >
                  <Icon className='size-4' />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className='space-y-6'>
              <h4 className='font-mono text-[11px] tracking-[2.42px] text-[#a6b0a3]'>
                {col.heading}
              </h4>
              <ul className='space-y-[27px]'>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className='text-[13px] text-[#a6b0a3] transition-colors hover:text-[#f5f7f3]'
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Offices */}
          <div className='space-y-6'>
            <h4 className='font-mono text-[11px] tracking-[2.42px] text-[#a6b0a3]'>
              Offices
            </h4>
            <div className='space-y-[27px]'>
              {OFFICES.map((office) => (
                <div key={office.city}>
                  <p className='text-xs font-bold leading-[20.4px] text-[#f5f7f3]'>
                    {office.city}
                  </p>
                  {office.lines.map((line) => (
                    <p
                      key={line}
                      className='text-xs leading-[20.4px] text-[#a6b0a3]'
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom bar */}
        <div className='mt-14 flex flex-col items-start justify-between gap-3 border-t border-[rgba(183,255,0,0.08)] pt-6 font-mono text-[10px] tracking-[1.4px] text-[#6c7668] sm:flex-row sm:items-center'>
          <p>© 2026 Golafly Ltd. All rights reserved.</p>
          <p>FIFA Licensed · Ethical Representation · Transparent Fees</p>
        </div>
      </div>
    </footer>
  )
}
