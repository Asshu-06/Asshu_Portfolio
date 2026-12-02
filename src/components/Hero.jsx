import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { profile } from '../data/profile'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut', delay },
})

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center bg-[#111827] overflow-hidden">

      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(#F8FAFC 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div
        aria-hidden
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[20vw] font-black text-[#1F2937] leading-none select-none pointer-events-none tracking-tighter pr-4 hidden lg:block"
      >
        DEV
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left */}
          <div>
            <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8FB8D8] animate-pulse" />
              <span className="text-xs font-medium text-[#AAB6C5] tracking-widest uppercase">
                Open to Opportunities
              </span>
            </motion.div>

            <motion.p {...fadeUp(0.08)} className="text-xs font-mono text-[#8FB8D8] tracking-widest mb-3">
              &gt; Hello, World —
            </motion.p>

            <motion.h1
              {...fadeUp(0.14)}
              className="text-5xl sm:text-6xl xl:text-7xl font-black text-[#F8FAFC] leading-[1.0] tracking-tighter mb-2"
            >
              Aswani
            </motion.h1>
            <motion.h1
              {...fadeUp(0.18)}
              className="text-5xl sm:text-6xl xl:text-7xl font-black leading-[1.0] tracking-tighter mb-7"
              style={{ WebkitTextStroke: '2px #8FB8D8', color: 'transparent' }}
            >
              Adduri
            </motion.h1>

            <motion.div {...fadeUp(0.24)} className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#8FB8D8] flex-shrink-0" />
              <span className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#AAB6C5]">
                Full Stack Developer · AI Enthusiast
              </span>
            </motion.div>

            <motion.p
              {...fadeUp(0.3)}
              className="text-base sm:text-lg text-[#F8FAFC] leading-relaxed max-w-md mb-6 font-light"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              {...fadeUp(0.36)}
              className="text-[#AAB6C5] text-sm leading-relaxed max-w-md mb-8"
            >
              {profile.description}
            </motion.p>

            <motion.div {...fadeUp(0.42)} className="flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="px-5 py-3 bg-[#8FB8D8] text-[#111827] text-sm font-black tracking-wider uppercase hover:bg-[#A9CBE5] transition-colors duration-200"
              >
                Explore My Work
              </a>
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="px-5 py-3 border border-[#374151] text-[#F8FAFC] text-sm font-medium tracking-wider uppercase hover:border-[#8FB8D8] hover:text-[#8FB8D8] transition-all duration-200"
              >
                Let's Collaborate
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.48)} className="flex items-center gap-4 flex-wrap">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="text-[#AAB6C5] hover:text-[#8FB8D8] transition-colors duration-200">
                <GithubIcon size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="text-[#AAB6C5] hover:text-[#8FB8D8] transition-colors duration-200">
                <LinkedinIcon size={18} />
              </a>
              <div className="h-px w-6 bg-[#374151]" />
              <span className="text-xs text-[#AAB6C5] font-mono break-all">{profile.email}</span>
            </motion.div>
          </div>

          {/* Right — stats (desktop only) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="hidden lg:flex flex-col gap-5 items-end"
          >
            <div className="grid grid-cols-2 gap-px bg-[#374151] w-full max-w-xs border border-[#374151]">
              {[
                { n: 'B.Tech', label: 'CSE' },
                { n: '8.41', label: 'CGPA / 10' },
                { n: 'Apr 2026', label: 'Freelancing since' },
                { n: '3rd Place', label: 'Pega National Internship' },
              ].map(({ n, label }) => (
                <div key={label} className="bg-[#111827] p-5 hover:bg-[#1F2937] transition-colors">
                  <p className="text-xl font-black text-[#8FB8D8] mb-1">{n}</p>
                  <p className="text-xs text-[#AAB6C5] tracking-wide uppercase leading-snug">{label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 justify-end max-w-xs">
              {['React', 'Node.js', 'Python', 'FastAPI', 'Supabase', 'Gemini API'].map(t => (
                <span key={t}
                  className="px-3 py-1 border border-[#374151] text-[#AAB6C5] text-xs font-mono hover:border-[#8FB8D8] hover:text-[#8FB8D8] transition-all cursor-default">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-6 left-5 sm:left-6 flex items-center gap-2 text-[#AAB6C5]"
        >
          <ArrowDown size={13} className="animate-bounce" />
          <span className="text-xs font-mono tracking-widest">scroll</span>
        </motion.div>
      </div>
    </section>
  )
}
