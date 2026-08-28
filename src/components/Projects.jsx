import { useState, useRef, useEffect, useCallback, lazy, Suspense } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import PhotoShowcase from './PhotoShowcase.jsx'
const FilmsShowcase = lazy(() => import('./FilmsShowcase.jsx'))
import './Projects.css'

const featuredProjects = [
  {
    num: '01',
    title: '顺韵 APP',
    cat: 'UI/UX 设计',
    year: '2024',
    desc: '顺德文旅服务 App，融合本土美食、醒狮文化、景点打卡与社交分享，打造年轻人探索城市的轻量入口。',
    tags: ['UI 设计', 'UX 研究', '品牌插画'],
    images: [
      '/images/projects/project-01-1.jpg',
      '/images/projects/project-01-2.png',
      '/images/projects/project-01-3.jpg',
    ],
  },
  {
    num: '02',
    title: '智龄学堂',
    cat: 'UI/UX 设计',
    year: '2025',
    desc: '面向银发族的 AI 课程推荐与社区化学习平台，以适老化界面和温暖 IP 降低数字学习门槛。',
    tags: ['适老化设计', 'AI 产品', '情感化 IP'],
    coverPos: 'top',
    images: [
      // 封面第一张为「画板 5@4x(1)」
      '/images/projects/project-02-2.jpg',
      '/images/projects/project-02-1.jpg',
      '/images/projects/project-02-3.jpg',
    ],
  },
  {
    num: '03',
    title: '食蒜 · 小苏 IP',
    cat: '品牌 / IP 设计',
    year: '2025',
    desc: '以山苏为灵感的农产品/茶饮品牌与 IP 形象，涵盖角色设定、表情包与系列包装延展。',
    tags: ['IP 形象', '品牌延展', '包装设计'],
    images: [
      '/images/projects/project-03-1.jpg',
      '/images/projects/project-03-2.jpg',
      '/images/projects/project-03-3.jpg',
    ],
  },
  {
    num: '04',
    title: '一封信的开始',
    cat: '网页 / 互动叙事',
    year: '2024',
    desc: '一个关于青春与告别的网页叙事互动作品，通过地图导航、对话选择与视觉隐喻推进故事。',
    tags: ['网页开发', '互动叙事', '视觉设计'],
    link: {
      href: 'https://owlll0812.github.io/astorygame-web/',
      text: '复制链可开启故事（第一次尝试，内有不足请多包涵）',
    },
    images: ['/images/projects/project-04-1.jpg'],
  },
  {
    num: '05',
    title: '佛山醒狮',
    cat: '网页 / 非遗文化',
    year: '2023',
    desc: '佛山醒狮主题非遗文化网站，从历史渊源、道具纹样到传承人与社会价值进行多维展示。',
    tags: ['网页设计', '非遗文化', '视觉系统'],
    images: ['/images/projects/project-05-1.jpg'],
  },
  {
    num: '06',
    title: '春节 · 迎新',
    cat: 'UI / 节日运营',
    year: '2023',
    desc: '新春主题引导页与运营视觉，以红金配色、生肖插画和福袋元素营造浓厚节日氛围。',
    tags: ['UI 设计', '节日运营', '插画'],
    images: ['/images/projects/project-06-1.jpg'],
  },
  {
    num: '07',
    title: '江南水乡',
    cat: '摄影 / 文创',
    year: '2024',
    desc: '杭州乌镇、西塘与西湖的摄影记录，延展为一套可邮寄的文旅明信片与文创物料。',
    tags: ['摄影', '文创设计', '明信片'],
    images: ['/images/projects/project-07-1.jpg'],
  },
  {
    num: '08',
    title: '情感编码',
    cat: '影像 / AR 物料',
    year: '2024',
    desc: '视频特效与 AR 物料卡片设计，围绕青春情感主题完成分镜、动效与宣发视觉。',
    tags: ['视频特效', 'AR', '动态海报'],
    images: ['/images/projects/project-08-1.jpg'],
  },
]

function ProjectCard({ p, onOpenLightbox }) {
  const images = p.images || []
  const multi = images.length > 1
  const coverPos = p.coverPos || 'center'
  const [active, setActive] = useState(0)
  const timer = useRef(null)

  const go = useCallback(
    (dir) => setActive((i) => (i + dir + images.length) % images.length),
    [images.length],
  )

  useEffect(() => {
    if (!multi) return
    timer.current = setInterval(() => {
      setActive((i) => (i + 1) % images.length)
    }, 4500)
    return () => clearInterval(timer.current)
  }, [multi, images.length])

  const pause = () => clearInterval(timer.current)
  const resume = () => {
    if (!multi) return
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      setActive((i) => (i + 1) % images.length)
    }, 4500)
  }

  return (
    <article className="project-card">
      <div
        className="project-image"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onClick={() => onOpenLightbox(images, active, p.title)}
      >
        {images.map((src, i) => (
          <img
            key={src}
            className={`project-cover${i === active ? ' active' : ''}`}
            src={src}
            alt={`${p.title} ${i + 1}`}
            style={{ objectPosition: coverPos }}
            loading="lazy"
          />
        ))}
        <span className="project-image-num">{p.num}</span>

        {multi && (
          <>
            <button
              type="button"
              className="project-nav project-nav--prev"
              aria-label="上一张"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className="project-nav project-nav--next"
              aria-label="下一张"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="project-dots" onClick={(e) => e.stopPropagation()}>
              {images.map((src, i) => (
                <button
                  type="button"
                  key={src}
                  className={`project-dot${i === active ? ' active' : ''}`}
                  aria-label={`第 ${i + 1} 张`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
          </>
        )}

        <span className="project-zoom" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path
              d="M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span>{p.cat}</span>
          <span className="project-meta-sep" />
          <span>{p.year}</span>
        </div>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-desc">{p.desc}</p>
        {p.link && (
          <a
            className="project-link"
            href={p.link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 4h6v6M20 4l-9 9M19 13v6a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{p.link.text}</span>
          </a>
        )}
        <div className="project-tags">
          {p.tags.map((t) => (
            <span key={t} className="project-tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function Lightbox({ images, index, title, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onPrev, onNext])

  const multi = images.length > 1

  return (
    <div className="lightbox" onClick={onClose}>
      <button type="button" className="lightbox-close" aria-label="关闭" onClick={onClose}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>

      {multi && (
        <button
          type="button"
          className="lightbox-nav lightbox-nav--prev"
          aria-label="上一张"
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      <img
        className="lightbox-img"
        src={images[index]}
        alt={title}
        onClick={(e) => e.stopPropagation()}
      />

      {multi && (
        <button
          type="button"
          className="lightbox-nav lightbox-nav--next"
          aria-label="下一张"
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      <div className="lightbox-counter">
        {title} · {index + 1} / {images.length}
      </div>
    </div>
  )
}

export default function Projects() {
  const [ref, visible] = useReveal()
  const [lb, setLb] = useState(null) // { images, index, title }

  const openLightbox = (images, index, title) => setLb({ images, index, title })
  const closeLightbox = () => setLb(null)
  const lbPrev = () =>
    setLb((s) => s && { ...s, index: (s.index - 1 + s.images.length) % s.images.length })
  const lbNext = () =>
    setLb((s) => s && { ...s, index: (s.index + 1) % s.images.length })

  return (
    <section id="work" className="projects section">
      <div className="projects-inner">
        {/* —— Header —— */}
        <div className={`projects-header reveal${visible ? ' visible' : ''}`} ref={ref}>
          <div>
            <span className="section-label">02 — Selected Work</span>
            <h2 className="projects-heading">
              Featured<br /><em>projects</em>
            </h2>
          </div>
          <p className="projects-desc">
            精选近期项目，涵盖 UI/UX、品牌 IP、网页开发、动态影像与摄影文创。
            悬停可轮播多图，点击查看大图。
          </p>
        </div>

        {/* —— Grid —— */}
        <div className={`projects-grid reveal-stagger${visible ? ' visible' : ''}`}>
          {featuredProjects.map((p) => (
            <ProjectCard key={p.num} p={p} onOpenLightbox={openLightbox} />
          ))}
        </div>

        {/* —— Photography Showcase —— */}
        <PhotoShowcase />

        {/* —— Films Showcase（按需懒加载，含 4 个视频） —— */}
        <Suspense fallback={null}>
          <FilmsShowcase />
        </Suspense>
      </div>

      {lb && (
        <Lightbox
          images={lb.images}
          index={lb.index}
          title={lb.title}
          onClose={closeLightbox}
          onPrev={lbPrev}
          onNext={lbNext}
        />
      )}
    </section>
  )
}
