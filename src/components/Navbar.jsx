import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map(l => l.href.slice(1))
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }) },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#111827]/95 backdrop-blur-md border-b border-[#374151]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo('#home')}
          className="text-[#F8FAFC] text-sm font-bold tracking-widest uppercase hover:text-[#8FB8D8] transition-colors duration-200"
        >
          AA<span className="text-[#8FB8D8]">_</span>
        </button>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className={`text-xs font-medium tracking-wider uppercase transition-colors duration-200 ${
                active === href.slice(1) ? 'text-[#8FB8D8]' : 'text-[#AAB6C5] hover:text-[#F8FAFC]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center px-4 py-1.5 bg-[#8FB8D8] text-[#111827] text-xs font-bold tracking-wider uppercase hover:bg-[#A9CBE5] transition-all duration-200"
          >
            Resume
          </a>
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="lg:hidden text-[#AAB6C5] hover:text-[#F8FAFC] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#111827] border-b border-[#374151] overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-5 gap-4">
              {navLinks.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className={`text-left text-sm font-medium tracking-wider uppercase transition-colors ${
                    active === href.slice(1) ? 'text-[#8FB8D8]' : 'text-[#AAB6C5] hover:text-[#F8FAFC]'
                  }`}
                >
                  {label}
                </button>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-1 self-start px-4 py-2 bg-[#8FB8D8] text-[#111827] text-xs font-bold tracking-wider uppercase hover:bg-[#A9CBE5] transition-all"
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
