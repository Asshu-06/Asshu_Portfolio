import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { profile } from '../data/profile'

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

const INPUT_CLASS =
  'w-full bg-[#111827] border border-[#374151] text-[#F8FAFC] placeholder-[#AAB6C5]/50 px-4 py-3 text-sm font-mono focus:outline-none focus:border-[#8FB8D8] transition-colors duration-200'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required.'
    if (!form.subject.trim()) e.subject = 'Subject is required.'
    if (!form.message.trim() || form.message.length < 10) e.message = 'At least 10 characters.'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('sending')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) { setStatus('success'); setForm({ name: '', email: '', subject: '', message: '' }) }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <section id="contact" className="py-28 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-6">

        <FadeIn>
          <p className="text-xs font-mono text-[#8FB8D8] mb-4 tracking-widest">07 / contact</p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col gap-8">
            <FadeIn delay={0.08}>
              <h2 className="text-4xl sm:text-5xl font-black text-[#F8FAFC] leading-tight tracking-tighter">
                Have an Idea?<br />
                <span style={{ WebkitTextStroke: '2px #8FB8D8', color: 'transparent' }}>Let's Make It Real.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.14}>
              <p className="text-[#AAB6C5] text-base leading-relaxed max-w-sm">
                Whether you're looking for a developer to join your team or someone to bring your business idea online, I'd love to hear from you.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="flex flex-col gap-4">
                {[
                  { href: `mailto:${profile.email}`, icon: <Mail size={15} />, label: profile.email },
                  { href: profile.linkedin, icon: <LinkedinIcon size={15} />, label: 'linkedin.com/in/aswani-adduri-442149328' },
                  { href: profile.github, icon: <GithubIcon size={15} />, label: 'github.com/Asshu-06' },
                ].map(({ href, icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 text-[#AAB6C5] hover:text-[#8FB8D8] transition-colors group">
                    <span className="p-2 border border-[#374151] group-hover:border-[#8FB8D8] transition-colors">{icon}</span>
                    <span className="text-sm font-mono">{label}</span>
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.18}>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <input name="name" type="text" placeholder="Your Name" value={form.name} onChange={handleChange} className={INPUT_CLASS} />
                  {errors.name && <p className="text-xs text-red-400 mt-1 font-mono">{errors.name}</p>}
                </div>
                <div>
                  <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} className={INPUT_CLASS} />
                  {errors.email && <p className="text-xs text-red-400 mt-1 font-mono">{errors.email}</p>}
                </div>
              </div>
              <div>
                <input name="subject" type="text" placeholder="Subject" value={form.subject} onChange={handleChange} className={INPUT_CLASS} />
                {errors.subject && <p className="text-xs text-red-400 mt-1 font-mono">{errors.subject}</p>}
              </div>
              <div>
                <textarea name="message" rows={6} placeholder="Your message…" value={form.message} onChange={handleChange} className={`${INPUT_CLASS} resize-none`} />
                {errors.message && <p className="text-xs text-red-400 mt-1 font-mono">{errors.message}</p>}
              </div>
              <button type="submit" disabled={status === 'sending'}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#8FB8D8] text-[#111827] text-sm font-black tracking-wider uppercase hover:bg-[#A9CBE5] disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                {status === 'sending' ? 'Sending…' : <><span>Send Message</span><Send size={15} /></>}
              </button>
              {status === 'success' && (
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-mono">
                  <CheckCircle size={16} /> Message sent! I'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-400 text-sm font-mono">
                  <AlertCircle size={16} /> Something went wrong. Email me at {profile.email}
                </div>
              )}
              <p className="text-xs text-[#AAB6C5]/50 font-mono mt-1">
                Replace <code className="text-[#8FB8D8]">YOUR_FORM_ID</code> in Contact.jsx with your Formspree endpoint to activate.
              </p>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
