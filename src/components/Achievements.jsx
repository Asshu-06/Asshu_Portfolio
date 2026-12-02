import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Award } from 'lucide-react'
import { achievements } from '../data/achievements'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
      className={className}
    >{children}</motion.div>
  )
}

export default function Achievements() {
  const awards = achievements.filter(a => a.type === 'award')
  const certs = achievements.filter(a => a.type === 'certification')

  return (
    <section id="achievements" className="py-16 sm:py-24 lg:py-28 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-4 tracking-widest">05 / achievements</p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F8FAFC] tracking-tighter mb-10 sm:mb-16">
            Recognitions & Certifications
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-xs font-mono text-[#AAB6C5] mb-6 tracking-widest">awards</p>
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-4 mb-14">
          {awards.map((item, i) => (
            <FadeIn key={i} delay={0.1 + 0.08 * i}>
              <div className="border border-[#374151] bg-[#1F2937] p-5 sm:p-7 hover:border-[#8FB8D8]/30 transition-colors h-full flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="p-2 border border-[#8FB8D8]/30 text-[#8FB8D8]">
                    <Trophy size={16} />
                  </div>
                  <span className="text-xs text-[#AAB6C5] border border-[#374151] px-2 py-0.5 font-mono">{item.year}</span>
                </div>
                <div>
                  <h3 className="text-base font-black text-[#F8FAFC] mb-1">{item.title}</h3>
                  <p className="text-xs text-[#8FB8D8] font-mono mb-2">{item.org}</p>
                  <p className="text-sm text-[#AAB6C5] leading-relaxed">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <p className="text-xs font-mono text-[#AAB6C5] mb-6 tracking-widest">certifications</p>
        </FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((item, i) => (
            <FadeIn key={i} delay={0.05 * i}>
              <div className="border border-[#374151] bg-[#1F2937] p-5 hover:border-[#8FB8D8]/30 transition-colors h-full flex flex-col gap-3">
                <div className="p-1.5 border border-[#374151] self-start text-[#AAB6C5]">
                  <Award size={14} />
                </div>
                <h3 className="text-sm font-black text-[#F8FAFC] leading-snug">{item.title}</h3>
                <p className="text-xs text-[#8FB8D8] font-mono">{item.org}</p>
                <p className="text-xs text-[#AAB6C5] font-mono mt-auto">{item.year}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
