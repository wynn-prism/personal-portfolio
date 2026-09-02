import { useRef, useState, useEffect } from 'react'
import './Hero.css'

export default function Hero() {
  const titleRef = useRef(null)
  const heroRef = useRef(null)
  const parallaxRef = useRef(null)   // 头像整体：磁吸视差 + 轻微 3D 倾斜
  const glowWrapRef = useRef(null)   // 内层光晕：反向视差，制造纵深
  const photoRef = useRef(null)      // 头像照片：更细微的层差
  const canvasRef = useRef(null)     // 光环粒子
  const [titleMouse, setTitleMouse] = useState({ x: 0, y: 0 })
  const [titleHover, setTitleHover] = useState(false)
  const [titleDims, setTitleDims] = useState({ w: 1, h: 1 })

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    const update = () => {
      const r = el.getBoundingClientRect()
      setTitleDims({ w: r.width, h: r.height })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const handleTitleMove = (e) => {
    const el = titleRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setTitleMouse({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  // 全局指针目标（归一化到 hero 中心 -0.5 ~ 0.5）
  const pointer = useRef({ x: 0, y: 0, active: false, cx: null, cy: null })
  const smooth = useRef({ x: 0, y: 0 })

  const handleHeroMove = (e) => {
    const r = heroRef.current?.getBoundingClientRect()
    if (!r) return
    pointer.current.x = (e.clientX - r.left) / r.width - 0.5
    pointer.current.y = (e.clientY - r.top) / r.height - 0.5
    pointer.current.active = true
    pointer.current.cx = e.clientX
    pointer.current.cy = e.clientY
  }
  const handleHeroLeave = () => {
    pointer.current.active = false
  }

  // 磁吸视差 + 光环粒子主循环
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles = []
    let raf

    const setupParticles = () => {
      if (!canvas || !ctx) return
      const rect = canvas.getBoundingClientRect()
      canvas.width = Math.max(1, rect.width * dpr)
      canvas.height = Math.max(1, rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const base = Math.min(rect.width, rect.height)
      const count = window.innerWidth < 640 ? 240 : 528
      particles = Array.from({ length: count }, (_, i) => ({
        angle: (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.18,
        radius: base * (0.34 + Math.random() * 0.18),
        speed: 0.0006 + Math.random() * 0.0011,
        dir: Math.random() > 0.5 ? 1 : -1,
        size: 0.7 + Math.pow(Math.random(), 2.2) * 4.6,
        phase: Math.random() * Math.PI * 2,
        tint: Math.random(),
        x: rect.width / 2,
        y: rect.height / 2,
      }))
    }

    if (!reduce && canvas && ctx) setupParticles()

    const onResize = () => { if (!reduce) setupParticles() }
    window.addEventListener('resize', onResize)
    let io

    if (!reduce) {
      const loop = () => {
        const tx = pointer.current.active ? pointer.current.x : 0
        const ty = pointer.current.active ? pointer.current.y : 0
        smooth.current.x += (tx - smooth.current.x) * 0.06
        smooth.current.y += (ty - smooth.current.y) * 0.06
        const px = smooth.current.x
        const py = smooth.current.y

        if (parallaxRef.current) {
          const tx2 = px * 38
          const ty2 = py * 38
          const rotY = px * 9
          const rotX = -py * 9
          parallaxRef.current.style.transform =
            `translate3d(${tx2}px, ${ty2}px, 0) rotateX(${rotX}deg) rotateY(${rotY}deg)`
        }
        if (glowWrapRef.current) {
          glowWrapRef.current.style.transform =
            `translate3d(${px * -18}px, ${py * -18}px, 0) scale(1.05)`
        }
        if (photoRef.current) {
          photoRef.current.style.transform =
            `translate3d(${px * 12}px, ${py * 12}px, 0)`
        }

        if (canvas && ctx && particles.length) {
          const rect = canvas.getBoundingClientRect()
          ctx.clearRect(0, 0, rect.width, rect.height)
          const cx = rect.width / 2
          const cy = rect.height / 2
          const mcx = pointer.current.cx != null ? pointer.current.cx - rect.left : -9999
          const mcy = pointer.current.cy != null ? pointer.current.cy - rect.top : -9999
          const t = performance.now()
          const R = 132
          for (const p of particles) {
            p.angle += p.speed * p.dir
            const bob = Math.sin(t * 0.001 + p.phase) * 6
            let bx = cx + Math.cos(p.angle) * (p.radius + bob)
            let by = cy + Math.sin(p.angle) * (p.radius + bob)
            const dx = bx - mcx
            const dy = by - mcy
            const dist = Math.hypot(dx, dy)
            let lit = 0
            if (dist < R && dist > 0.01) {
              lit = 1 - dist / R
              const force = lit * 50
              bx += (dx / dist) * force
              by += (dy / dist) * force
            }
            p.x += (bx - p.x) * 0.15
            p.y += (by - p.y) * 0.15
            const a = (0.42 + 0.5 * lit).toFixed(3)
            const col = p.tint < 0.5
              ? `rgba(192, 135, 124, ${a})`
              : `rgba(179, 137, 74, ${a})`
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size + lit * 1.2, 0, Math.PI * 2)
            ctx.fillStyle = col
            ctx.fill()
          }
        }
        raf = requestAnimationFrame(loop)
      }
      const startLoop = () => { if (!raf) raf = requestAnimationFrame(loop) }
      const stopLoop = () => { if (raf) { cancelAnimationFrame(raf); raf = null } }
      // 离开视口时暂停动画，避免滚动到下方时仍空跑 rAF 占用 CPU/GPU
      io = new IntersectionObserver(
        ([entry]) => { entry.isIntersecting ? startLoop() : stopLoop() },
        { threshold: 0 },
      )
      if (heroRef.current) io.observe(heroRef.current)
      startLoop()
    }

    return () => {
      if (raf) cancelAnimationFrame(raf)
      if (io) io.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const normalizeX = (titleDims.w / 2 - titleMouse.x) / titleDims.w
  const normalizeY = (titleDims.h / 2 - titleMouse.y) / titleDims.h
  const rotateX = titleHover ? normalizeY * 6 : 0
  const rotateY = titleHover ? -normalizeX * 8 : 0
  const translateX = titleHover ? normalizeX * -10 : 0
  const translateY = titleHover ? normalizeY * -10 : 0

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero"
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
    >
      {/* —— Animated background —— */}
      <div className="hero-bg">
        <div className="hero-orb hero-orb--1" />
        <div className="hero-orb hero-orb--2" />
        <div className="hero-orb hero-orb--3" />
        <div className="hero-orb hero-orb--4" />
        <div className="hero-grid" />
        <div className="hero-vignette" />
        <div className="hero-grain" />
      </div>

      {/* —— SVG filters for avatar edge stroke —— */}
      <svg className="hero-svg-filters" aria-hidden="true">
        <defs>
          <filter id="avatar-edge-glow" x="-50%" y="-50%" width="200%" height="200%">
            {/* Inner clean rose stroke */}
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="dilated" />
            <feComposite in="dilated" in2="SourceAlpha" operator="out" result="outline" />
            <feFlood floodColor="#c0877c" floodOpacity="0.9" result="color1" />
            <feComposite in="color1" in2="outline" operator="in" result="stroke1" />

            {/* Outer soft pink stroke */}
            <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="dilated2" />
            <feComposite in="dilated2" in2="SourceAlpha" operator="out" result="outline2" />
            <feFlood floodColor="#e2bab4" floodOpacity="0.8" result="color2" />
            <feComposite in="color2" in2="outline2" operator="in" result="stroke2" />
            <feGaussianBlur in="stroke2" stdDeviation="1.5" result="stroke2-blur" />

            {/* Soft warm glow */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="8" result="alpha-blur" />
            <feFlood floodColor="#d8a8a0" floodOpacity="0.6" result="color3" />
            <feComposite in="color3" in2="alpha-blur" operator="in" result="glow" />
            <feGaussianBlur in="glow" stdDeviation="10" result="glow-blur" />

            <feMerge>
              <feMergeNode in="glow-blur" />
              <feMergeNode in="stroke2-blur" />
              <feMergeNode in="stroke1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* —— Content —— */}
      <div className="hero-content">
        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              <span>作品集 / 2026</span>
              <span className="hero-eyebrow-sep" />
              <span>视觉 · AI · 品牌 · 动态</span>
            </div>

            <h1
              ref={titleRef}
              className="hero-title hero-title--interactive"
              onMouseMove={handleTitleMove}
              onMouseEnter={() => setTitleHover(true)}
              onMouseLeave={() => setTitleHover(false)}
              style={{
                transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${translateX}px, ${translateY}px, 0)`,
              }}
            >
              <span className="hero-title-line hero-title-line--small">视觉与影像创作者</span>
              <span className="hero-title-line hero-title-line--lead">
                <span className="hero-title-word">把想法，变成可被感知的品牌语言</span>
                <span
                  className="hero-title-glow"
                  style={{
                    left: titleMouse.x,
                    top: titleMouse.y,
                    opacity: titleHover ? 1 : 0,
                  }}
                />
              </span>
            </h1>

            <p className="hero-subtitle">
              我专注于品牌视觉、动态影像与 AI 辅助创作，也做视频剪辑——
              从脚本分镜、现场拍摄到节奏剪辑与调色包装，让设计不只是好看，
              更能被记住。
            </p>

            <div className="hero-actions">
              <a href="#work" className="hero-btn hero-btn--primary">
                查看项目
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#about" className="hero-btn hero-btn--ghost">
                关于我
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-avatar">
              <canvas className="hero-avatar-particles" ref={canvasRef} aria-hidden="true" />
              <div className="hero-avatar-glow-wrap" ref={glowWrapRef}>
                <div className="hero-avatar-glow" aria-hidden="true" />
              </div>
              <div className="hero-avatar-parallax" ref={parallaxRef}>
                <div className="hero-avatar-image" ref={photoRef}>
                  <img className="hero-avatar-img" src="/avatar.png" alt="个人形象" fetchpriority="high" decoding="async" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* —— Scroll cue —— */}
      <div className="hero-scroll">
        <span>向下滚动</span>
        <div className="hero-scroll-line" />
      </div>

      {/* —— Side info —— */}
      <div className="hero-side">
        <strong>中国 · 广州</strong><br />
        可接项目
      </div>
    </section>
  )
}
