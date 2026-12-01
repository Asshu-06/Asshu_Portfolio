import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { profile } from '../data/profile'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="border-t border-[#374151] bg-[#111827] py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-black tracking-widest uppercase text-[#F8FAFC]">
              AA<span className="text-[#8FB8D8]">_</span>
            </p>
            <p className="text-xs text-[#AAB6C5] leading-relaxed font-mono">
              Full Stack Developer &<br />AI Application Enthusiast.
            </p>
          </div>

          <nav className="flex flex-col gap-2">
            <p className="text-xs font-mono text-[#8FB8D8] mb-1 tracking-widest">navigation</p>
            {navLinks.map(({ label, href }) => (
              <button key={href} onClick={() => scrollTo(href)}
                className="text-left text-sm text-[#AAB6C5] hover:text-[#F8FAFC] transition-colors font-mono w-fit">
                {label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <p className="text-xs font-mono text-[#8FB8D8] tracking-widest">connect</p>
            <div className="flex gap-3">
              {[
                { href: profile.github, icon: <GithubIcon size={15} />, label: 'GitHub' },
                { href: profile.linkedin, icon: <LinkedinIcon size={15} />, label: 'LinkedIn' },
                { href: `mailto:${profile.email}`, icon: <Mail size={15} />, label: 'Email' },
              ].map(({ href, icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="p-2 border border-[#374151] text-[#AAB6C5] hover:text-[#8FB8D8] hover:border-[#8FB8D8] transition-all">
                  {icon}
                </a>
              ))}
            </div>
            <span className="text-sm text-[#AAB6C5] font-mono">{profile.email}</span>
          </div>
        </div>

        <div className="border-t border-[#374151] pt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#AAB6C5] font-mono">© {new Date().getFullYear()} Aswani Adduri</p>
          <p className="text-xs text-[#AAB6C5] font-mono">React · Vite · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
