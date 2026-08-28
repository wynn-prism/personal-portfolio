import { useReveal } from '../hooks/useReveal.js'
import './Contact.css'

const socials = [
  {
    name: 'Behance',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M8.5 8h-6v8h6.2c2 0 3.3-1 3.3-2.8 0-1.3-.8-2.1-1.7-2.4.6-.3 1.2-1 1.2-2.2C11.5 8.8 10.2 8 8.5 8zm-.2 3.3H4.5v-1.6h3.6c.6 0 1 .3 1 .8s-.4.8-1 .8zm.3 3.3H4.5v-1.7h3.8c.7 0 1.1.3 1.1.9s-.4.8-1 .8zM21.5 12.3c0-2.2-1.5-3.8-3.8-3.8-2.4 0-4 1.7-4 4s1.6 4 4 4c1.8 0 3.2-.9 3.6-2.4h-2c-.2.4-.7.6-1.4.6-1 0-1.6-.5-1.8-1.4h5.3c.1-.3.1-.7.1-1zm-5.4-.6c.2-.9.8-1.4 1.6-1.4s1.4.5 1.5 1.4h-3.1zM15 9h5v1h-5z" />
      </svg>
    ),
  },
  {
    name: 'Dribbble',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 3.5c4 4 6 9 6.5 17M3.5 10c6-1 12 0 16.5 4M5 18c4-5 10-6 16-3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18.3H5.7V9.7h2.6v8.6zM7 8.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm11.3 9.8h-2.6v-4.2c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3 1-.1.2-.1.4-.1.7v4.2H10.4V9.7h2.6v1.1c.3-.5 1-1.3 2.4-1.3 1.7 0 3 1.1 3 3.6v5.2z" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [ref, visible] = useReveal()

  return (
    <section id="contact" className="contact section">
      {/* —— Background —— */}
      <div className="contact-bg">
        <div className="contact-glow" />
        <div className="contact-grid" />
      </div>

      {/* —— Content —— */}
      <div className={`contact-inner reveal${visible ? ' visible' : ''}`} ref={ref}>
        <div className="contact-eyebrow">
          <span className="contact-eyebrow-dot" />
          <span>Let's talk</span>
        </div>

        <h2 className="contact-heading">
          Let's create<br />
          <strong>something extraordinary</strong>
        </h2>

        <p className="contact-sub">
          无论是品牌项目、AI 创意合作还是动态影像制作，<br />
          欢迎与我聊聊你的想法。
        </p>

        <a href="mailto:2309174393@qq.com" className="contact-email">
          2309174393@qq.com
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <div className="contact-socials">
          {socials.map((s) => (
            <a key={s.name} href="#" className="contact-social">
              {s.icon}
              <span>{s.name}</span>
            </a>
          ))}
        </div>
      </div>

      {/* —— Footer —— */}
      <div className="contact-footer">
        <div className="contact-footer-inner">
          <span>© 2026 吴宇 Wu Yu. All rights reserved.</span>
          <span>Designed & built with intention.</span>
          <a href="#hero" className="contact-footer-link">Back to top ↑</a>
        </div>
      </div>
    </section>
  )
}
