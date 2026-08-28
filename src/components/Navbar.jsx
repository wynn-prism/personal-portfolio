import { useEffect, useState } from 'react'
import './Navbar.css'

const SECTIONS = ['hero', 'about', 'work', 'skills', 'contact']

export default function Navbar({ lanyardOpen, onToggleLanyard }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40) // 值不变时 React 自动跳过重渲染
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const linkClass = (id) => `nav-link${active === id ? ' active' : ''}`

  return (
    <div className={`navbar-wrapper${scrolled ? ' scrolled' : ''}`}>
      <nav className="navbar">
        <a href="#hero" className="nav-logo">
          <span className="nav-logo-dot" />
          <span className="nav-logo-text">STUDIO</span>
        </a>

        <ul className="nav-links">
          <li><a href="#hero"    className={linkClass('hero')}>Home</a></li>
          <li><a href="#about"   className={linkClass('about')}>About</a></li>
          <li><a href="#work"    className={linkClass('work')}>Work</a></li>
          <li><a href="#skills"  className={linkClass('skills')}>Skills</a></li>
          <li><a href="#contact" className={linkClass('contact')}>Contact</a></li>
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className={`lanyard-btn${lanyardOpen ? ' active' : ''}`}
            onClick={onToggleLanyard}
            aria-label="切换 3D 工牌"
          >
            <span className="dots_border" />
            <span className="text_button">Lanyard</span>
          </button>

          <a href="#contact" className="nav-cta">
            Get in touch
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </nav>
    </div>
  )
}
