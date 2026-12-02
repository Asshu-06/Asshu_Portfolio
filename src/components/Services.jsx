import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Globe, ShoppingBag, RefreshCw, Layout, Cpu, Wrench } from 'lucide-react'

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

const services = [
  { icon: Globe, title: 'Business Website Development', description: 'Clean, professional websites that establish a strong digital presence — built for speed, usability, and mobile devices.' },
  { icon: ShoppingBag, title: 'E-Commerce Development', description: 'Full-featured online stores with product catalogues, cart and checkout flows, payment integration, and admin dashboards.' },
  { icon: RefreshCw, title: 'Website Redesign', description: 'Modernise an outdated website with a fresh design, improved UX, and better performance without losing existing content.' },
  { icon: Layout, title: 'Responsive Frontend Development', description: 'Pixel-accurate, responsive interfaces built with React and Tailwind CSS — designed for every screen size.' },
  { icon: Cpu, title: 'AI-Powered Web Applications', description: 'Web apps integrated with AI — resume analysis, recommendations, chatbots, and intelligent workflows using modern LLM APIs.' },
  { icon: Wrench, title: 'Website Maintenance & Support', description: 'Ongoing updates, bug fixes, feature additions, and performance improvements to keep your website running smoothly.' },
]

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-28 bg-[#1F2937]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-4 tracking-widest">06 / services</p>
        </FadeIn>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
          <FadeIn delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F8FAFC] tracking-tighter max-w-md leading-tight">
              Let's Build Something<br />
              <span style={{ WebkitTextStroke: '2px #8FB8D8', color: 'transparent' }}>That Matters.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.14}>
            <div className="flex flex-col gap-4 max-w-xs">
              <p className="text-[#AAB6C5] text-sm leading-relaxed">Have a project in mind? Let's talk.</p>
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="self-start px-6 py-3 bg-[#8FB8D8] text-[#111827] text-sm font-black tracking-wider uppercase hover:bg-[#A9CBE5] transition-colors"
              >
                Discuss Your Project
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#374151]">
          {services.map((svc, i) => {
            const Icon = svc.icon
            return (
              <FadeIn key={i} delay={0.05 * i}>
                <div className="bg-[#1F2937] p-5 sm:p-7 h-full flex flex-col gap-4 hover:bg-[#273548] transition-colors group">
                  <div className="p-2.5 border border-[#374151] self-start text-[#8FB8D8] group-hover:border-[#8FB8D8]/40 transition-colors">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base font-black text-[#F8FAFC]">{svc.title}</h3>
                  <p className="text-sm text-[#AAB6C5] leading-relaxed">{svc.description}</p>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
