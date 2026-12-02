import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { profile } from '../data/profile'
import profilePhoto from '../assets/images/profile.png'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-10 tracking-widest">
            01 / about
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left — image + education */}
          <FadeIn delay={0.1}>
            <div className="flex flex-col gap-8">
              {/* Photo — constrained so offset border stays on screen */}
              <div className="relative w-full max-w-[320px] mx-auto lg:mx-0">
                <div className="relative overflow-hidden bg-[#1F2937] aspect-[4/5]">
                  <img
                    src={profilePhoto}
                    alt="Aswani Adduri"
                    className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                  />
                </div>
                {/* Offset border — clipped to safe area */}
                <div className="absolute -bottom-2 -right-2 w-full h-full border border-[#8FB8D8]/30 pointer-events-none" />
              </div>

              {/* Education */}
              <div className="border-t border-[#374151] pt-6 flex flex-col gap-5">
                <p className="text-xs font-mono text-[#8FB8D8] tracking-widest">education</p>
                {profile.education.map((edu) => (
                  <div key={edu.degree}>
                    <p className="text-[#F8FAFC] text-sm font-semibold leading-snug">{edu.degree}</p>
                    <p className="text-[#AAB6C5] text-xs mt-1">{edu.institution}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-xs text-[#AAB6C5] border border-[#374151] px-2 py-0.5 font-mono">
                        {edu.year}
                      </span>
                      <span className="text-xs text-[#8FB8D8] font-mono">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right — text */}
          <FadeIn delay={0.2}>
            <div className="flex flex-col gap-6 lg:pt-8">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F8FAFC] leading-tight tracking-tighter">
                A Little<br />
                <span style={{ WebkitTextStroke: '2px #8FB8D8', color: 'transparent' }}>About Me</span>
              </h2>

              <p className="text-[#AAB6C5] text-sm sm:text-base leading-relaxed">{profile.about}</p>

              <p className="text-[#AAB6C5] text-sm sm:text-base leading-relaxed">
                I work across the full stack — designing clean interfaces, building server-side logic, and integrating databases. Lately I've been building AI-powered applications using LLMs and tools like the Gemini API to create practical, intelligent products.
              </p>

              <p className="text-[#AAB6C5] text-sm sm:text-base leading-relaxed">
                Outside of development, I enjoy learning about system design, contributing to hackathons, and helping businesses establish their digital presence through freelance work.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-px bg-[#374151] border border-[#374151] mt-1">
                {[
                  { label: 'Location', value: 'Vizianagaram, AP' },
                  { label: 'Status', value: 'B.Tech — 2027' },
                  { label: 'Freelancing', value: 'Apr 2026 – Present' },
                  { label: 'Interests', value: 'AI Apps · Full Stack' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-[#111827] px-4 py-3 sm:px-5 sm:py-4 hover:bg-[#1F2937] transition-colors">
                    <p className="text-xs font-mono text-[#8FB8D8] mb-1">{label}</p>
                    <p className="text-xs sm:text-sm text-[#F8FAFC] font-medium">{value}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 border border-[#374151] text-[#AAB6C5] text-xs font-medium tracking-wider uppercase hover:border-[#8FB8D8] hover:text-[#8FB8D8] transition-all"
                >
                  GitHub
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
