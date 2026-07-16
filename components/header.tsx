'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'

/**
 * DESIGN NOTE — completes the elemental set (Hero-Elemental /
 * TeamGrid-Elemental / Footer-Elemental). The scroll thread now carries
 * all 8 elemental colors in one gradient band — the ring from the Hero,
 * unrolled into a progress bar. As the reader scrolls, more of the full
 * spectrum reveals itself. Fonts match the rest of the set
 * (Yeseva One / Poppins / Rajdhani).
 */

export default function HeaderElemental() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navItems = ['Team']

  const { scrollYProgress } = useScroll()
  const threadProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 20, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-500 ${
        scrolled ? 'bg-[#10091F]/90 backdrop-blur-md' : 'bg-transparent'
      }`}
      style={{ borderBottom: '1px solid rgba(232,196,104,0.15)' }}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=Poppins:ital,wght@0,300;0,400;0,500;1,300&family=Rajdhani:wght@500;600;700&display=swap');
        .font-display { font-family: 'Yeseva One', serif; }
        .font-body { font-family: 'Poppins', sans-serif; }
        .font-label { font-family: 'Rajdhani', sans-serif; letter-spacing: 0.18em; }
      `}</style>

      {/* Scroll thread — the ring unrolled: all eight affinities in one band */}
      <motion.div
        style={{ scaleX: threadProgress }}
        className="absolute left-0 top-0 h-[2px] w-full origin-left"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(90deg, #FF6B4A, #3FA9E0, #7DDDBB, #C9A96E, #8CC63F, #9FD8E8, #E8C468, #9C8FD9)',
          }}
        />
      </motion.div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex-shrink-0"
        >
          <div className="flex items-baseline gap-[2px]">
            <span className="font-display text-[1.6rem] tracking-tight text-[#F5EFE0]">
              Octa
            </span>
            <span className="font-display bg-gradient-to-r from-[#E8C468] to-[#FF8A3D] bg-clip-text text-[1.6rem] tracking-tight text-transparent">
              Crew
            </span>
          </div>
          <p className="font-label mt-1 text-[0.6rem] uppercase text-[#A79BC7]">
            Eight Souls <span className="mx-1 text-[#E8C468]/50">&middot;</span> One Story
          </p>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
              className="font-label group relative text-[0.8rem] uppercase text-[#F5EFE0]/75 transition-colors hover:text-[#F5EFE0]"
            >
              {item}
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-gradient-to-r from-[#E8C468] to-[#FF8A3D] transition-all duration-300 ease-out group-hover:w-full" />
            </motion.a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-[#F5EFE0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C468] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="bg-[#10091F] md:hidden"
          style={{ borderTop: '1px solid rgba(232,196,104,0.15)' }}
        >
          <nav className="flex flex-col gap-5 px-6 py-6">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-label text-sm uppercase text-[#F5EFE0]/85"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </nav>
        </motion.div>
      )}
    </header>
  )
}