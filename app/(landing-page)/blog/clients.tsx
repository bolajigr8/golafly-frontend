'use client'

import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MoveRight, Clock, Calendar, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function BlogPageClient({ mainPosts, categories }: any) {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredPosts = useMemo(
    () =>
      mainPosts.filter(
        (post: any) =>
          activeFilter === 'All' ||
          post.category?.toLowerCase() === activeFilter?.toLowerCase(),
      ),
    [mainPosts, activeFilter],
  )

  return (
    <div className='min-h-screen bg-white dark:bg-black transition-colors duration-500'>
      {/* Hero Section */}
      <div className='min-h-[50vh] bg-[#F9FBF7] mt-20 dark:bg-black text-black dark:text-white font-sans selection:bg-[#a3ff00] selection:text-black transition-colors duration-300'>
        <main className='relative pt-10 min-h-[60vh] flex flex-col justify-center'>
          <div className='relative z-20 container mx-auto px-6'>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className='max-w-2xl'
            >
              <div className='flex flex-wrap gap-3 mb-6'>
                {['Blog'].map((tag) => (
                  <span
                    key={tag}
                    className='text-[10px] uppercase tracking-widest text-[#76B900] dark:text-[#a3ff00] font-bold flex items-center gap-2'
                  >
                    <span className='w-1 h-1 bg-[#76B900] dark:bg-[#a3ff00] rounded-full' />{' '}
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className='text-6xl md:text-8xl font-bold leading-[0.9] mb-8 tracking-tighter text-[#1A1C19] dark:text-white'>
                Golafly <br />
                <span className='text-[#76B900] dark:text-[#a3ff00]'>
                  Insights
                </span>{' '}
                <br />
              </h1>

              <p className='text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-md mb-10 leading-relaxed font-medium'>
                Latest news, football insights, and expert perspectives on
                sports marketing, player development, and football tourism.
              </p>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Filter Section */}
      <section className='px-6 pb-12'>
        <div className='max-w-7xl mx-auto flex flex-wrap justify-center gap-3'>
          {['All', ...categories]?.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border ${
                activeFilter === cat
                  ? 'bg-[#b4ff39] text-black border-[#b4ff39]'
                  : 'bg-transparent text-zinc-500 border-zinc-200 dark:border-white/10 hover:border-[#b4ff39]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Grid */}
      <section className='px-6 pb-24'>
        <div className='max-w-7xl mx-auto'>
          <motion.div
            layout
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
          >
            <AnimatePresence mode='popLayout'>
              {filteredPosts?.map((post: any) => (
                <motion.article
                  layout
                  key={post.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className='group flex flex-col bg-zinc-50 dark:bg-[#0c0c0c] border border-zinc-200 dark:border-white/5 rounded-[32px] overflow-hidden hover:border-[#b4ff39]/30 transition-all duration-500'
                >
                  <div className='relative h-64 overflow-hidden'>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className='object-cover transition-transform duration-700 group-hover:scale-110'
                    />
                    <div className='absolute top-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur-md px-4 py-1.5 rounded-full'>
                      <span className='text-[9px] font-black uppercase tracking-tighter text-black dark:text-[#b4ff39]'>
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className='p-8 flex flex-col flex-1'>
                    <div className='flex items-center gap-4 text-zinc-400 text-[10px] uppercase tracking-widest mb-4'>
                      <span className='flex items-center gap-1.5'>
                        <Calendar size={12} className='text-[#b4ff39]' />{' '}
                        {post.date}
                      </span>
                      <span className='flex items-center gap-1.5'>
                        <Clock size={12} className='text-[#b4ff39]' />{' '}
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className='text-2xl font-bold text-zinc-950 dark:text-white leading-tight mb-4 group-hover:text-[#b4ff39] transition-colors'>
                      {post.title}
                    </h3>

                    <p className='text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-8 line-clamp-3'>
                      {post.description}
                    </p>

                    <Link
                      href={`/blog/${post?.slug}`}
                      className='mt-auto pt-6 border-t border-zinc-200 dark:border-white/5 flex items-center justify-between group/link'
                    >
                      <span className='text-[10px] font-black uppercase tracking-widest text-zinc-950 dark:text-white'>
                        Read Story
                      </span>
                      <div className='w-10 h-10 rounded-full bg-zinc-200 dark:bg-white/5 flex items-center justify-center group-hover/link:bg-[#b4ff39] group-hover/link:text-black transition-all'>
                        <MoveRight size={16} />
                      </div>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className='px-6 pb-24'>
        <div className='max-w-4xl mx-auto bg-zinc-950 dark:bg-[#0c0c0c] p-10 md:p-20 rounded-[48px] relative overflow-hidden text-center'>
          <div className='absolute top-0 right-0 p-8 opacity-10'>
            <Mail size={120} className='text-[#b4ff39]' />
          </div>

          <div className='relative z-10'>
            <h2 className='text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6'>
              Subscribe to the Pitch
            </h2>
            <p className='text-zinc-400 text-sm md:text-lg mb-10 max-w-md mx-auto leading-relaxed'>
              Get the latest industry insights and Golafly updates delivered
              straight to your inbox.
            </p>

            <form
              className='flex flex-col md:flex-row gap-4 max-w-lg mx-auto'
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type='email'
                placeholder='Enter your email'
                className='flex-1 px-8 py-5 rounded-full bg-white/5 border border-white/10 text-white outline-none focus:border-[#b4ff39] transition-colors text-sm'
              />
              <button className='bg-[#b4ff39] text-black px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#c5ff60] transition-all'>
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
