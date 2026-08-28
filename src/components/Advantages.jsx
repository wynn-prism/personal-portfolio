import { useReveal } from '../hooks/useReveal.js'
import './Advantages.css'

const skills = [
  {
    num: '01',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M7 6v12M17 6v12M7 10h10M7 14h10" strokeLinecap="round" />
        <path d="M10 3h4M10 21h4" strokeLinecap="round" />
      </svg>
    ),
    title: '剪映',
    titleEn: 'CapCut',
    desc: '短视频剪辑与包装，从节奏切分、字幕动效到调色输出，快速完成社媒与Vlog内容。',
  },
  {
    num: '02',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M12 4v16M4 12h16" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: 'After Effects',
    titleEn: '动态影像',
    desc: 'MG 动画、视觉特效与品牌动态图形，让静态视觉在时间与声音中流动起来。',
  },
  {
    num: '03',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 20h18L15 8l-3 7-3-7L3 20z" strokeLinejoin="round" />
        <path d="M9 3l3 5 3-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Illustrator',
    titleEn: '矢量图形',
    desc: '品牌标志、字体设计与矢量插画，构建可延展、高精度的图形资产。',
  },
  {
    num: '04',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 12h18" />
        <path d="M12 3v18" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
    title: 'Photoshop',
    titleEn: '图像精修',
    desc: '照片精修、图像合成与视觉氛围塑造，让每一帧画面都经得起放大审视。',
  },
  {
    num: '05',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12c2-4 5-6 8-6s6 2 8 6c-2 4-5 6-8 6s-6-2-8-6z" />
        <path d="M12 6v12" />
        <path d="M6 9l12 6M6 15l12-6" />
      </svg>
    ),
    title: 'Cubase',
    titleEn: '音频制作',
    desc: '人声剪辑、配乐编排与混音处理，为影像内容提供完整的听觉体验。',
  },
  {
    num: '06',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="8" height="8" rx="2" />
        <rect x="13" y="3" width="8" height="8" rx="2" />
        <rect x="3" y="13" width="8" height="8" rx="2" />
        <rect x="13" y="13" width="8" height="8" rx="2" />
      </svg>
    ),
    title: 'Figma',
    titleEn: '界面原型',
    desc: '从低保真线框到高保真交互原型，构建可协作、可落地的界面与组件系统。',
  },
]

export default function Advantages() {
  const [ref, visible] = useReveal()

  return (
    <section id="skills" className="advantages section">
      <div className="advantages-inner">
        {/* —— Header —— */}
        <div className={`advantages-header reveal${visible ? ' visible' : ''}`} ref={ref}>
          <span className="section-label">03 — Tool Skills</span>
          <h2 className="advantages-heading">
            What I <em>do best</em>
          </h2>
          <p className="advantages-desc">
            熟练掌握剪辑、动效、设计与原型工具，让创意从想法到成片的每个环节都保持流畅与高级。
          </p>
        </div>

        {/* —— Grid —— */}
        <div className={`advantages-grid reveal-stagger${visible ? ' visible' : ''}`}>
          {skills.map((s) => (
            <div key={s.num} className="adv-card">
              <span className="adv-card-num">{s.num}</span>
              <div className="adv-card-icon">{s.icon}</div>
              <h3 className="adv-card-title">
                {s.title}
                <span className="adv-card-title-en">{s.titleEn}</span>
              </h3>
              <p className="adv-card-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
