import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import './FilmsShowcase.css'

// 视频走 Cloudflare R2 外链：构建时由环境变量 VITE_R2_BASE 注入（见 .env.example）。
// 本地预览未配置时，可在根目录 .env.local 写入 VITE_R2_BASE=https://你的bucket公开地址
const R2_BASE = import.meta.env.VITE_R2_BASE || ''
// 未配置外链时（如临时预览）视频源不存在，做静默降级：只展示封面，避免出现坏掉的播放器
const VIDEO_READY = Boolean(R2_BASE)

// 《情感编码》置顶（用户要求排第一）
const films = [
  {
    id: '01',
    file: 'film-02-qingganbianma.mp4',
    type: 'video/mp4',
    poster: '/films/film-02-poster.jpg',
    title: '情感编码',
    meta: '本人作品 · 2023 · 影像随笔',
    desc: '把说不清的情绪编进镜头里，让画面代替语言去解释心动与疏离。',
    accent: '#b3894a',
  },
  {
    id: '02',
    file: 'film-01-tanxiang.mp4',
    type: 'video/mp4',
    poster: '/films/film-01-poster.jpg',
    title: '《探乡》',
    meta: '本人作品 · 2024 · 纪录短片',
    desc: '回到乡村，沿着田埂与灶台去记录一次缓慢的回归。',
    accent: '#c0877c',
  },
  {
    id: '03',
    file: 'film-03-catsea.mp4',
    type: 'video/mp4',
    poster: '/films/film-03-poster.jpg',
    title: '猫，看海！',
    meta: '本人作品 · 2024 · 短片',
    desc: '一只在城市长大的猫，第一次面对一整片蓝色的海。',
    accent: '#7c9a90',
  },
  {
    id: '04',
    file: 'film-04-kecheng-ae.mp4',
    type: 'video/mp4',
    poster: '/films/film-04-poster.jpg',
    title: '课程作业 & AE 合集',
    meta: '本人作品 · 课程作业 · 混剪合集',
    desc: '从课堂练习到 After Effects 动态影像，记录技术学习与视觉探索的阶段性合集。',
    accent: '#9a8aa6',
  },
]

// 海报常驻显示，进入视口且悬停时才挂载 <video> 播放，避免首屏对巨型视频发起请求
function FilmMedia({ file, type, poster }) {
  const [ref, visible] = useReveal(0.05)
  const [hover, setHover] = useState(false)
  const src = `${R2_BASE}/${file}`
  return (
    <div
      ref={ref}
      className="film-card-media"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img className="film-card-poster" src={poster} alt="" loading="lazy" />
      {VIDEO_READY && visible && hover && (
        <video
          className="film-card-video"
          src={src}
          type={type}
          poster={poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      )}
    </div>
  )
}

export default function FilmsShowcase() {
  const [ref, visible] = useReveal()
  const [lightbox, setLightbox] = useState(null)
  const lightboxVideoRef = useRef(null)

  const openLightbox = (idx) => setLightbox(idx)
  const closeLightbox = () => {
    const v = lightboxVideoRef.current
    if (v) v.pause()
    setLightbox(null)
  }

  useEffect(() => {
    if (lightbox === null) return
    const v = lightboxVideoRef.current
    if (v) {
      v.currentTime = 0
      v.play().catch(() => { /* autoplay may be blocked — user can press play */ })
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <div className="films-showcase">
      <div className={`films-header reveal${visible ? ' visible' : ''}`} ref={ref}>
        <span className="films-header-en">FILMS</span>
        <span className="films-header-zh">影像</span>
        <span className="films-header-line" />
      </div>
      <p className={`films-subtitle reveal${visible ? ' visible' : ''}`}>
        静照之外的动态。点开即在站内观看。
      </p>

      <div className={`films-list reveal-stagger${visible ? ' visible' : ''}`}>
        {films.map((film, i) => (
          <article
            key={film.id}
            className={`film-row film-row--${i % 2 === 0 ? 'left' : 'right'}`}
          >
            <div
              className="film-card"
              style={{ '--film-accent': film.accent }}
              onClick={() => openLightbox(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i) } }}
            >
              <FilmMedia file={film.file} type={film.type} poster={film.poster} />
              <div className="film-card-overlay" />
              <span className="film-card-label">FILM {film.id}</span>
              <h4 className="film-card-title">{film.title}</h4>
              <span className="film-card-hint">{VIDEO_READY ? '点击播放' : '视频待接入'}</span>
              <button className="film-card-play" aria-label="播放">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>

            <div className="film-info">
              <div className="film-meta">{film.meta}</div>
              <h3 className="film-title">{film.title}</h3>
              <p className="film-desc">{film.desc}</p>
              <button
                type="button"
                className="film-link"
                onClick={() => openLightbox(i)}
              >
                在站内观看
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>

      {lightbox !== null && (
        <div className="film-lightbox" onClick={closeLightbox}>
          <button className="film-lightbox-close" onClick={closeLightbox} aria-label="关闭">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          <div className="film-lightbox-content" onClick={(e) => e.stopPropagation()}>
            {VIDEO_READY ? (
              <video
                ref={lightboxVideoRef}
                src={`${R2_BASE}/${films[lightbox].file}`}
                poster={films[lightbox].poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
              />
            ) : (
              <div className="film-lightbox-placeholder">
                <img src={films[lightbox].poster} alt={films[lightbox].title} />
                <p>视频源尚未接入，当前先展示封面。</p>
              </div>
            )}
            <div className="film-lightbox-meta">
              <strong>{films[lightbox].title}</strong>
              <span>{films[lightbox].meta}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
