'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Minus,
  ArrowRight,
  Volleyball,
  Globe,
  BarChart3,
  Wifi,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const categories = [
  {
    name: 'Football Tourism',
    icon: <Volleyball className='w-6 h-6' />,
    items: [
      {
        q: "What's included in a matchday package?",
        a: 'Our matchday packages include official tickets (category based on selection), pre-match hospitality (for VIP packages), stadium tour access, and dedicated concierge support. Some packages also include airport transfers, accommodation, and matchday merchandise.',
      },
      {
        q: 'Are match tickets guaranteed?',
        a: 'Yes. We work directly with clubs and official hospitality partners to guarantee authentic tickets. For high-demand matches like El Clásico or Champions League finals, we secure tickets well in advance through our official channels.',
      },
      {
        q: 'Do you offer VIP options?',
        a: 'Absolutely. Our VIP experiences include Category 1 seating, access to hospitality suites with gourmet dining, player meet-and-greet opportunities, and official merchandise kits. Premium packages also include stadium legend tours and behind-the-scenes access.',
      },
    ],
  },
  {
    name: 'Player Management',
    icon: <Globe className='w-6 h-6' />,
    items: [
      {
        q: 'How do I apply for trials?',
        a: 'Submit your profile through our online application form. Include your playing history, position, current club, and a video link if available. Our team reviews every application and forwards suitable profiles to our partner clubs.',
      },
      {
        q: 'What age groups do you work with?',
        a: 'We work with players from 14 years old through to professional adults. Different programs are designed for different age groups, from youth development camps to elite trial showcases for professional contracts.',
      },
      {
        q: 'Do you charge fees for player representation?',
        a: 'We maintain complete transparency about fees. Initial consultations are free. Representation fees are discussed before any commitment and are based on the level of service required.',
      },
    ],
  },
  {
    name: 'Sports Marketing',
    icon: <BarChart3 className='w-6 h-6' />,
    items: [
      {
        q: 'What types of brands do you work with?',
        a: 'We work with brands of all sizes, from emerging sportswear companies to established financial institutions. Our football marketing solutions are tailored to match your target audience and budget requirements.',
      },
      {
        q: 'How do you measure ROI?',
        a: 'We provide detailed analytics including brand visibility metrics, social media engagement data, audience reach statistics, and sentiment analysis.',
      },
    ],
  },

  {
    name: 'eSIM Support',
    icon: <Wifi className='w-6 h-6' />,
    items: [
      // --- Understanding eSIMs ---
      {
        q: 'What is an eSIM?',
        a: 'An eSIM (embedded SIM) is a digital SIM card built directly into your device. Unlike a physical SIM, there is nothing to insert or swap. You activate a mobile data plan by scanning a QR code or entering details manually, making it perfect for travelers who want local data without changing SIM cards.',
      },
      {
        q: 'How is an eSIM different from a physical SIM card?',
        a: 'A physical SIM is a removable card you insert into your device. An eSIM is built into the hardware and stores your plan digitally. This means you can switch between plans without handling any physical card, and you can keep your home SIM active at the same time.',
      },
      {
        q: 'Does my device support eSIM?',
        a: "Most modern smartphones, tablets, and smartwatches support eSIM. You can confirm by checking your device's cellular settings or your manufacturer's website. Your device also needs to be network unlocked to use an eSIM from a provider other than your home carrier.",
      },

      // --- Getting Started ---
      {
        q: 'How do I install my eSIM?',
        a: "You can install your eSIM using a QR code or by entering the details manually. For QR code installation, go to your device's cellular or mobile settings and scan the QR code provided. For manual installation, enter the activation code in the same section. Step-by-step guides with screenshots for both iOS and Android are available in the app.",
      },
      {
        q: 'Do I need to activate my eSIM right away after purchase?',
        a: "In most cases, no. You can activate your eSIM at any time after purchase. However, some plans require activation within a set window, typically 90 days from purchase. A small number of eSIMs activate automatically the moment they are installed. Check your specific plan's details for any time restrictions.",
      },
      {
        q: 'What network name will appear on my device after installing?',
        a: "This depends on the network provider behind your plan. You may see the local operator's name or a generic label. Either way, this is completely normal and will not affect your connectivity.",
      },
      {
        q: 'What errors might I encounter during eSIM activation?',
        a: 'The most common activation errors are: a "Couldn\'t activate service" message (usually on Android, often caused by a corrupted download or a previously installed eSIM), an unsupported device error (your phone may not be eSIM-compatible), a no internet connection error (an active connection is required during installation), and a multiple device error (an eSIM can only be installed on one device at a time). If you run into any of these, contact our support team and we will help you resolve it.',
      },

      // --- Managing Your eSIM ---
      {
        q: 'How do I change my eSIM label?',
        a: 'On iOS, go to Settings > Cellular, tap the eSIM, then tap Cellular Plan Label to rename it. On Samsung, go to Settings > Connections > SIM Card Manager, select the eSIM, and rename it. On Google Pixel, go to Settings > Network & Internet > SIMs, select the eSIM, and tap the pencil icon. We recommend a name like "Italy eSIM" for easy identification.',
      },
      {
        q: 'Can I reinstall an eSIM?',
        a: 'In most cases, no. Once an eSIM is removed from your device, it typically cannot be reinstalled. We strongly recommend temporarily disabling your eSIM instead of deleting it when you are not using it. If you have already removed it, contact our support team and we will check if a reinstallation is possible for your plan.',
      },
      {
        q: 'Can I install my eSIM on multiple devices?',
        a: 'No. Each eSIM is tied to the device it was first installed on and cannot be transferred or reinstalled on another device. If you have not installed your eSIM yet, you can share the QR code with a friend to install it on their compatible device instead.',
      },
      {
        q: 'How do I remove an eSIM from my iOS device?',
        a: 'Go to Settings, tap Cellular/Mobile Data, select the eSIM you want to remove, then tap "Remove Mobile Data Plan" (this may also appear as Remove eSIM or Delete Mobile Plan depending on your device). Only remove an eSIM if its data has expired, you no longer need it, or you are replacing it with a new one for the same destination.',
      },

      // --- Calls, SMS & Data ---
      {
        q: 'What is the Discover+ Global eSIM?',
        a: "The Discover+ Global eSIM keeps you connected worldwide with data, calls, and texts. It includes a US-based international phone number (+1 country code), so always include the recipient's country code when making calls or sending texts. Top-up packages cover data, calls, and texts as a bundle. You can track your usage anytime in the app and check your eSIM details for the full list of supported countries.",
      },
      {
        q: 'Can I receive calls and texts while using a data-only eSIM?',
        a: 'Yes. If your eSIM is data-only, you can still use your primary SIM for calls and texts. On iOS, go to Settings > Cellular, enable your primary line, and set it as the Default Voice Line. On Android, go to your SIM card settings and set your primary line as preferred for calls and SMS. Keep your eSIM selected for mobile data. Check with your home carrier about any potential roaming charges.',
      },
      {
        q: 'Can I receive calls on my primary number while using an eSIM?',
        a: "Yes, if your device supports Dual SIM. Most modern iPhones and Android devices let you keep your primary SIM active for calls while your eSIM handles data. Go to your device's SIM or cellular settings, set your primary line as the default for calls and SMS, and keep your eSIM selected for mobile data. Roaming charges from your home carrier may apply.",
      },
      {
        q: 'Can I use tethering or a personal hotspot with my eSIM?',
        a: 'Yes, as long as your device and network support it. On iOS, go to Settings > Personal Hotspot and toggle on "Allow Others to Join." On Android, go to Settings > Network & Internet > Hotspot & Tethering and enable Wi-Fi hotspot. If your eSIM requires a manual APN, enter it in the hotspot APN field as well. You can find the APN details in your eSIM installation instructions.',
      },

      // --- Network & Connectivity ---
      {
        q: 'Will my eSIM automatically connect to the best network available?',
        a: 'Yes. By default, your eSIM connects to the operator with the strongest signal in your area. For a more stable connection, you can disable automatic network selection in your device settings and manually choose a supported network from the list.',
      },
      {
        q: 'Can I use 5G with my eSIM?',
        a: 'Some eSIMs support 5G. You can check this under the "Network" section in your eSIM details. 5G availability also depends on your device and location. iPhone 12 or later is required for 5G on iOS, and you must be in an area with active 5G coverage.',
      },
      {
        q: 'Why is 5G not showing in my iPhone status bar?',
        a: 'First, confirm you are in an area with 5G coverage. Then go to Settings > Cellular, tap your eSIM, and open Cellular Data Options to check that Voice & Data is set to "5G On." If 5G is not listed, your eSIM does not support it. If it is enabled but still not showing, toggle Airplane Mode on then off to refresh your connection.',
      },
      {
        q: 'Do I need a VPN to access the internet in China?',
        a: 'No. Our China, Regional Asia, and Global eSIMs route your data through international gateways outside mainland China, giving you unrestricted access to Google, WhatsApp, and social media without a VPN. This applies as long as you are using your eSIM data. Hotel Wi-Fi is still subject to local restrictions.',
      },

      // --- Plans & Billing ---
      {
        q: 'What are renewals and how do they work?',
        a: 'Renewals automatically top up your eSIM when you have 10% of your data remaining. The renewal matches your current package in terms of data and validity period. To enable it, go to your eSIM details in the app and toggle Renewals on. A saved payment card is required. If your validity period ends before you use enough data, renewals will not trigger and will turn off automatically.',
      },
      {
        q: 'What happens to unused data after my plan expires?',
        a: "Any unused data is lost once your plan's validity period ends. If your eSIM supports top-ups, you can purchase a new package through the app to continue using the same eSIM and stay connected.",
      },
      {
        q: 'Can I get a refund if I bought the wrong eSIM?',
        a: 'Refunds are available for eligible eSIMs that have not been installed or used. Contact our support team before attempting to install the eSIM and we will guide you through the process. If your plans have changed but the eSIM is unused, you can also share the QR code with a friend as an alternative.',
      },

      // --- Device Settings ---
      {
        q: 'How do I set a data limit on my Android device?',
        a: 'On Samsung, go to Settings > Connections > Data Usage > Billing Cycle and Data Warning. On Google Pixel, go to Settings > Network & Internet > SIMs > Data Warning & Limit. Set the billing cycle to match your arrival date, add a warning slightly below your plan total (for example, 8 GB on a 10 GB plan), and enable a hard limit to automatically cut off data when you reach it.',
      },

      // --- Troubleshooting ---
      {
        q: "Where can I find my eSIM's ICCID number?",
        a: 'Your ICCID is a unique 20-digit identifier for your eSIM starting with "89." You may need it when contacting support. You can find it in the app under your eSIM details — tap the copy icon next to the ICCID and paste it when speaking with the support team.',
      },
      {
        q: 'How do I troubleshoot eSIM issues on an iPad?',
        a: 'Check that your internet connection is stable, as airport Wi-Fi can be unreliable. In your Wi-Fi settings, make sure "Limit IP Address Tracking" is turned off for your connected network. Then toggle Cellular/Mobile Data off and back on up to 3 times, waiting a few minutes each time. If the issue continues after 30 minutes, contact our support team with your ICCID number ready.',
      },
    ],
  },
]

export default function FAQPage() {
  const [activeItem, setActiveItem] = useState<string | null>(null)
  const router = useRouter()

  return (
    <div className='min-h-screen bg-white dark:bg-black transition-colors duration-500'>
      {/* FAQ Hero Section */}
      <div className='min-h-[50vh] mt-20  bg-[#F9FBF7] dark:bg-black text-black dark:text-white font-sans selection:bg-[#a3ff00] selection:text-black transition-colors duration-300'>
        <main className='relative pt-10 min-h-[60vh] flex flex-col justify-center'>
          <div className='relative z-20 container mx-auto px-6'>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className='max-w-2xl'
            >
              <div className='flex flex-wrap gap-3 mb-6'>
                {['FAQ'].map((tag) => (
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
                Frequently <br />
                Asked <br />
                <span className='text-[#76B900] dark:text-[#a3ff00]'>
                  Questions
                </span>{' '}
                <br />
              </h1>

              <p className='text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-md mb-10 leading-relaxed font-medium'>
                Everything you need to know about Golafly services and programs.
              </p>
            </motion.div>
          </div>
        </main>
      </div>

      {/* FAQ Accordion Section */}
      <section className='pb-24 px-6'>
        <div className='max-w-3xl mx-auto'>
          {categories.map((cat) => (
            <div key={cat.name} className='mb-16'>
              {/* Category Header */}
              <div className='flex items-center gap-4 mb-8 border-b border-zinc-100 dark:border-white/5 pb-4'>
                <div className='text-[#b4ff39]'>{cat.icon}</div>
                <h2 className='text-xl font-bold uppercase tracking-widest text-zinc-900 dark:text-white'>
                  {cat.name}
                </h2>
              </div>

              {/* Items */}
              <div className='space-y-4'>
                {cat.items.map((item) => {
                  const isOpen = activeItem === item.q
                  return (
                    <div
                      key={item.q}
                      className={`group border rounded-[24px] transition-all duration-300 ${
                        isOpen
                          ? 'bg-zinc-50 dark:bg-[#0c0c0c] border-[#b4ff39]/30'
                          : 'bg-white dark:bg-transparent border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20'
                      }`}
                    >
                      <button
                        onClick={() => setActiveItem(isOpen ? null : item.q)}
                        className='w-full text-left p-6 md:p-8 flex justify-between items-center gap-4'
                      >
                        <span className='font-bold text-sm md:text-base text-zinc-900 dark:text-zinc-100 leading-tight'>
                          {item.q}
                        </span>
                        <div
                          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#b4ff39] text-black' : 'bg-zinc-100 dark:bg-white/5 text-zinc-500'}`}
                        >
                          {isOpen ? (
                            <Minus size={16} strokeWidth={3} />
                          ) : (
                            <Plus size={16} strokeWidth={3} />
                          )}
                        </div>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className='overflow-hidden'
                          >
                            <div className='px-6 md:px-8 pb-8 text-zinc-500 dark:text-zinc-400 text-sm md:text-base leading-relaxed border-t border-zinc-100 dark:border-white/5 pt-6'>
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className='relative bg-zinc-50 dark:bg-black py-20 lg:py-32 px-6 overflow-hidden transition-colors duration-500'>
        {/* Background Radial Glow */}
        <div
          className='absolute inset-0 pointer-events-none opacity-40 dark:opacity-30'
          style={{
            background:
              'radial-gradient(circle at center, #b4ff3930 0%, transparent 70%)',
          }}
        />

        <div className='relative max-w-5xl mx-auto text-center'>
          {/* Main Heading */}
          <h2 className='text-5xl md:text-6xl lg:text-[7rem] font-bold tracking-tight leading-[0.95] lg:leading-[0.9] text-zinc-950 dark:text-white mb-8 lg:mb-12'>
            Still Have <br />
            Questions <br className='hidden md:block' />
            <span className='text-[#76B900] dark:text-[#b4ff39]'>
              About Your
            </span>{' '}
            <br />
            Journey?
          </h2>

          {/* Supporting Text */}
          <p className='text-zinc-500 dark:text-zinc-400 text-sm font-medium mb-10 lg:mb-12 max-w-md mx-auto'>
            Our team is ready to help you find the right pathway in football.
          </p>

          {/* Action Button */}
          <div className='flex flex-col items-center gap-8'>
            <motion.a
              href='https://calendly.com/golafly-ltd/30min'
              target='_blank'
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='w-full md:w-fit flex items-center justify-center gap-2 bg-[#b4ff39] text-black px-10 py-5 rounded-full font-black text-sm uppercase tracking-tight shadow-xl shadow-[#b4ff39]/20 transition-all'
            >
              Contact Us <ArrowRight size={18} strokeWidth={3} />
            </motion.a>
          </div>
        </div>
      </section>
    </div>
  )
}
