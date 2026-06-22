import React from 'react'
import Link from 'next/link'
import { Instagram, Facebook, Linkedin, Twitter, Youtube } from 'lucide-react'
import { FaWhatsapp, FaTiktok } from 'react-icons/fa'
import { Routes } from '@/routes'

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/golafly/',
    icon: Instagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61589922166546',
    icon: Facebook,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@golafly?si=cFqwkcYCy1q9yuZ5',
    icon: Youtube,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/68992893',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    href: 'https://x.com/golafly?s=20',
    icon: Twitter,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@golafly',
    icon: FaTiktok,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/447466398696',
    icon: FaWhatsapp,
  },
]

const GRADIENT_BG = '/figma/f0a42d752c8086e9be6b45641ffeb2e31cc642cc.png'
const GRID_BG = '/figma/80f0d270a559b792b5b5bf890834121eb11d171f.png'

const Footer = () => {
  return (
    <footer className='dark-section relative isolate overflow-hidden bg-[#040504] border-t border-lp-border-strong pt-16 pb-8'>
      {/* Layer 1 — full-footer gradient (Figma export): top green-white band + bottom-right glow */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10'
        style={{
          backgroundImage: `url(${GRADIENT_BG})`,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Layer 2 — soft grid overlay (Figma export), tiled across the whole footer */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 opacity-60 mix-blend-screen'
        style={{
          backgroundImage: `url(${GRID_BG})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '1440px auto',
        }}
      />

      <div className='container-custom px-custom'>
        {/* Newsletter Section */}
        <div className='flex flex-col lg:flex-row items-center justify-between pb-12 border-b border-lp-border-strong gap-8'>
          <div className='text-center lg:text-left'>
            <h2 className='text-lp-text-heading text-2xl font-bold uppercase mb-2'>
              Stay Connected
            </h2>
            <p className='text-lp-text-subtle text-sm'>
              Join our community for exclusive updates and offers.
            </p>
          </div>
          <div className='flex flex-col sm:flex-row w-full lg:w-auto gap-3'>
            <input
              type='email'
              placeholder='Enter your email address'
              className='w-full lg:w-[320px] px-5 py-3 border border-lp-border-strong bg-form-input-bg text-form-text placeholder:text-form-placeholder text-sm focus:outline-none focus:border-brand-gold-main transition-colors'
            />
            <button className='btn-primary whitespace-nowrap !px-8'>
              Subscribe
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-[1.6fr_1fr_1fr_0.7fr_0.7fr_0.8fr_1fr] gap-8 lg:gap-x-6 lg:gap-y-10 py-12 border-b border-lp-border-strong'>
          {/* 1. Brand & Copyright */}
          <div className='flex flex-col gap-6 col-span-2 md:col-span-1'>
            <Link href={Routes.home} className='flex items-center gap-2'>
              <img src='/golaflyIcon.png' alt='Golafly Logo' className='w-14' />
              <span className='text-lp-text-heading font-bold text-xl tracking-[2px] uppercase'>
                GOLAFLY
              </span>
            </Link>
            <div className='text-lp-text-subtle text-[13px] leading-relaxed hidden lg:block'>
              Copyright © {new Date().getFullYear()} of the Golafly,
              <br />
              all rights reserved.
            </div>
          </div>

          {/* 2. Program */}
          <div className='flex flex-col gap-5'>
            <h4 className='text-lp-text-heading text-sm font-extrabold tracking-[1px] uppercase'>
              Program
            </h4>
            <ul className='flex flex-col gap-3'>
              <li>
                <Link
                  href={Routes.footballTourism}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Football Tourism
                </Link>
              </li>
              <li>
                <Link
                  href={Routes.sportsMarketing}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Sports Marketing
                </Link>
              </li>
              <li>
                <Link
                  href={Routes.playerManagement}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Player Management
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Tourism Package */}
          <div className='flex flex-col gap-5'>
            <h4 className='text-lp-text-heading text-sm font-extrabold tracking-[1px] uppercase'>
              Tourism Packages
            </h4>
            <ul className='flex flex-col gap-3'>
              <li>
                <Link
                  href={Routes.trialShowCase}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Trials & Showcase
                </Link>
              </li>
              <li>
                <Link
                  href={Routes.matchdayExperiences}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Match-day Experience
                </Link>
              </li>
              <li>
                <Link
                  href={Routes.iconicVenues}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Iconic Football Venues
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Company */}
          <div className='flex flex-col gap-5'>
            <h4 className='text-lp-text-heading text-sm font-extrabold tracking-[1px] uppercase'>
              Company
            </h4>
            <ul className='flex flex-col gap-3'>
              <li>
                <Link
                  href='/about'
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href={Routes.blog}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href={Routes.faq}
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* 5. Legal */}
          <div className='flex flex-col gap-5'>
            <h4 className='text-lp-text-heading text-sm font-extrabold tracking-[1px] uppercase'>
              Legal
            </h4>
            <ul className='flex flex-col gap-3'>
              <li>
                <Link
                  href='/legal/terms-and-conditons'
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href='/legal/privacy-policy'
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href='/legal/refund-policy'
                  className='text-lp-text-subtle text-[13px] hover:text-brand-gold-main transition-colors'
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* 6. Offices */}

          <div className='flex flex-col gap-5'>
            <h4 className='text-lp-text-heading text-sm font-extrabold tracking-[1px] uppercase mt-2 lg:mt-0'>
              Offices
            </h4>
            <ul className='flex flex-col gap-4'>
              <li className='text-lp-text-subtle text-[13px] leading-relaxed'>
                <strong className='text-lp-text-heading font-semibold block mb-1'>
                  London
                </strong>
                128 City Road <br />
                London EC1V 2NX <br />
                United Kingdom
              </li>
              <li className='text-lp-text-subtle text-[13px] leading-relaxed'>
                <strong className='text-lp-text-heading font-semibold block mb-1'>
                  Barcelona
                </strong>
                C/ Cal Ciso 69 <br />
                Barcelona 08038 <br />
                Spain
              </li>
            </ul>
          </div>

          {/* 7. Contact */}
          <div className='flex flex-col gap-5'>
            <h4 className='text-lp-text-heading text-sm font-extrabold tracking-[1px] uppercase mt-2 lg:mt-0'>
              Contact
            </h4>
            <ul className='flex flex-col gap-3'>
              <li className='text-lp-text-subtle text-[13px]'>
                +44 7466 398696
              </li>
              <li className='text-lp-text-subtle text-[13px]'>
                contact@golafly.com
              </li>
              <li>
                <a
                  href='https://calendly.com/golafly-ltd/30min'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-lp-text-subtle text-[13px] underline underline-offset-2 hover:text-brand-gold-main transition-colors'
                >
                  Book a call
                </a>
              </li>

              <li className='pt-2'>
                <div className='flex flex-wrap items-center gap-4'>
                  {socialLinks.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={name}
                      className='text-lp-text-subtle hover:text-brand-gold-main transition-colors'
                    >
                      <Icon className='size-5' />
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Partners */}
        {/* <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-8 opacity-60">
          <div className="flex items-center gap-6">
            <img
              src="/ad034564e0725437230cb6b71f0fd7a7c573d564.svg"
              alt="Shield"
              className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <img
              src="/509d4d2b39120bb20c51c8b754097d0ba0e4cd54.svg"
              alt="Trophy"
              className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
            />
            <img
              src="/aa37a68950971592ca28179ff15a24615c87ca99.svg"
              alt="Globe"
              className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
            />
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[#f7efe3] text-lg font-extrabold uppercase">
              LaLiga
            </span>
            <span className="text-[#f7efe3] text-lg font-extrabold uppercase">
              FIFA
            </span>
          </div>
        </div> */}

        {/* Mobile Copyright (Visible only on mobile) */}
        <div className='pt-8 text-center border-t border-lp-border-strong mt-6 lg:hidden'>
          <p className='text-lp-text-subtle text-[13px] leading-relaxed'>
            Copyright © {new Date().getFullYear()} of the Golafly, all rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
