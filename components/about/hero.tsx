'use client'

import { motion } from 'framer-motion'
import { ChevronDown, MoveRight } from 'lucide-react'
import ReusableHero from '../shared/ReusableHero'

const Hero = () => {
  return (
    <>
      <ReusableHero
        title={
          <h1 className='text-5xl md:text-[110px] font-bold leading-[0.85] mb-10 tracking-tighter text-white'>
            Bridging <br />
            Talent <br />
            <span className='text-[#76B900] '>
              with Global <br /> Opportunity
            </span>
          </h1>
        }
        description='Golafly is a global football development, tourism, and sports
                marketing company dedicated to connecting talent, brands, and
                fans to real opportunities in the world of football.'
        tags={['About Golafly']}
        actions={
          <div className='flex flex-wrap gap-5 items-center'>
            <motion.a
              href='https://calendly.com/golafly-ltd/30min'
              target='_blank'
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className='bg-[#b4ff39] text-black px-10 py-5 rounded-full font-black text-xs uppercase tracking-tight flex items-center gap-3 hover:bg-[#c5ff60] transition-all shadow-2xl shadow-[#b4ff39]/20'
            >
              Contact Us
              <MoveRight size={16} strokeWidth={3} />
            </motion.a>

            {/* <a
              href="#programs"
              className="px-10 py-5 rounded-full border border-black/10 dark:border-white/10 font-bold text-xs uppercase tracking-tight text-gray-700 dark:text-zinc-400 flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              Explore Programs <ChevronDown size={16} />
            </a> */}
          </div>
        }
      />
    </>
  )
}

export default Hero
