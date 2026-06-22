import Footer from '@/components/shared/FooterV2'
import Navbar from '@/components/shared/NavbarV2'
import { GoogleTranslateProvider } from '@/components/shared/google-translate'
import ExitIntentPopup from '@/components/shared/ExitIntentPopup'
import React from 'react'

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='flex min-h-dvh flex-col'>
      <GoogleTranslateProvider />
      <Navbar />
      <div className='flex-1'>{children}</div>
      <Footer />
      <ExitIntentPopup />
    </div>
  )
}

export default HomeLayout
