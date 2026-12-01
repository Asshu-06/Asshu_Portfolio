import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './Icons'
import { projects } from '../data/projects'

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
      className={className}
    >{children}</motion.div>
  )
}

const statusStyles = {
  completed: 'text-emerald-400 border-emerald-400/30',
  ongoing: 'text-[#8FB8D8] border-[#8FB8D8]/30',
  prototype: 'text-[#AAB6C5] border-[#374151]',
}
const statusLabel = { completed: 'Completed', ongoing: 'In Progress', prototype: 'Prototype' }

function FlagshipProject({ project }) {
  return (
    <FadeIn>
      <div className="group relative border border-[#374151] bg-[#1F2937] hover:border-[#8FB8D8]/30 transition-all duration-300 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-[#8FB8D8]" />
        <div className="p-8 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-[#8FB8D8] tracking-widest">{project.category}</span>
                <span className={`text-xs px-2 py-0.5 border font-mono tracking-wider ${statusStyles[project.status]}`}>
                  {statusLabel[project.status]}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#F8FAFC] tracking-tight">{project.title}</h3>
            </div>
            <div className="flex gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"
                  className="p-2 border border-[#374151] text-[#AAB6C5] hover:text-[#8FB8D8] hover:border-[#8FB8D8] transition-all">
                  <GithubIcon size={16} />
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Live"
                  className="p-2 border border-[#8FB8D8] text-[#8FB8D8] hover:bg-[#8FB8D8] hover:text-[#111827] transition-all">
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

          <p className="text-[#AAB6C5] text-base leading-relaxed mb-8 max-w-2xl">{project.description}</p>

          <div className="grid sm:grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-xs font-mono text-[#8FB8D8] tracking-widest mb-3">features</p>
              <ul className="flex flex-col gap-2">
                {project.features.map(f => (
                  <li key={f.label} className="flex items-start gap-2">
                    <span className={`mt-1.5 w-1.5 h-1.5 flex-shrink-0 ${f.done ? 'bg-[#8FB8D8]' : 'bg-[#374151]'}`} />
                    <span className="text-sm text-[#AAB6C5] font-mono">{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-mono text-[#8FB8D8] tracking-widest mb-3">stack</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="px-2.5 py-1 border border-[#374151] text-[#AAB6C5] text-xs font-mono hover:border-[#8FB8D8]/40 transition-colors">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-black text-[#8FB8D8] hover:gap-3 transition-all duration-200 uppercase tracking-wider">
              View Live Project <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </FadeIn>
  )
}

function ProjectCard({ project, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div className="group border border-[#374151] bg-[#111827] hover:border-[#8FB8D8]/30 hover:bg-[#1F2937] transition-all duration-300 h-full flex flex-col p-6">
        <div className="flex items-start justify-between mb-4">
          <span className="text-xs font-mono text-[#8FB8D8] tracking-widest">{project.category}</span>
          <span className={`text-xs px-2 py-0.5 border font-mono ${statusStyles[project.status]}`}>
            {statusLabel[project.status]}
          </span>
        </div>
        <h3 className="text-lg font-black text-[#F8FAFC] mb-3 tracking-tight">{project.title}</h3>
        <p className="text-[#AAB6C5] text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map(t => (
            <span key={t} className="px-2 py-0.5 border border-[#374151] text-[#AAB6C5] text-xs font-mono">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[#AAB6C5] text-xs font-mono">+{project.tech.length - 4}</span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#374151]">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer"
              className="text-[#AAB6C5] hover:text-[#8FB8D8] transition-colors"><GithubIcon size={15} /></a>
          )}
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer"
              className="ml-auto inline-flex items-center gap-1 text-xs font-black text-[#8FB8D8] hover:gap-2 transition-all uppercase tracking-wider">
              View <ArrowUpRight size={13} />
            </a>
          ) : (
            <span className="ml-auto text-xs text-[#AAB6C5]/40 font-mono italic">coming soon</span>
          )}
        </div>
      </div>
    </FadeIn>
  )
}

export default function Projects() {
  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="py-28 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-4 tracking-widest">03 / projects</p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h2 className="text-4xl sm:text-5xl font-black text-[#F8FAFC] tracking-tighter mb-4">
            Selected Work
          </h2>
        </FadeIn>
        <FadeIn delay={0.14}>
          <p className="text-[#AAB6C5] text-base max-w-xl mb-16 leading-relaxed">
            AI applications, freelance client work, and full-stack platforms.
          </p>
        </FadeIn>

        {featured.filter(p => p.flagship).map(p => (
          <div key={p.id} className="mb-6"><FlagshipProject project={p} /></div>
        ))}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.filter(p => !p.flagship).map(p => (
            <FlagshipProject key={p.id} project={p} />
          ))}
        </div>

        {others.length > 0 && (
          <>
            <FadeIn>
              <p className="text-xs font-mono text-[#AAB6C5] mb-6 mt-10 tracking-widest">other projects</p>
            </FadeIn>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {others.map((p, i) => <ProjectCard key={p.id} project={p} delay={0.05 * i} />)}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
