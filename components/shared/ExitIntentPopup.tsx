'use client'

import * as React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, CheckCircle2, Loader2, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { exitIntentSchema, type ExitIntentFormData } from '@/schema/applynow'
import { PhoneInput } from '../apply-now/phone-input'

const SESSION_SHOWN_KEY = 'golafly_exit_intent_shown'
const SESSION_LEAD_KEY = 'golafly_lead_captured'
const ARMED_DELAY_MS = 10000
const MOBILE_TIME_FALLBACK_MS = 55000
const MOBILE_SCROLL_THRESHOLD = 0.3
const MOBILE_SCROLL_UP_PX = 80

const SUPPRESSED_PATHS = [
  '/apply-now',
  '/book-consultation',
  '/register/player',
]

function ssGet(key: string): string | null {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}
function ssSet(key: string, value: string): void {
  try {
    sessionStorage.setItem(key, value)
  } catch {}
}

export default function ExitIntentPopup() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const isArmed = React.useRef(false)
  const hasShown = React.useRef(false)
  const lastScrollY = React.useRef(0)
  const maxScrollReached = React.useRef(0)
  const pageHeightRef = React.useRef(0)
  const mobileTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  )

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ExitIntentFormData>({
    resolver: zodResolver(exitIntentSchema),
    defaultValues: { firstName: '', email: '', phone: '' },
  })

  // ── Lead-captured listener (replaces global fetch monkey-patch) ───────────
  React.useEffect(() => {
    const handler = () => ssSet(SESSION_LEAD_KEY, '1')
    window.addEventListener('lead-captured', handler)
    return () => window.removeEventListener('lead-captured', handler)
  }, [])

  // ── Core trigger ──────────────────────────────────────────────────────────
  const triggerPopup = React.useCallback(() => {
    if (hasShown.current) return
    if (!isArmed.current) return
    if (ssGet(SESSION_SHOWN_KEY)) return
    if (ssGet(SESSION_LEAD_KEY)) return
    hasShown.current = true
    ssSet(SESSION_SHOWN_KEY, '1')
    setIsOpen(true)
  }, [])

  // ── Arm + mobile timer ────────────────────────────────────────────────────
  React.useEffect(() => {
    const isSuppressed = SUPPRESSED_PATHS.some((p) => pathname.startsWith(p))
    if (isSuppressed) return
    if (ssGet(SESSION_SHOWN_KEY)) return
    if (ssGet(SESSION_LEAD_KEY)) return

    const armTimer = setTimeout(() => {
      isArmed.current = true
      const isTouchDevice =
        typeof window !== 'undefined' &&
        ('ontouchstart' in window || navigator.maxTouchPoints > 0)
      if (isTouchDevice) {
        mobileTimerRef.current = setTimeout(
          () => triggerPopup(),
          MOBILE_TIME_FALLBACK_MS - ARMED_DELAY_MS,
        )
      }
    }, ARMED_DELAY_MS)

    return () => {
      clearTimeout(armTimer)
      if (mobileTimerRef.current) clearTimeout(mobileTimerRef.current)
    }
  }, [pathname, triggerPopup])

  // ── Desktop mouseleave ────────────────────────────────────────────────────
  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!isArmed.current) return
      if (e.clientY <= 10) triggerPopup()
    }
    document.addEventListener('mouseleave', handler)
    return () => document.removeEventListener('mouseleave', handler)
  }, [triggerPopup])

  // ── Visibility change ─────────────────────────────────────────────────────
  React.useEffect(() => {
    const handler = () => {
      if (document.visibilityState === 'hidden') triggerPopup()
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [triggerPopup])

  // ── Mobile scroll-up (throttled via rAF, cached page height) ──────────────
  React.useEffect(() => {
    const updatePageHeight = () => {
      pageHeightRef.current =
        document.documentElement.scrollHeight - window.innerHeight
    }
    updatePageHeight()
    window.addEventListener('resize', updatePageHeight)

    let ticking = false
    const handler = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const scrollY = window.scrollY
        const pageHeight = pageHeightRef.current
        const pct = pageHeight > 0 ? scrollY / pageHeight : 0
        if (pct > maxScrollReached.current) maxScrollReached.current = pct
        if (
          maxScrollReached.current >= MOBILE_SCROLL_THRESHOLD &&
          scrollY < lastScrollY.current - MOBILE_SCROLL_UP_PX
        ) {
          if (mobileTimerRef.current) {
            clearTimeout(mobileTimerRef.current)
            mobileTimerRef.current = null
          }
          triggerPopup()
        }
        lastScrollY.current = scrollY
        ticking = false
      })
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => {
      window.removeEventListener('scroll', handler)
      window.removeEventListener('resize', updatePageHeight)
    }
  }, [triggerPopup])

  // ── Close ─────────────────────────────────────────────────────────────────
  const handleClose = React.useCallback(() => {
    setIsOpen(false)
    setTimeout(() => setIsSubmitted(false), 400)
  }, [])

  // ── Submit ────────────────────────────────────────────────────────────────
  const onSubmit = async (data: ExitIntentFormData) => {
    try {
      const res = await fetch('/api/hubspot/exit-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok)
        console.warn('Exit intent HubSpot submission failed silently')
      else window.dispatchEvent(new CustomEvent('lead-captured'))
    } catch (err) {
      console.error('Exit intent submission error:', err)
    } finally {
      ssSet(SESSION_LEAD_KEY, '1')
      setIsSubmitted(true)
      setTimeout(() => handleClose(), 3000)
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key='exit-backdrop'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='fixed inset-0 z-[9998] bg-black/80'
              onClick={handleClose}
            />

            {/* Modal */}
            <motion.div
              key='exit-modal'
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className='fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none'
            >
              <div
                className='relative pointer-events-auto w-full overflow-hidden rounded-[28px] sm:rounded-[36px] border border-[#a3ff00]/60 bg-white dark:bg-[#050505] shadow-[0_40px_120px_rgba(0,0,0,0.15)] dark:shadow-[0_0_80px_rgba(163,230,53,0.12)] scrollbar-hide'
                style={{ maxWidth: '460px', maxHeight: '92vh' }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Glow orb (reduced blur for perf, hidden on mobile) */}
                <div className='hidden sm:block absolute -top-24 left-1/2 -translate-x-1/2 w-[320px] h-[320px] bg-[#a3ff00]/10 blur-[60px] rounded-full pointer-events-none' />

                {/* Close — sticky on mobile so it's always visible */}
                <button
                  onClick={handleClose}
                  aria-label='Close'
                  className='sticky sm:absolute top-3 sm:top-5 right-3 sm:right-5 z-20 ml-auto mr-3 sm:mr-0 mt-3 sm:mt-0 w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center rounded-full transition-all duration-200 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-[#a3ff00]/40 shadow-sm'
                  style={{ float: 'right' }}
                >
                  <X className='w-4 h-4 sm:w-3.5 sm:h-3.5' />
                </button>

                <AnimatePresence mode='wait'>
                  {!isSubmitted ? (
                    <motion.div
                      key='form-view'
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className='overflow-y-auto scrollbar-hide relative z-10 clear-both'
                      style={{ maxHeight: '92vh' }}
                    >
                      {/* Header */}
                      <div
                        className='px-6 sm:px-8 pt-4 sm:pt-10 pb-6 sm:pb-7'
                        style={{
                          borderBottom: '1px solid rgba(163,255,0,0.08)',
                        }}
                      >
                        <div className='flex items-center gap-2 mb-4'>
                          <span
                            className='w-1.5 h-1.5 rounded-full flex-shrink-0 bg-[#a3ff00]'
                            style={{ boxShadow: '0 0 8px #a3ff00' }}
                          />
                          <p className='text-[9px] font-black uppercase tracking-[0.25em] text-[#a3ff00]'>
                            READY TO APPLY?
                          </p>
                        </div>
                        <h2
                          className='font-black uppercase leading-[1.05] tracking-tight mb-4 text-zinc-900 dark:text-white'
                          style={{ fontSize: 'clamp(22px, 5vw, 28px)' }}
                        >
                          START YOUR APPLICATION <br />
                        </h2>
                        <p className='text-[12px] leading-[1.75] text-zinc-500 dark:text-zinc-400'>
                          Complete your details below and a Golafly advisor will
                          contact you to discuss your football background,
                          answer your questions, and guide you through the next
                          steps of the scouting camp application process.
                        </p>
                        {/* <div className='flex flex-wrap gap-2 mt-5'>
                          {[
                            '37 Partner Clubs',
                            '120+ Players',
                            'FIFA Licensed',
                          ].map((pill) => (
                            <span
                              key={pill}
                              className='text-[9px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full text-[#a3ff00]'
                              style={{
                                background: 'rgba(163,255,0,0.07)',
                                border: '1px solid rgba(163,255,0,0.15)',
                              }}
                            >
                              {pill}
                            </span>
                          ))}
                        </div> */}
                      </div>

                      {/* Form */}
                      <div className='px-6 sm:px-8 py-6 sm:py-7'>
                        <form
                          onSubmit={handleSubmit(onSubmit)}
                          className='space-y-4'
                          noValidate
                        >
                          {/* First Name */}
                          <PopupField
                            label='First Name'
                            error={errors.firstName?.message}
                          >
                            <PopupInput
                              registration={register('firstName')}
                              placeholder='e.g. Marcus'
                              autoComplete='given-name'
                              hasError={!!errors.firstName}
                            />
                          </PopupField>

                          {/* Email */}
                          <PopupField
                            label='Email Address'
                            error={errors.email?.message}
                          >
                            <PopupInput
                              registration={register('email')}
                              type='email'
                              placeholder='you@example.com'
                              autoComplete='email'
                              hasError={!!errors.email}
                            />
                          </PopupField>

                          {/* Phone — now uses PhoneInput */}
                          <PopupField
                            label='Phone / WhatsApp'
                            error={errors.phone?.message}
                          >
                            <Controller
                              name='phone'
                              control={control}
                              render={({ field }) => (
                                <PhoneInput
                                  value={field.value}
                                  onChange={field.onChange}
                                  hasError={!!errors.phone}
                                  placeholder='000 000 0000'
                                />
                              )}
                            />
                          </PopupField>

                          <div className='pt-2'>
                            <button
                              type='submit'
                              disabled={isSubmitting}
                              className='h-16 rounded-full bg-[#a3ff00] text-black w-full font-black uppercase text-sm tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-[#a3ff00]/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-2.5'
                            >
                              {isSubmitting ? (
                                <>
                                  <Loader2 className='w-4 h-4 animate-spin' />
                                  Sending...
                                </>
                              ) : (
                                <>
                                  START MY APPLICATION{' '}
                                  <ArrowRight className='w-4 h-4' />
                                </>
                              )}
                            </button>
                          </div>

                          {/* <p className='text-center text-[10px] font-bold text-zinc-300 dark:text-zinc-700 mt-2 tracking-widest uppercase'>
                            No spam — just a real conversation about your goals.
                          </p> */}
                        </form>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key='success-view'
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className='flex flex-col items-center justify-center text-center px-6 sm:px-8 py-12 sm:py-16 relative z-10 clear-both'
                    >
                      <div className='relative mb-8'>
                        <div className='w-20 h-20 rounded-full flex items-center justify-center bg-[#a3ff00]/10'>
                          <div className='w-14 h-14 rounded-full flex items-center justify-center bg-[#a3ff00]/20'>
                            <CheckCircle2 className='w-7 h-7 text-[#a3ff00]' />
                          </div>
                        </div>
                        <motion.div
                          className='absolute inset-0 rounded-full border border-[#a3ff00]/30'
                          animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                          transition={{
                            duration: 1.4,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                        />
                      </div>
                      <p className='text-[10px] font-bold uppercase tracking-[0.25em] text-[#a3ff00] mb-3'>
                        Message Received
                      </p>
                      <h3
                        className='font-black uppercase tracking-tight leading-tight mb-4 text-zinc-900 dark:text-[#F5F7F3]'
                        style={{ fontSize: 'clamp(20px, 4vw, 26px)' }}
                      >
                        You're All Set!
                      </h3>
                      <p className='text-[12px] leading-[1.8] max-w-[260px] text-zinc-500 dark:text-zinc-400'>
                        Expect a call from our team within 24 hours. We'll find
                        the right program for you.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <StickyBar
        visible={!isOpen && !isSubmitted && hasShown.current}
        onReopen={() => setIsOpen(true)}
      />
    </>
  )
}

// ── Sticky bar ────────────────────────────────────────────────────────────────
function StickyBar({
  visible,
  onReopen,
}: {
  visible: boolean
  onReopen: () => void
}) {
  const [dismissed, setDismissed] = React.useState(false)
  if (dismissed) return null
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key='sticky-bar'
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className='fixed bottom-0 left-0 right-0 z-[9997] flex items-center justify-between px-5 py-3 gap-4 bg-white dark:bg-[#050505] border-t border-[#a3ff00]/20'
          style={{ boxShadow: '0 -8px 32px rgba(0,0,0,0.08)' }}
        >
          <div className='flex items-center gap-3 min-w-0'>
            <span
              className='w-1.5 h-1.5 rounded-full flex-shrink-0 bg-[#a3ff00]'
              style={{ boxShadow: '0 0 6px #a3ff00' }}
            />
            <p className='text-[11px] font-bold uppercase tracking-[0.12em] truncate text-zinc-400'>
              Ready to talk?{' '}
              <span className='text-zinc-900 dark:text-white'>
                Leave your number
              </span>
            </p>
          </div>
          <div className='flex items-center gap-3 flex-shrink-0'>
            <button
              onClick={onReopen}
              className='flex items-center gap-1.5 font-black uppercase text-[9px] tracking-[0.18em] px-4 py-2 rounded-full bg-[#a3ff00] text-black shadow-lg shadow-[#a3ff00]/20 hover:scale-[1.02] active:scale-95 transition-all'
            >
              Get in Touch
              <ArrowRight className='w-3 h-3' />
            </button>
            <button
              onClick={() => setDismissed(true)}
              aria-label='Dismiss bar'
              className='w-6 h-6 flex items-center justify-center rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors'
            >
              <X className='w-3 h-3' />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ── Popup field wrapper ───────────────────────────────────────────────────────
function PopupField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className='space-y-1.5'>
      <label className='block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-2'>
        {label} *
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className='text-[10px] text-red-400'
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Plain text input for name/email fields ────────────────────────────────────
function PopupInput({
  registration,
  hasError,
  ...props
}: {
  registration: ReturnType<ReturnType<typeof useForm>['register']>
  hasError: boolean
  type?: string
  placeholder?: string
  autoComplete?: string
}) {
  const [focused, setFocused] = React.useState(false)
  return (
    <input
      {...registration}
      {...props}
      className='w-full h-14 rounded-xl text-sm font-medium outline-none transition-all duration-200 px-5 dark:text-white text-zinc-900 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 bg-zinc-50 dark:bg-zinc-900/50'
      style={{
        border: hasError
          ? '1px solid rgba(239,68,68,0.7)'
          : focused
            ? '1px solid rgba(163,255,0,0.5)'
            : '1px solid rgba(163,255,0,0.15)',
        borderRadius: '0.75rem',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  )
}
