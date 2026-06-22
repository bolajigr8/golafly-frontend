'use client'

import React, { useState } from 'react'
import {
  Facebook,
  Twitter,
  Linkedin,
  Link as LinkIcon,
  X,
  Check,
  Share2,
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

interface ShareDialogProps {
  isOpen: boolean
  onClose: () => void
  url: string
  title: string
  description?: string
}

export function ShareDialog({
  isOpen,
  onClose,
  url,
  title,
  description,
}: ShareDialogProps) {
  const [copied, setCopied] = useState(false)

  const shareLinks = [
    {
      name: 'Facebook',
      icon: <Facebook className='size-5' />,
      color: 'bg-[#1877F2]',
      action: () => {
        window.open(
          `https://www.facebook.com/profile.php?id=61589922166546=${encodeURIComponent(url)}`,
          '_blank',
          'width=600,height=400',
        )
      },
    },
    {
      name: 'Twitter',
      icon: <Twitter className='size-5' />,
      color: 'bg-[#1DA1F2]',
      action: () => {
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
          '_blank',
          'width=600,height=400',
        )
      },
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className='size-5' />,
      color: 'bg-[#0A66C2]',
      action: () => {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
          '_blank',
          'width=600,height=400',
        )
      },
    },
  ]

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      toast.success('Link copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast.error('Failed to copy link')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='bg-[#0f1115] border-white/10 text-white sm:max-w-md p-6'>
        <DialogHeader>
          <div className='flex items-center justify-between'>
            <DialogTitle className='text-xl font-bold flex items-center gap-2'>
              <Share2 className='size-5 text-brand-gold-main' />
              Share Offer
            </DialogTitle>
          </div>
          <DialogDescription className='text-white/60 pt-2'>
            Share this exclusive offer with your friends and network.
          </DialogDescription>
        </DialogHeader>

        <div className='grid grid-cols-3 gap-4 py-6'>
          {shareLinks.map((link) => (
            <button
              key={link.name}
              onClick={link.action}
              className='flex flex-col items-center gap-2 group transition-all'
            >
              <div
                className={`size-12 rounded-full ${link.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
              >
                {link.icon}
              </div>
              <span className='text-xs font-medium text-white/80 group-hover:text-white'>
                {link.name}
              </span>
            </button>
          ))}
        </div>

        <div className='space-y-3'>
          <p className='text-xs font-semibold text-brand-gold-main uppercase tracking-wider'>
            Direct Link
          </p>
          <div className='flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10'>
            <input
              readOnly
              value={url}
              className='bg-transparent border-none text-sm text-white/80 flex-1 focus:ring-0 outline-none truncate'
            />
            <Button
              size='sm'
              onClick={handleCopyLink}
              className={
                copied
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-brand-gold-main text-brand-green-main hover:bg-brand-gold-main/90'
              }
            >
              {copied ? (
                <Check className='size-4' />
              ) : (
                <LinkIcon className='size-4' />
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
