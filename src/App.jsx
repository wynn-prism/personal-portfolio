import { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Advantages from './components/Advantages.jsx'
import Contact from './components/Contact.jsx'
import LanyardOverlay from './components/LanyardOverlay.jsx'

export default function App() {
  const [lanyardOpen, setLanyardOpen] = useState(false)
  const progressRef = useRef(null)

  // 滚动进度条：用 rAF 节流 + 直接写 DOM，避免每次滚动触发整树重渲染
  useEffect(() => {
    let ticking = false
    const update = () => {
      const st = window.scrollY
      const dh = document.documentElement.scrollHeight - window.innerHeight
      const p = dh > 0 ? Math.min(st / dh, 1) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`
      ticking = false
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress" ref={progressRef} />
      <Navbar
        lanyardOpen={lanyardOpen}
        onToggleLanyard={() => setLanyardOpen(open => !open)}
      />
      <main>
        <Hero />
        <About />
        <Projects />
        <Advantages />
        <Contact />
      </main>
      <LanyardOverlay open={lanyardOpen} onClose={() => setLanyardOpen(false)} />
    </>
  )
}
