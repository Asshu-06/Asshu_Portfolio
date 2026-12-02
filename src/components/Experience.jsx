import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experiences } from '../data/experience'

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

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-28 bg-[#1F2937]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-4 tracking-widest">04 / experience</p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F8FAFC] tracking-tighter mb-10 sm:mb-16">
            Work & Internships
          </h2>
        </FadeIn>

        <div className="relative">
          <div className="absolute left-0 top-2 bottom-0 w-px bg-[#374151] hidden md:block" />

          <div className="flex flex-col gap-10 sm:gap-14">
            {experiences.map((exp, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="md:pl-10 relative">
                  <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-[#8FB8D8] hidden md:block" />

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-black text-[#F8FAFC] tracking-tight">{exp.role}</h3>
                      <p className="text-sm text-[#8FB8D8] font-mono mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className="text-xs text-[#AAB6C5] border border-[#374151] px-2 sm:px-3 py-1 font-mono">{exp.duration}</span>
                      <span className="text-xs text-[#AAB6C5] font-mono uppercase tracking-widest">{exp.type}</span>
                    </div>
                  </div>

                  <p className="text-[#AAB6C5] text-sm leading-relaxed mb-4">{exp.description}</p>

                  <ul className="flex flex-col gap-2">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-2 w-1 h-1 bg-[#8FB8D8] flex-shrink-0" />
                        <span className="text-sm text-[#AAB6C5] leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
