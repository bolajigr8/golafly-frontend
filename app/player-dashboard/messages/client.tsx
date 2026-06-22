'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MoreVertical, Send, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MESSAGES } from '@/store/playerDashboard'

export function MessagesClient() {
  const [selectedId, setSelectedId] = useState(1)
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list')
  const [input, setInput] = useState('')
  const selected = MESSAGES.find((m) => m.id === selectedId)!

  function selectMsg(id: number) {
    setSelectedId(id)
    setMobileView('chat')
  }

  return (
    <div className='flex h-[calc(100vh-56px)] flex-col'>
      {/* Header */}
      <div className='border-b border-[var(--dash-border)] px-4 sm:px-6 py-4 shrink-0'>
        <h1 className='text-[var(--dash-text)] font-bold text-xl sm:text-2xl'>
          Messages
        </h1>
        <p className='text-[var(--dash-text-muted)] text-sm mt-0.5'>
          Chat with scouts, coaches and support
        </p>
      </div>

      <div className='flex flex-1 overflow-hidden'>
        {/* Sidebar */}
        <div
          className={cn(
            'flex flex-col border-r border-[var(--dash-border)] bg-[var(--dash-bg)] w-full md:w-72 shrink-0',
            mobileView === 'chat' ? 'hidden md:flex' : 'flex',
          )}
        >
          {/* Search */}
          <div className='p-3 border-b border-[var(--dash-border)]'>
            <div className='flex items-center gap-2 rounded-lg border border-[var(--dash-border)] bg-[var(--dash-surface)] px-3 py-2'>
              <Search className='h-3.5 w-3.5 text-[var(--dash-text-muted)]' />
              <input
                className='flex-1 bg-transparent text-[var(--dash-text)] text-[12px] placeholder:text-[var(--dash-text-muted)] outline-none'
                placeholder='Search conversations...'
              />
            </div>
          </div>

          {/* List */}
          <div className='flex-1 overflow-y-auto'>
            {MESSAGES.map((msg) => (
              <button
                key={msg.id}
                onClick={() => selectMsg(msg.id)}
                className={cn(
                  'flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors border-b border-[var(--dash-border)]',
                  selectedId === msg.id
                    ? 'bg-[var(--dash-surface)] border-l-2 border-l-[#b4ff39]'
                    : 'border-l-2 border-l-transparent hover:bg-[var(--dash-surface)]/50',
                )}
              >
                <div className='relative shrink-0'>
                  <div className='h-10 w-10 rounded-full bg-[#b4ff39]/10 border border-[#b4ff39]/20 flex items-center justify-center'>
                    <span className='text-[#b4ff39] font-bold text-[11px]'>
                      {msg.initials}
                    </span>
                  </div>
                  {msg.online && (
                    <span className='absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#b4ff39] border-2 border-[var(--dash-bg)]' />
                  )}
                </div>
                <div className='flex-1 min-w-0'>
                  <div className='flex items-center justify-between gap-2'>
                    <p className='text-[var(--dash-text)] text-[13px] font-semibold truncate'>
                      {msg.name}
                    </p>
                    <span className='text-[var(--dash-text-muted)] text-[10px] shrink-0'>
                      {msg.time}
                    </span>
                  </div>
                  <p className='text-[var(--dash-text-muted)] text-[11px] truncate'>
                    {msg.role}
                  </p>
                  <p className='text-[var(--dash-text-muted)] text-[11px] truncate mt-0.5'>
                    {msg.preview}
                  </p>
                  {msg.unread > 0 && (
                    <span className='mt-1 inline-block rounded-full bg-[#b4ff39] px-1.5 py-0.5 text-[#001c10] text-[9px] font-bold'>
                      {msg.unread}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <AnimatePresence>
          <motion.div
            key={selected.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={cn(
              'flex flex-1 flex-col bg-[var(--dash-bg)]',
              mobileView === 'list' ? 'hidden md:flex' : 'flex',
            )}
          >
            {/* Chat header */}
            <div className='flex items-center gap-3 border-b border-[var(--dash-border)] px-4 py-3 shrink-0'>
              <button
                onClick={() => setMobileView('list')}
                className='md:hidden p-1.5 rounded-lg text-[var(--dash-text-muted)] hover:text-[var(--dash-text)]'
              >
                <ChevronLeft className='h-4 w-4' />
              </button>
              <div className='relative'>
                <div className='h-9 w-9 rounded-full bg-[#b4ff39]/10 border border-[#b4ff39]/20 flex items-center justify-center'>
                  <span className='text-[#b4ff39] font-bold text-[11px]'>
                    {selected.initials}
                  </span>
                </div>
                {selected.online && (
                  <span className='absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#b4ff39] border-2 border-[var(--dash-bg)]' />
                )}
              </div>
              <div className='flex-1'>
                <p className='text-[var(--dash-text)] text-[13px] font-bold'>
                  {selected.name}
                </p>
                <p className='text-[var(--dash-text-muted)] text-[11px]'>
                  {selected.online ? (
                    <span className='text-[#b4ff39]'>Online</span>
                  ) : (
                    'Offline'
                  )}{' '}
                  · {selected.role}
                </p>
              </div>
              <button className='p-1.5 text-[var(--dash-text-muted)] hover:text-[var(--dash-text)]'>
                <MoreVertical className='h-4 w-4' />
              </button>
            </div>

            {/* Messages */}
            <div className='flex-1 overflow-y-auto px-4 py-5 space-y-4'>
              {selected.conversation.map((msg, i) => (
                <div key={i}>
                  {msg.day && (
                    <p className='text-center text-[var(--dash-text-muted)] text-[11px] my-3'>
                      {msg.day}
                    </p>
                  )}
                  <div
                    className={cn(
                      'flex',
                      msg.from === 'me' ? 'justify-end' : 'justify-start',
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-[75%] rounded-2xl px-4 py-2.5',
                        msg.from === 'me'
                          ? 'bg-[#b4ff39] text-[#001c10]'
                          : 'bg-[var(--dash-surface)] text-[var(--dash-text)]',
                      )}
                    >
                      <p className='text-[13px] leading-relaxed'>{msg.text}</p>
                      <p
                        className={cn(
                          'text-[10px] mt-1 text-right',
                          msg.from === 'me'
                            ? 'text-[#001c10]/50'
                            : 'text-[var(--dash-text-muted)]',
                        )}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className='border-t border-[var(--dash-border)] px-4 py-3 shrink-0'>
              <div className='flex items-center gap-3 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] px-4 py-3'>
                <input
                  className='flex-1 bg-transparent text-[var(--dash-text)] text-[13px] placeholder:text-[var(--dash-text-muted)] outline-none'
                  placeholder='Type a message...'
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button
                  className='flex h-8 w-8 items-center justify-center rounded-lg bg-[#b4ff39] text-[#001c10] transition-opacity hover:opacity-90 disabled:opacity-40'
                  disabled={!input.trim()}
                >
                  <Send className='h-3.5 w-3.5' />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
