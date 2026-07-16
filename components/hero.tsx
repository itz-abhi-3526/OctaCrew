'use client'

import { motion, useReducedMotion, Variants } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
/**
 * DESIGN NOTE — "Eight Souls, One Story" (Elemental RPG splash direction)
 * A genre homage to painterly gacha/RPG hero splashes — ornate gold panel
 * framing, angled HUD buttons, a curtain-wipe title reveal — built with
 * ORIGINAL iconography: 8 invented elemental affinities (not Genshin's
 * actual element set/logo/UI). Fonts: Yeseva One (dramatic display),
 * Poppins (clean UI body), Rajdhani (HUD/label face), loaded via
 * styled-jsx — move to next/font in production.
 *
 * Palette:
 *   #10091F  void violet   — background
 *   #E8C468  gilt gold     — UI chrome / primary accent
 *   #FF8A3D  ember amber   — CTA glow / secondary accent
 *   #F5EFE0  parchment     — headline text
 *   #A79BC7  lavender-grey — body / supporting text
 *   + 8 jewel accents, one per soul's element (ring only, kept small)
 *
 * Signature element: the Octagon Ring — eight elemental gems in orbit
 * around a single glowing eight-point emblem: eight affinities, one core.
 */

const ELEMENTS = [
  { name: 'Flame', color: '#FF6B4A' },
  { name: 'Tide', color: '#3FA9E0' },
  { name: 'Gale', color: '#7DDDBB' },
  { name: 'Stone', color: '#C9A96E' },
  { name: 'Bloom', color: '#8CC63F' },
  { name: 'Frost', color: '#9FD8E8' },
  { name: 'Spark', color: '#E8C468' },
  { name: 'Dusk', color: '#9C8FD9' },
]

const NODES = [
  { x: 390, y: 220 },
  { x: 340, y: 340 },
  { x: 220, y: 390 },
  { x: 100, y: 340 },
  { x: 50, y: 220 },
  { x: 100, y: 100 },
  { x: 220, y: 50 },
  { x: 340, y: 100 },
]
const CENTER = { x: 220, y: 220 }

function Finial({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute h-2.5 w-2.5 rotate-45 border border-[#E8C468]/50 bg-[#10091F] ${className}`}
      aria-hidden="true"
    />
  )
}

export default function HeroElemental() {
  const reduceMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.6 },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative overflow-hidden bg-[#10091F] pt-40 pb-32 md:pt-48">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=Poppins:ital,wght@0,300;0,400;0,500;1,300&family=Rajdhani:wght@500;600;700&display=swap');
        .font-display { font-family: 'Yeseva One', serif; }
        .font-body { font-family: 'Poppins', sans-serif; }
        .font-label { font-family: 'Rajdhani', sans-serif; letter-spacing: 0.18em; }
      `}</style>

      {/* Painterly sky gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 55% at 75% 20%, rgba(232,196,104,0.14) 0%, rgba(63,169,224,0.08) 35%, rgba(16,9,31,0.9) 65%, #10091F 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(16,9,31,0.6) 75%, #10091F 100%)',
        }}
      />

      {/* Ornate panel frame */}
      <div className="pointer-events-none absolute inset-4 border border-[#E8C468]/15 md:inset-6" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-6 border border-[#E8C468]/10 md:inset-9" aria-hidden="true" />
      <Finial className="left-1/2 top-4 -translate-x-1/2 md:top-6" />
      <Finial className="left-1/2 bottom-4 -translate-x-1/2 md:bottom-6" />
      <Finial className="left-4 top-1/2 -translate-y-1/2 md:left-6" />
      <Finial className="right-4 top-1/2 -translate-y-1/2 md:right-6" />

      {/* Octagon Ring — eight elemental gems orbiting one core */}
      <div className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 opacity-80 md:block lg:right-0">
        <motion.svg
          width="480"
          height="480"
          viewBox="0 0 440 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={reduceMotion ? {} : { rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 220px' }}
        >
          <circle cx={CENTER.x} cy={CENTER.y} r="172" stroke="#E8C468" strokeOpacity="0.12" strokeWidth="1" fill="none" />
          {NODES.map((n, i) => (
            <line
              key={`spoke-${i}`}
              x1={CENTER.x}
              y1={CENTER.y}
              x2={n.x}
              y2={n.y}
              stroke={ELEMENTS[i].color}
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          ))}
          {NODES.map((n, i) => (
            <g key={`gem-${i}`} style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
              <rect
                x={n.x - 7}
                y={n.y - 7}
                width="14"
                height="14"
                rx="2"
                fill={ELEMENTS[i].color}
                fillOpacity="0.85"
                transform={`rotate(45 ${n.x} ${n.y})`}
              />
              <rect
                x={n.x - 7}
                y={n.y - 7}
                width="14"
                height="14"
                rx="2"
                fill="none"
                stroke="#10091F"
                strokeWidth="1.5"
                transform={`rotate(45 ${n.x} ${n.y})`}
              />
            </g>
          ))}
        </motion.svg>
        {/* Core emblem, counter-rotated to stay static-feeling */}
        <motion.svg
          width="480"
          height="480"
          viewBox="0 0 440 440"
          className="absolute inset-0"
          fill="none"
        >
          <motion.path
            d="M220 190 L232 208 L254 210 L238 226 L242 248 L220 238 L198 248 L202 226 L186 210 L208 208 Z"
            fill="url(#coreGlow)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.6, ease: 'easeOut' }}
          />
          <motion.path
            d="M220 190 L232 208 L254 210 L238 226 L242 248 L220 238 L198 248 L202 226 L186 210 L208 208 Z"
            fill="none"
            stroke="#F5EFE0"
            strokeWidth="1"
            initial={{ opacity: 0.6 }}
            animate={reduceMotion ? { opacity: 0.6 } : { opacity: [0.6, 1, 0.6], scale: [1, 1.15, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            style={{ transformOrigin: '220px 218px' }}
          />
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5EFE0" />
              <stop offset="60%" stopColor="#E8C468" />
              <stop offset="100%" stopColor="#FF8A3D" />
            </radialGradient>
          </defs>
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-12">
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-label text-xs uppercase text-[#E8C468]">OctaCrew Presents</span>
            <span className="h-1 w-1 rotate-45 bg-[#E8C468]/60" aria-hidden="true" />
            <div className="flex items-center gap-[6px]" aria-label="The eight elemental souls">
              {ELEMENTS.map((el) => (
                <span
                  key={el.name}
                  className="h-[7px] w-[7px] rotate-45"
                  style={{ backgroundColor: el.color, opacity: 0.85 }}
                  aria-hidden="true"
                />
              ))}
            </div>
          </motion.div>

          {/* Headline with curtain-wipe reveal */}
          <motion.div variants={itemVariants} className="relative max-w-5xl overflow-hidden">
            <h1 className="font-display text-6xl leading-[1.08] text-[#F5EFE0] md:text-7xl lg:text-[6rem]">
              Eight Souls,
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#E8C468] via-[#FFD98A] to-[#FF8A3D] bg-clip-text text-transparent">
                  One Story
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-[3px] w-full bg-gradient-to-r from-[#E8C468] via-[#FFD98A] to-[#FF8A3D]"
                  initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1.4, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left' }}
                />
              </span>
            </h1>
            {/* the wipe panel itself */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#FF8A3D] via-[#E8C468] to-[#F5EFE0]"
              initial={reduceMotion ? { scaleX: 0 } : { scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: 'easeInOut' }}
              style={{ transformOrigin: 'right' }}
              aria-hidden="true"
            />
          </motion.div>

          {/* Descriptive Text */}
          <motion.div variants={itemVariants} className="max-w-2xl">
            <p className="font-body text-lg font-light leading-relaxed text-[#A79BC7]">
              Eight creative minds, each an affinity of their own — design, strategy, technology — drawn together into a single force.
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div variants={itemVariants} className="flex items-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-[#E8C468]/60 to-transparent" />
            <div className="h-1.5 w-1.5 rotate-45 border border-[#E8C468]/70" aria-hidden="true" />
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#E8C468]/40 to-transparent" />
          </motion.div>

          {/* Stats — gem capsules */}

          {/* CTA Buttons — angled HUD style */}
          
<motion.div variants={itemVariants} className="flex flex-col gap-5 pt-4 sm:flex-row sm:items-center">
  <Link href="https://www.instagram.com/the.octacrew?utm_source=qr"target="_blank" rel="noopener noreferrer">
    <motion.button
      whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(232,196,104,0.4)' }}
      whileTap={{ scale: 0.97 }}
      className="font-label relative px-9 py-3.5 text-sm font-semibold uppercase text-[#10091F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C468]"
      style={{
        clipPath: 'polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
        background: 'linear-gradient(90deg, #E8C468, #FF8A3D)',
      }}
    >
      Follow the Journey
      <ArrowRight size={14} className="absolute right-4 top-1/2 -translate-y-1/2" />
    </motion.button>
  </Link>
</motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 transform"
        aria-hidden="true"
      >
        <div className="h-2.5 w-2.5 rotate-45 border-b border-r border-[#E8C468]/60" />
      </motion.div>
    </section>
  )
}