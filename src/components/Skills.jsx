import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skillCategories } from '../data/skills'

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

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 bg-[#1F2937]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-4 tracking-widest">02 / skills</p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F8FAFC] tracking-tighter mb-4">
            Technical Skills
          </h2>
        </FadeIn>
        <FadeIn delay={0.14}>
          <p className="text-[#AAB6C5] text-sm sm:text-base max-w-xl mb-10 sm:mb-16 leading-relaxed">
            Technologies and tools I work with across the full development stack.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#374151]">
          {skillCategories.map((cat, i) => (
            <FadeIn key={cat.category} delay={0.05 * i}>
              <div className="bg-[#1F2937] p-5 sm:p-7 h-full flex flex-col gap-5 hover:bg-[#273548] transition-colors duration-200 group">
                <p className="text-xs font-mono text-[#8FB8D8] tracking-widest">{cat.category}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(skill => (
                    <span key={skill}
                      className="px-3 py-1.5 border border-[#374151] text-[#AAB6C5] text-xs font-mono tracking-wide hover:border-[#8FB8D8] hover:text-[#F8FAFC] transition-all duration-150 cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
