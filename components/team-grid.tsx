'use client'

import { motion, Variants } from 'framer-motion'
import Image from 'next/image'
import { teamMembers } from '@/lib/team-data'

/**
 * DESIGN NOTE — pairs with Hero-Elemental.tsx. Each member is assigned one
 * of OctaCrew's 8 original elemental affinities (cycled by index, so any
 * roster length still works). Portraits sit in grayscale with a faint
 * element-colored wash, then bloom into full color and a glowing gem frame
 * on hover — the same "affinity awakening" idea as the Hero's core emblem.
 * Fonts (Yeseva One / Poppins / Rajdhani) match Hero-Elemental exactly.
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

export default function TeamGridElemental() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="team" className="relative overflow-hidden bg-[#10091F] py-32">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Yeseva+One&family=Poppins:ital,wght@0,300;0,400;0,500;1,300&family=Rajdhani:wght@500;600;700&display=swap');
        .font-display { font-family: 'Yeseva One', serif; }
        .font-body { font-family: 'Poppins', sans-serif; }
        .font-label { font-family: 'Rajdhani', sans-serif; letter-spacing: 0.18em; }
        .soul-portrait {
          filter: grayscale(80%) brightness(0.8) saturate(0.6);
          transition: filter 0.7s ease;
        }
        .group:hover .soul-portrait {
          filter: grayscale(0%) brightness(1) saturate(1);
        }
      `}</style>

      {/* Painterly ambient echo of the Hero's sky */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 40% at 15% 5%, rgba(232,196,104,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-24"
        >
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-label text-xs uppercase text-[#E8C468]">The Ensemble</span>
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

          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="font-display mt-6 max-w-3xl text-5xl leading-[1.08] text-[#F5EFE0] md:text-6xl">
              Meet the Eight
            </h2>
            <p className="font-body mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#A79BC7]">
              Each member of OctaCrew carries a distinct affinity. Together, they are read as one force.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8 flex items-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-[#E8C468]/60 to-transparent" />
            <div className="h-1.5 w-1.5 rotate-45 border border-[#E8C468]/70" aria-hidden="true" />
          </motion.div>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={containerVariants}
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {teamMembers.map((member, index) => {
            const element = ELEMENTS[index % 8]
            return (
              <motion.div key={member.id} variants={itemVariants} className="group">
                {/* Image Container */}
                <div
                  className="relative mb-6 aspect-square overflow-hidden border bg-[#1A1230] transition-colors duration-500"
                  style={{ borderColor: `${element.color}33` }}
                >
                  {/* Affinity gem badge */}
                  <div
                    className="absolute left-3 top-3 z-20 flex h-8 w-8 rotate-45 items-center justify-center border bg-[#10091F]/85 backdrop-blur-sm"
                    style={{ borderColor: `${element.color}80` }}
                  >
                    <span
                      className="h-2.5 w-2.5 -rotate-45"
                      style={{ backgroundColor: element.color }}
                      aria-hidden="true"
                    />
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="h-full w-full"
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="soul-portrait object-cover"
                    />
                  </motion.div>

                  {/* Elemental wash, fades out with the portrait's awakening */}
                  <div
                    className="pointer-events-none absolute inset-0 mix-blend-color transition-opacity duration-700 group-hover:opacity-0"
                    style={{ backgroundColor: element.color, opacity: 0.25 }}
                    aria-hidden="true"
                  />

                  {/* Overlay Info */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex flex-col justify-end bg-[#10091F]/85 p-6 backdrop-blur-sm"
                  >
                    <span
                      className="font-label absolute right-3 top-3 text-[10px] uppercase"
                      style={{ color: element.color }}
                    >
                      {element.name}
                    </span>
                    <p className="font-body text-sm font-light italic leading-relaxed text-[#F5EFE0]/90">
                      {member.role ? `Role: ${member.role}` : `${element.name} affinity`}
                    </p>
                  </motion.div>
                </div>

                {/* Member Info */}
                <div className="space-y-2">
                  <h3 className="font-display text-xl text-[#F5EFE0]">{member.name}</h3>
                  <p
                    className="font-label text-[11px] uppercase"
                    style={{ color: element.color }}
                  >
                    {member.role || 'Crew Member'}
                  </p>
                  <p className="font-body text-sm font-light italic text-[#A79BC7]">
                    {element.name} Affinity
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 border-t border-[#E8C468]/15 pt-12"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1.5 w-1.5 rotate-45 border border-[#E8C468]/70" aria-hidden="true" />
            <div className="h-px w-16 bg-gradient-to-r from-[#E8C468]/60 to-transparent" />
          </div>
          <p className="font-body max-w-3xl text-lg font-light italic leading-relaxed text-[#A79BC7]">
            Our strength lies not in individual brilliance, but in the synergy of eight distinct affinities creating something greater than the sum of their parts. This is the OctaCrew story.
          </p>
        </motion.div>
      </div>
    </section>
  )
}