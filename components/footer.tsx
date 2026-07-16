'use client'

import { motion } from 'framer-motion'
import { Code2, Share2, MessageSquare } from 'lucide-react'

/**
 * DESIGN NOTE — closes the elemental set (Hero-Elemental.tsx +
 * TeamGrid-Elemental.tsx). The core emblem from the Hero returns here in
 * miniature beside the wordmark — the ring has closed, the eight
 * affinities folded back into one mark. Each social link is assigned one
 * of the 8 element colors on hover, tying the footer's tiny gestures back
 * to the same system as the hero ring and team badges. Fonts match
 * Hero-Elemental exactly (Yeseva One / Poppins / Rajdhani).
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

function CoreMark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        d="M15 5 L18 12 L26 13 L20 18 L22 26 L15 22 L8 26 L10 18 L4 13 L12 12 Z"
        fill="url(#footerCore)"
      />
      <defs>
        <radialGradient id="footerCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5EFE0" />
          <stop offset="60%" stopColor="#E8C468" />
          <stop offset="100%" stopColor="#FF8A3D" />
        </radialGradient>
      </defs>
    </svg>
  )
}

export default function FooterElemental() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: 'Team', href: '#team' },
  ]

  const socials = [
    { label: 'Instagram', href: 'https://www.instagram.com/the.octacrew?utm_source=qr', icon: MessageSquare, color: ELEMENTS[6].color },
  ]

  return (
    <footer className="relative border-t border-[#E8C468]/15 bg-[#10091F]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=Poppins:ital,wght@0,300;0,400;0,500;1,300&family=Rajdhani:wght@500;600;700&display=swap');
        .font-display { font-family: 'Yeseva One', serif; }
        .font-body { font-family: 'Poppins', sans-serif; }
        .font-label { font-family: 'Rajdhani', sans-serif; letter-spacing: 0.18em; }
      `}</style>

      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 grid grid-cols-1 gap-12 border-b border-[#E8C468]/15 pb-16 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <CoreMark />
              <div className="flex flex-col">
                <h3 className="font-display text-2xl">
                  <span className="text-[#F5EFE0]">Octa</span>
                  <span className="text-[#E8C468]">Crew</span>
                </h3>
                <p className="font-label mt-1 text-[10px] uppercase text-[#A79BC7]">
                  Eight Souls, One Story
                </p>
              </div>
            </div>
            <p className="font-body max-w-sm text-sm font-light leading-relaxed text-[#A79BC7]">
              A collective built on difference, not despite it. Eight minds,
one point of view, work made to be felt as much as seen.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <p className="font-label mb-6 text-[11px] uppercase text-[#E8C468]">Navigation</p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm font-light text-[#A79BC7] transition-colors duration-300 hover:text-[#E8C468]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
         

          {/* Social */}
          <div className="space-y-4">
            <p className="font-label mb-6 text-[11px] uppercase text-[#E8C468]">Connect</p>
            <div className="flex flex-col gap-3">
              {socials.map(({ label, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body group inline-flex items-center gap-2 text-sm font-light text-[#A79BC7] transition-colors"
                  style={{ ['--el' as string]: color }}
                >
                  <span className="flex h-7 w-7 rotate-45 items-center justify-center border border-[#E8C468]/25 text-[#A79BC7] transition-colors duration-300 group-hover:border-[color:var(--el)] group-hover:text-[color:var(--el)]">
                    <Icon size={13} className="-rotate-45" />
                  </span>
                  <span className="transition-colors duration-300 group-hover:text-[#E8C468]">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 text-sm sm:flex-row"
        >
          <p className="font-body font-light text-[#A79BC7]">
            &copy; {currentYear} OctaCrew. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}