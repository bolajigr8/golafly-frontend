'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User,
  Bell,
  Lock,
  Video,
  Mail,
  Link2,
  Globe,
  HelpCircle,
  Info,
  Edit,
  ChevronRight,
  LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { PLAYER_USER } from '@/store/playerDashboard'

type SettingsSection =
  | 'Account Settings'
  | 'Profile & Visibility'
  | 'Notification Settings'
  | 'Privacy & Security'
  | 'Video Preferences'
  | 'Email Preferences'
  | 'Linked Accounts'
  | 'Language'
  | 'Help & Support'
  | 'About Golafly'

const SECTIONS: { label: SettingsSection; icon: React.ElementType }[] = [
  { label: 'Account Settings', icon: User },
  { label: 'Profile & Visibility', icon: Globe },
  { label: 'Notification Settings', icon: Bell },
  { label: 'Privacy & Security', icon: Lock },
  { label: 'Video Preferences', icon: Video },
  { label: 'Email Preferences', icon: Mail },
  { label: 'Linked Accounts', icon: Link2 },
  { label: 'Language', icon: Globe },
  { label: 'Help & Support', icon: HelpCircle },
  { label: 'About Golafly', icon: Info },
]

function Toggle({
  checked,
  onToggle,
}: {
  checked: boolean
  onToggle: () => void
}) {
  return (
    <button
      role='switch'
      aria-checked={checked}
      onClick={onToggle}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200',
        checked ? 'bg-[#b4ff39]' : 'bg-[var(--dash-border)]',
      )}
    >
      <span
        className={cn(
          'inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200',
          checked ? 'translate-x-5.5' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}

export function SettingsClient() {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>('Account Settings')
  const [notifications, setNotifications] = useState({
    messages: true,
    campUpdates: true,
    scoutInterest: true,
    opportunities: true,
    systemUpdates: false,
  })
  const toggle = (key: keyof typeof notifications) =>
    setNotifications((p) => ({ ...p, [key]: !p[key] }))

  return (
    <div className='p-4 sm:p-6 space-y-5'>
      {/* Header */}
      <div>
        <h1 className='text-[var(--dash-text)] font-bold text-2xl sm:text-3xl'>
          Settings
        </h1>
        <p className='text-[var(--dash-text-muted)] text-sm mt-1'>
          Manage your account, preferences and privacy
        </p>
      </div>

      <div className='grid grid-cols-1 gap-5 lg:grid-cols-[280px_1fr]'>
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] overflow-hidden'
        >
          {SECTIONS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActiveSection(label)}
              className={cn(
                'flex w-full items-center gap-3 border-b border-[var(--dash-border)] px-4 py-3.5 text-left transition-colors last:border-b-0',
                activeSection === label
                  ? 'bg-[#b4ff39]/10 text-[#b4ff39] border-l-2 border-l-[#b4ff39]'
                  : 'border-l-2 border-l-transparent text-[var(--dash-text-muted)] hover:bg-[var(--dash-border)]/20 hover:text-[var(--dash-text)]',
              )}
            >
              <Icon className='h-4 w-4 shrink-0' />
              <span className='text-[13px] font-semibold flex-1'>{label}</span>
              <ChevronRight className='h-3.5 w-3.5 shrink-0 opacity-50' />
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className='space-y-4'
        >
          {activeSection === 'Account Settings' && (
            <>
              {/* Account Info */}
              <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5'>
                <div className='flex items-center justify-between mb-5'>
                  <div className='flex items-center gap-2'>
                    <User className='h-4 w-4 text-[#b4ff39]' />
                    <h3 className='text-[var(--dash-text)] font-bold text-sm'>
                      Account Information
                    </h3>
                  </div>
                  <button className='flex items-center gap-1.5 text-[#b4ff39] text-[12px] font-bold'>
                    <Edit className='h-3.5 w-3.5' /> Edit Profile
                  </button>
                </div>
                <div className='flex items-start gap-4'>
                  <div className='relative shrink-0'>
                    <div className='h-16 w-16 rounded-xl bg-[#b4ff39] flex items-center justify-center'>
                      <span className='text-[#001c10] font-bold text-xl'>
                        {PLAYER_USER.initials}
                      </span>
                    </div>
                    <span className='absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-[#b4ff39] border-2 border-[var(--dash-surface)] flex items-center justify-center'>
                      <span className='text-[#001c10] text-[8px] font-bold'>
                        ●
                      </span>
                    </span>
                  </div>
                  <div>
                    <h4 className='text-[var(--dash-text)] font-bold text-base'>
                      {PLAYER_USER.name}
                    </h4>
                    <p className='text-[var(--dash-text-muted)] text-[12px] mt-0.5'>
                      {PLAYER_USER.email}
                    </p>
                    <p className='text-[var(--dash-text-muted)] text-[12px]'>
                      {PLAYER_USER.phone}
                    </p>
                  </div>
                </div>
                <div className='mt-5 grid grid-cols-2 gap-4'>
                  {[
                    {
                      icon: '📅',
                      label: 'Date of Birth',
                      value: PLAYER_USER.dob,
                    },
                    { icon: '🇳🇬', label: 'Nationality', value: 'Nigeria' },
                    { icon: '👟', label: 'Preferred Foot', value: 'Right' },
                    { icon: '🏃', label: 'Playing Position', value: 'RW | LW' },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className='flex items-center gap-2'>
                      <span>{icon}</span>
                      <div>
                        <p className='text-[var(--dash-text-muted)] text-[10px]'>
                          {label}
                        </p>
                        <p className='text-[var(--dash-text)] text-[12px] font-semibold'>
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Password */}
              <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5 flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <Lock className='h-4 w-4 text-[#b4ff39]' />
                  <div>
                    <p className='text-[var(--dash-text)] text-[13px] font-bold'>
                      Password
                    </p>
                    <p className='text-[var(--dash-text-muted)] text-[12px]'>
                      Change your password to keep your account secure.
                    </p>
                  </div>
                </div>
                <button className='text-[#b4ff39] text-[12px] font-bold shrink-0'>
                  Change Password
                </button>
              </div>

              {/* Notification Preferences */}
              <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] overflow-hidden'>
                <div className='flex items-center gap-2 px-5 py-4 border-b border-[var(--dash-border)]'>
                  <Bell className='h-4 w-4 text-[#b4ff39]' />
                  <h3 className='text-[var(--dash-text)] font-bold text-sm'>
                    Notification Preferences
                  </h3>
                </div>
                <p className='px-5 py-3 text-[var(--dash-text-muted)] text-[12px] border-b border-[var(--dash-border)]'>
                  Choose what notifications you want to receive.
                </p>
                <div className='divide-y divide-[var(--dash-border)]'>
                  {[
                    {
                      key: 'messages' as const,
                      icon: '💬',
                      label: 'Messages',
                      sub: 'Receive notifications for new messages',
                    },
                    {
                      key: 'campUpdates' as const,
                      icon: '📅',
                      label: 'Camp Updates',
                      sub: 'Get notified about camp announcements and updates',
                    },
                    {
                      key: 'scoutInterest' as const,
                      icon: '👁️',
                      label: 'Scout Interest',
                      sub: 'Get notified when scouts view your profile or videos',
                    },
                    {
                      key: 'opportunities' as const,
                      icon: '📣',
                      label: 'Opportunities',
                      sub: 'Receive notifications for trials and opportunities',
                    },
                    {
                      key: 'systemUpdates' as const,
                      icon: '⚙️',
                      label: 'System Updates',
                      sub: 'Important updates and platform announcements',
                    },
                  ].map(({ key, icon, label, sub }) => (
                    <div
                      key={key}
                      className='flex items-center justify-between gap-3 px-5 py-4'
                    >
                      <div className='flex items-center gap-3'>
                        <span>{icon}</span>
                        <div>
                          <p className='text-[var(--dash-text)] text-[13px] font-semibold'>
                            {label}
                          </p>
                          <p className='text-[var(--dash-text-muted)] text-[11px]'>
                            {sub}
                          </p>
                        </div>
                      </div>
                      <Toggle
                        checked={notifications[key]}
                        onToggle={() => toggle(key)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Privacy */}
              <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-5 flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <Lock className='h-4 w-4 text-[#b4ff39]' />
                  <div>
                    <p className='text-[var(--dash-text)] text-[13px] font-bold'>
                      Privacy & Visibility
                    </p>
                    <p className='text-[var(--dash-text-muted)] text-[12px]'>
                      Control who can see your profile and content. Currently
                      visible to 126 scouts and 43 clubs.
                    </p>
                  </div>
                </div>
                <button className='text-[#b4ff39] text-[12px] font-bold shrink-0 flex items-center gap-1'>
                  View Settings <ChevronRight className='h-3.5 w-3.5' />
                </button>
              </div>

              {/* Log out */}
              <div className='rounded-2xl border border-red-500/20 bg-red-500/5 p-5 flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <LogOut className='h-4 w-4 text-red-400' />
                  <div>
                    <p className='text-red-400 text-[13px] font-bold'>
                      Log out of all devices
                    </p>
                    <p className='text-[var(--dash-text-muted)] text-[12px]'>
                      You will need to sign in again on every device.
                    </p>
                  </div>
                </div>
                <button className='text-red-400 text-[12px] font-bold'>
                  Log Out
                </button>
              </div>
            </>
          )}

          {activeSection !== 'Account Settings' && (
            <div className='rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] p-10 text-center'>
              <p className='text-[var(--dash-text)] font-bold text-base'>
                {activeSection}
              </p>
              <p className='text-[var(--dash-text-muted)] text-[12px] mt-2'>
                This section is coming soon.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
