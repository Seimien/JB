import { useState, useEffect, useRef } from 'react'

const NAV_ITEMS = ['WORKS', 'ABOUT', 'CONTACT']
const NAV_TARGET: Record<string, string> = {
  WORKS: 'works',
  ABOUT: 'about',
  CONTACT: 'letswork',
}

const PROJECTS = [
  {
    id: 1,
    title: 'SkillMart',
    category: 'Academic Marketplace Platform',
    year: '2025',
    description:
      'Multi-user academic marketplace for students to buy and sell educational resources, source code, books, and freelance services — auth, messaging, seller dashboards, analytics, and checkout.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Supabase'],
    gradient: 'linear-gradient(135deg, #10367d 0%, #1c4fa8 100%)',
  },
  {
    id: 2,
    title: 'Sharpen Jobs & Skills',
    category: 'Digital Identity & Brand System',
    year: '2025',
    description:
      'Freelance engagement delivering a full digital identity for an HR consultancy — branded contact cards, responsive web pages, QR codes, and downloadable vCard integration.',
    tags: ['UI/UX', 'Branding', 'Responsive Web'],
    gradient: 'linear-gradient(135deg, #0a1d47 0%, #10367d 100%)',
  },
  {
    id: 3,
    title: 'LIFT SaaS',
    category: 'Gym Management Product Concept',
    year: '2024',
    description:
      'Scalable SaaS concept for gym management — dashboard design, user journeys, and product planning as Product Designer & Software Engineer.',
    tags: ['Product Design', 'Figma', 'SaaS'],
    gradient: 'linear-gradient(135deg, #1c4fa8 0%, #10367d 100%)',
  },
]

const SKILLS = [
  { label: 'React & TypeScript', level: 90 },
  { label: 'Tailwind CSS', level: 88 },
  { label: 'Firebase & Supabase', level: 82 },
  { label: 'UI/UX Design (Figma)', level: 80 },
  { label: 'Responsive Development', level: 90 },
  { label: 'Docker & Vercel', level: 68 },
]

// ── Icons ─────────────────────────────────────────────────────────
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.66.5 12.03c0 5.1 3.29 9.42 7.86 10.96.57.1.79-.25.79-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.42.36.78 1.07.78 2.15 0 1.56-.01 2.81-.01 3.19 0 .3.2.66.8.55A10.53 10.53 0 0 0 23.5 12.03C23.5 5.66 18.35.5 12 .5z"/>
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

// ── Skill Bar ─────────────────────────────────────────────────────
function SkillBar({ label, level, delay }: { label: string; level: number; delay: number }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--muted)' }}>{label}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{level}%</span>
      </div>
      <div style={{ height: '3px', background: 'var(--border)', position: 'relative', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{
          height: '3px',
          background: 'var(--accent)',
          width: animated ? `${level}%` : '0%',
          transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        }} />
      </div>
    </div>
  )
}

// ── Scroll reveal hook ────────────────────────────────────────────
function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

// ── Project Card ──────────────────────────────────────────────────
function WorkCard({ work, hovered, onEnter, onLeave }: {
  work: typeof PROJECTS[0]
  hovered: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: work.gradient,
        cursor: 'default',
        flexShrink: 0,
        width: '100%',
        aspectRatio: '4/5',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.4rem',
        boxSizing: 'border-box',
        border: '1px solid var(--border)',
        transform: hovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      }}>
        <span style={{
          fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: '1.6rem', color: 'rgba(255,255,255,0.18)',
        }}>{String(work.id).padStart(2, '0')}</span>
        <span style={{
          width: '30px', height: '30px', borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: hovered ? 1 : 0.5,
          transform: hovered ? 'translate(0,0)' : 'translate(4px,-4px)',
          transition: 'opacity 0.3s, transform 0.3s',
        }}>
          <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
            <path d="M2 12L12 2M12 2H5M12 2V9" stroke="white" strokeWidth="1.2"/>
          </svg>
        </span>
      </div>

      <div>
        <p style={{ fontSize: '0.58rem', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.65)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
          {work.category} — {work.year}
        </p>
        <p style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: '#fff', marginBottom: '0.7rem' }}>
          {work.title}
        </p>
        <p style={{
          fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, marginBottom: '0.9rem',
          maxHeight: hovered ? '120px' : '0px', opacity: hovered ? 1 : 0, overflow: 'hidden',
          transition: 'max-height 0.4s ease, opacity 0.3s ease',
        }}>
          {work.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {work.tags.map(t => (
            <span key={t} style={{
              fontSize: '0.58rem', letterSpacing: '0.05em', color: '#fff',
              border: '1px solid rgba(255,255,255,0.3)', padding: '0.2rem 0.55rem', borderRadius: '2px',
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState('HOME')
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredWork, setHoveredWork] = useState<number | null>(null)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const heroReveal = useScrollReveal()
  const worksReveal = useScrollReveal()
  const aboutReveal = useScrollReveal()
  const skillsReveal = useScrollReveal()
  const letsworkReveal = useScrollReveal()
  const contactReveal = useScrollReveal()

  useEffect(() => {
    const sections = ['home', 'works', 'about', 'skills', 'letswork', 'contact']
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id.toUpperCase())
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true); setForm({ name: '', phone: '', email: '', message: '' }) }, 1800)
  }

  const scrollTo = (id: string) => {
    const targetId = NAV_TARGET[id] || id.toLowerCase()
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const prevCard = () => setCarouselIndex(i => (i - 1 + PROJECTS.length) % PROJECTS.length)
  const nextCard = () => setCarouselIndex(i => (i + 1) % PROJECTS.length)

  // Carousel shows 3 cards: prev, current, next (wrapping)
  const carouselItems = [
    PROJECTS[(carouselIndex - 1 + PROJECTS.length) % PROJECTS.length],
    PROJECTS[carouselIndex],
    PROJECTS[(carouselIndex + 1) % PROJECTS.length],
  ]

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--fg)', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── FIXED NAV ────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.4rem 2.5rem',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        background: 'rgba(10,29,71,0.88)',
      }}>
        <button onClick={() => scrollTo('home')} style={{
          fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: '1.1rem',
          letterSpacing: '0.02em', color: 'var(--fg)', background: 'none', border: 'none', cursor: 'pointer',
        }}>JM</button>

        <div className="hidden md:flex" style={{ gap: '2.5rem', alignItems: 'center' }}>
          {NAV_ITEMS.map(item => (
            <button key={item} onClick={() => scrollTo(item)} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
              color: activeSection === item ? 'var(--accent)' : 'var(--muted)',
              background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s',
              padding: '0.2rem 0', borderBottom: activeSection === item ? '1px solid var(--accent)' : '1px solid transparent',
            }}>{item}</button>
          ))}
        </div>

        <button className="flex md:hidden" onClick={() => setMenuOpen(v => !v)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fg)', flexDirection: 'column', gap: '5px', padding: '4px' }}
          aria-label="Menu">
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--fg)', transition: 'transform 0.2s', transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--fg)', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--fg)', transition: 'transform 0.2s', transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed', top: '65px', left: 0, right: 0, zIndex: 99,
        background: 'rgba(10,29,71,0.97)', borderBottom: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-110%)',
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)', backdropFilter: 'blur(12px)',
      }}>
        {NAV_ITEMS.map(item => (
          <button key={item} onClick={() => scrollTo(item)} style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
            color: 'var(--muted)', background: 'none', border: 'none',
            borderBottom: '1px solid var(--border)', cursor: 'pointer', padding: '1.2rem 2.5rem', textAlign: 'left',
          }}>{item}</button>
        ))}
      </div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section id="home" className="snap-section" ref={heroReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem 4rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(243,245,247,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(243,245,247,0.025) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        {/* Left social strip */}
        <div className="hidden md:flex" style={{
          position: 'absolute', left: '1.4rem', top: '50%', transform: 'translateY(-50%)',
          flexDirection: 'column', gap: '1.2rem', alignItems: 'center',
        }}>
          {[
            { label: 'GH', href: 'https://github.com/Seimien' },
            { label: 'TE', href: 'tel:+250793902069' },
            { label: 'EM', href: 'mailto:jbmienwipia14@gmail.com' },
          ].map(s => (
            <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={{
              fontSize: '0.58rem', letterSpacing: '0.15em', color: 'var(--muted)',
              textDecoration: 'none', writingMode: 'vertical-rl', transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >{s.label}</a>
          ))}
          <div style={{ width: '1px', height: '48px', background: 'var(--border)' }} />
        </div>

        {/* Right scroll indicator */}
        <div className="hidden md:flex" style={{
          position: 'absolute', right: '1.4rem', bottom: '3rem',
          flexDirection: 'column', alignItems: 'center', gap: '0.8rem',
        }}>
          <div style={{ width: '1px', height: '48px', background: 'var(--border)' }} />
          <span style={{ fontSize: '0.52rem', letterSpacing: '0.2em', color: 'var(--muted)', writingMode: 'vertical-rl' }}>SCROLL</span>
        </div>

        <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
          <p style={{
            fontSize: '0.68rem', letterSpacing: '0.28em', color: 'var(--muted)', marginBottom: '1rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}>I AM</p>

          <h1 style={{
            fontFamily: "'Unbounded', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2.4rem, 8vw, 6.4rem)',
            lineHeight: 0.94, letterSpacing: '-0.02em', textTransform: 'uppercase', marginBottom: '0.3rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(40px)',
            transition: 'opacity 1s ease 0.1s, transform 1s ease 0.1s',
          }}>JOSEPH</h1>

          <h1 style={{
            fontFamily: "'Unbounded', sans-serif", fontWeight: 400,
            fontSize: 'clamp(1.3rem, 4.4vw, 3.2rem)',
            lineHeight: 1.1, letterSpacing: '-0.01em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: '2rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(40px)',
            transition: 'opacity 1s ease 0.2s, transform 1s ease 0.2s',
          }}>Seimien Mienwipia</h1>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '1.2rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(20px)',
            transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
          }}>
            <div style={{ width: '36px', height: '1px', background: 'var(--accent)' }} />
            <span style={{ fontSize: '0.68rem', letterSpacing: '0.24em', color: 'var(--muted)' }}>
              FRONTEND DEVELOPER &amp; UI/UX DESIGNER
            </span>
          </div>

          <div style={{
            display: 'flex', gap: '1rem', marginTop: '3.5rem', flexWrap: 'wrap',
            opacity: heroReveal.visible ? 1 : 0,
            transition: 'opacity 1s ease 0.48s',
          }}>
            <button onClick={() => scrollTo('works')} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
              color: 'var(--accent-fg)', background: 'var(--accent)', border: 'none',
              padding: '0.8rem 2rem', cursor: 'pointer', textTransform: 'uppercase', transition: 'filter 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.12)'}
              onMouseLeave={e => e.currentTarget.style.filter = 'none'}
            >View My Work</button>

            <button onClick={() => scrollTo('letswork')} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
              color: 'var(--muted)', background: 'none', border: '1px solid var(--border)',
              padding: '0.8rem 2rem', cursor: 'pointer', textTransform: 'uppercase', transition: 'border-color 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--fg)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)' }}
            >Get In Touch</button>
          </div>
        </div>
      </section>

      {/* ── WORKS ────────────────────────────────────────── */}
      <section id="works" className="snap-section" ref={worksReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
          {/* Section header */}
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem',
            opacity: worksReveal.visible ? 1 : 0,
            transform: worksReveal.visible ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.9s ease, transform 0.9s ease',
          }}>
            <div>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--accent)', marginBottom: '0.7rem' }}>
                02 — SELECTED WORK
              </p>
              <h2 style={{
                fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.8rem, 5vw, 4rem)', lineHeight: 1, letterSpacing: '-0.02em',
              }}>MY PORTFOLIO</h2>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', maxWidth: '300px', lineHeight: 1.7 }}>
              Web applications and digital products built with React, TypeScript, Supabase, and a product-first, AI-assisted development workflow.
            </p>
          </div>

          {/* ── DESKTOP grid ── */}
          <div className="hidden md:grid" style={{
            gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem',
          }}>
            {PROJECTS.map((work, i) => (
              <div key={work.id} style={{
                opacity: worksReveal.visible ? 1 : 0,
                transform: worksReveal.visible ? 'none' : 'translateY(50px)',
                transition: `opacity 0.9s ease ${i * 70}ms, transform 0.9s ease ${i * 70}ms`,
              }}>
                <WorkCard
                  work={work}
                  hovered={hoveredWork === work.id}
                  onEnter={() => setHoveredWork(work.id)}
                  onLeave={() => setHoveredWork(null)}
                />
              </div>
            ))}
          </div>

          {/* ── MOBILE carousel — 3 cards side-by-side ── */}
          <div className="md:hidden">
            <div style={{ position: 'relative' }}>
              {/* 3-card strip */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.5fr 1fr',
                gap: '0.5rem',
                alignItems: 'center',
              }}>
                {carouselItems.map((work, pos) => (
                  <div
                    key={`${work.id}-${pos}`}
                    onClick={() => {
                      if (pos === 0) prevCard()
                      if (pos === 2) nextCard()
                    }}
                    style={{
                      opacity: pos === 1 ? 1 : 0.42,
                      transform: pos === 1 ? 'scale(1)' : 'scale(0.92)',
                      transition: 'opacity 0.35s ease, transform 0.35s ease',
                      cursor: pos !== 1 ? 'pointer' : 'default',
                      aspectRatio: pos === 1 ? '3/4' : '3/5',
                    }}
                  >
                    <WorkCard
                      work={work}
                      hovered={pos === 1 && hoveredWork === work.id}
                      onEnter={() => pos === 1 && setHoveredWork(work.id)}
                      onLeave={() => setHoveredWork(null)}
                    />
                  </div>
                ))}
              </div>

              {/* Carousel controls */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '1.5rem', marginTop: '1.8rem',
              }}>
                <button onClick={prevCard} style={{
                  background: 'none', border: '1px solid var(--border)',
                  width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--fg)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                </button>

                {/* Dots */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  {PROJECTS.map((_, i) => (
                    <button key={i} onClick={() => setCarouselIndex(i)} style={{
                      background: 'none', border: 'none', cursor: 'pointer', padding: '2px',
                    }}>
                      <div style={{
                        width: i === carouselIndex ? '18px' : '5px',
                        height: '2px',
                        background: i === carouselIndex ? 'var(--accent)' : 'var(--border)',
                        transition: 'width 0.3s ease, background 0.3s ease',
                      }} />
                    </button>
                  ))}
                </div>

                <button onClick={nextCard} style={{
                  background: 'none', border: '1px solid var(--border)',
                  width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--fg)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section id="about" className="snap-section" ref={aboutReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
          <div>
            <div style={{
              opacity: aboutReveal.visible ? 1 : 0,
              transform: aboutReveal.visible ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--accent)', marginBottom: '0.7rem' }}>
                03 — ABOUT ME
              </p>
              <h2 style={{
                fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '2rem',
              }}>PRODUCT-FIRST<br />DEVELOPER &amp;<br />DESIGNER</h2>

              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.2rem' }}>
                I&apos;m a Computer Science student specializing in Software Engineering at the <strong style={{ color: 'var(--fg)' }}>University of Lay Adventists Kigali (UNILAK)</strong>, with practical experience designing and developing modern web applications, intuitive user interfaces, and client-focused digital solutions.
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.2rem' }}>
                I work primarily with <strong style={{ color: 'var(--fg)' }}>React, TypeScript, Firebase, and Supabase</strong>, combining technical implementation with thoughtful user experience and AI-assisted development workflows to build products that solve real-world problems.
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.85 }}>
                I&apos;m seeking internship opportunities in Frontend Development, Product Engineering, UI/UX Design, or Data Analytics — where I can contribute while continuing to grow.
              </p>

              {/* Stats — always side by side, horizontal */}
              <div style={{
                display: 'flex', flexWrap: 'nowrap', gap: 'clamp(0.9rem, 4vw, 2.5rem)',
                marginTop: '3rem', justifyContent: 'space-between',
              }}>
                {[
                  { n: '3+', label: 'Projects Built' },
                  { n: '2+', label: 'Years Coding' },
                  { n: '10+', label: 'Technologies' },
                ].map(s => (
                  <div key={s.label} style={{ flex: '1 1 0', minWidth: 0 }}>
                    <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: 'clamp(1.3rem, 5vw, 1.9rem)', lineHeight: 1, color: 'var(--accent)' }}>
                      {s.n}
                    </div>
                    <div style={{ fontSize: 'clamp(0.55rem, 2vw, 0.68rem)', letterSpacing: '0.1em', color: 'var(--muted)', marginTop: '0.4rem' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────── */}
      <section id="skills" className="snap-section" ref={skillsReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
          <div style={{
            opacity: skillsReveal.visible ? 1 : 0,
            transform: skillsReveal.visible ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.9s ease, transform 0.9s ease',
          }}>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--accent)', marginBottom: '0.7rem' }}>
              04 — SKILLS
            </p>
            <h2 style={{
              fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
              fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '2.5rem',
            }}>WHAT I BRING</h2>

            {SKILLS.map((s, i) => (
              <SkillBar key={s.label} label={s.label} level={s.level} delay={i * 110} />
            ))}

            {/* Core competencies */}
            <div style={{ marginTop: '2.5rem' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '1rem' }}>
                COMPETENCIES
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {[
                  'Wireframing', 'Prototyping', 'Responsive Design',
                  'Git & GitHub', 'Docker & Vercel', 'Prompt Engineering',
                  'AI-assisted Dev', 'Node.js',
                ].map(t => (
                  <span key={t} style={{
                    fontSize: '0.68rem', letterSpacing: '0.08em',
                    color: 'var(--muted)', border: '1px solid var(--border)', padding: '0.3rem 0.8rem',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LET'S WORK / CONTACT INFO ───────────────────────── */}
      <section id="letswork" className="snap-section" ref={letsworkReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
          <div>
            {/* Contact info */}
            <div style={{
              opacity: letsworkReveal.visible ? 1 : 0,
              transform: letsworkReveal.visible ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--accent)', marginBottom: '0.7rem' }}>
                05 — LET&apos;S WORK
              </p>
              <h2 style={{
                fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.6rem, 4vw, 3.2rem)', lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: '1.4rem',
              }}>LET&apos;S WORK<br />TOGETHER</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '360px' }}>
                Available for internship opportunities and freelance projects in Frontend Development, Product Engineering, and UI/UX Design. Based in Kigali, Rwanda.
              </p>

              {/* Contact items with icons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
                {[
                  {
                    icon: <PhoneIcon />,
                    label: 'PHONE',
                    value: '+250 793 902 069',
                    href: 'tel:+250793902069',
                  },
                  {
                    icon: <GitHubIcon />,
                    label: 'GITHUB',
                    value: 'github.com/Seimien',
                    href: 'https://github.com/Seimien',
                  },
                  {
                    icon: <EmailIcon />,
                    label: 'EMAIL',
                    value: 'jbmienwipia14@gmail.com',
                    href: 'mailto:jbmienwipia14@gmail.com',
                  },
                ].map(c => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      textDecoration: 'none', color: 'var(--fg)',
                      padding: '1rem 1.2rem',
                      border: '1px solid var(--border)',
                      transition: 'border-color 0.2s, background 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'var(--accent)'
                      e.currentTarget.style.background = 'rgba(165,206,0,0.06)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    <span style={{ color: 'var(--accent)', flexShrink: 0 }}>{c.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.56rem', letterSpacing: '0.22em', color: 'var(--muted)', marginBottom: '0.2rem' }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM + FOOTER ───────────────────────────── */}
      <section id="contactform" className="snap-section" ref={contactReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem 2rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%', flex: 1 }}>
            {/* Form */}
            <div style={{
              opacity: contactReveal.visible ? 1 : 0,
              transform: contactReveal.visible ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
            }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '1.8rem' }}>
                CONTACT FORM
              </p>

              {sent ? (
                <div style={{ border: '1px solid var(--border)', padding: '3rem 2rem', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.8rem' }}>
                    MESSAGE SENT
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Thank you! I&apos;ll get back to you shortly.</p>
                  <button onClick={() => setSent(false)} style={{
                    marginTop: '2rem', fontSize: '0.68rem', letterSpacing: '0.15em',
                    color: 'var(--muted)', background: 'none', border: '1px solid var(--border)',
                    padding: '0.7rem 1.5rem', cursor: 'pointer',
                  }}>SEND ANOTHER</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                  {[
                    { name: 'name', placeholder: 'Your name', type: 'text', required: true },
                    { name: 'phone', placeholder: 'Your phone', type: 'tel', required: false },
                    { name: 'email', placeholder: 'Your email', type: 'email', required: true },
                  ].map(f => (
                    <input
                      key={f.name}
                      type={f.type}
                      name={f.name}
                      placeholder={f.placeholder}
                      required={f.required}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleFormChange}
                      style={{
                        background: 'none', border: 'none', borderBottom: '1px solid var(--border)',
                        padding: '1rem 0', color: 'var(--fg)', fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.9rem', outline: 'none', marginBottom: '0.3rem', transition: 'border-color 0.2s',
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  ))}
                  <textarea
                    name="message" placeholder="Message" required rows={5}
                    value={form.message} onChange={handleFormChange}
                    style={{
                      background: 'none', border: 'none', borderBottom: '1px solid var(--border)',
                      padding: '1rem 0', color: 'var(--fg)', fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9rem', outline: 'none', resize: 'none', marginBottom: '2rem', marginTop: '0.3rem',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                  <button type="submit" disabled={sending} style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
                    color: sending ? 'var(--muted)' : 'var(--accent-fg)',
                    background: sending ? 'transparent' : 'var(--accent)',
                    border: sending ? '1px solid var(--border)' : 'none',
                    padding: '0.9rem 2rem', cursor: sending ? 'not-allowed' : 'pointer',
                    textTransform: 'uppercase', transition: 'all 0.3s', alignSelf: 'flex-start',
                  }}>
                    {sending ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </form>
              )}
            </div>
        </div>

        {/* ── FOOTER ───────────────────────────────────────── */}
        <footer style={{
          borderTop: '1px solid var(--border)', padding: '1.8rem 0 0', marginTop: '3.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
          maxWidth: '700px', width: '100%', margin: '3.5rem auto 0',
        }}>
          <span style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: '0.9rem' }}>JM</span>
          <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.07em' }}>
            © 2026 Joseph Seimien Mienwipia — Frontend Developer &amp; UI/UX Designer
          </span>
          <div style={{ display: 'flex', gap: '1.4rem' }}>
            {[
              { label: 'GITHUB', href: 'https://github.com/Seimien' },
              { label: 'PHONE', href: 'tel:+250793902069' },
              { label: 'EMAIL', href: 'mailto:jbmienwipia14@gmail.com' },
            ].map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={{
                fontSize: '0.6rem', letterSpacing: '0.12em', color: 'var(--muted)',
                textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
              >{s.label}</a>
            ))}
          </div>
        </footer>
      </section>
    </div>
  )
}
