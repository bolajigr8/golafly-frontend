'use client'

import React, { useState, useMemo } from 'react'
import type { SanityBlogPost } from '@/sanity/queries'
import BlogHeader from '@/components/blog/blog-header'
import FeaturedCard from '@/components/blog/featured-card'
import BlogCard from '@/components/blog/blog-card'
import Pagination from '@/components/blog/pagination'
import BlogSidebar from '@/components/blog/blog-sidebar'

const POSTS_PER_PAGE = 6

interface BlogClientProps {
  featuredPosts: SanityBlogPost[]
  mainPosts: SanityBlogPost[]
  categories: string[]
  tags: string[]
}

export default function BlogClient({
  featuredPosts,
  mainPosts,
  categories,
  tags,
}: BlogClientProps) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [activeTag, setActiveTag] = useState<string | null>(null)

  // Filter featured posts by category, search, and tag
  const filteredFeatured = useMemo(() => {
    return featuredPosts.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory)
        return false
      if (activeTag && !p.tags?.includes(activeTag)) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        return (
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [featuredPosts, activeCategory, searchQuery, activeTag])

  // Filter main posts by category, search, and tag
  const filteredMain = useMemo(() => {
    return mainPosts.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory)
        return false
      if (activeTag && !p.tags?.includes(activeTag)) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        return (
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [mainPosts, activeCategory, searchQuery, activeTag])

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredMain.length / POSTS_PER_PAGE),
  )
  const paginatedMain = filteredMain.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  )

  console.log(filteredFeatured)

  return (
    <div className='relative min-h-screen bg-blog-bg'>
      <div className='relative max-w-[1440px] border-red-900 mx-auto pb-[60px]'>
        {/* Header */}
        <BlogHeader
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat)
            setCurrentPage(1)
          }}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q)
            setCurrentPage(1)
          }}
        />

        {/* Featured Articles */}
        {filteredFeatured.length > 0 && (
          <div className='bg-blog-card-bg rounded-md shadow-md p-6 lg:p-10 mx-4 lg:mx-auto max-w-[1200px]'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {filteredFeatured.map((post) => (
                <FeaturedCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

        {/* Main Content + Sidebar */}
        <div className='flex flex-col lg:flex-row gap-10 max-w-[1200px] mx-auto pt-10 px-4'>
          {/* Main Posts */}
          <div className='flex-1'>
            {paginatedMain.length > 0 ? (
              <div className='bg-blog-card-bg rounded-md shadow-md p-6 lg:p-10'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8'>
                  {paginatedMain.map((post, idx) => (
                    <BlogCard
                      key={post.id}
                      post={post}
                      showReadMore={idx >= 2}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className='text-center py-20'>
                <p className='text-lp-text-muted text-[16px]'>
                  No posts found matching your criteria.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <BlogSidebar
            tags={tags}
            activeTag={activeTag}
            onTagClick={(tag) => {
              setActiveTag(activeTag === tag ? null : tag)
              setCurrentPage(1)
            }}
          />
        </div>
      </div>
    </div>
  )
}
