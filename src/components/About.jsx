import { useReveal } from '../hooks/useReveal.js'
import './About.css'

const experience = [
  {
    period: '2026.02 — 2026.06',
    role: '新媒体运营',
    org: '深圳市喜利是文化有限公司',
    location: '深圳',
    bullets: [
      '全平台新媒体矩阵运营：统筹抖音、视频号为主的 2+ 个核心账号的日常运营，结合行业热点与用户需求，独立完成内容选题、文案创作及排版发布，累计输出原创内容 200+ 篇，提升品牌曝光度。',
      '数据驱动运营优化：建立标准化运营数据台账，按日、周、月维度深度分析内容、用户、活动及转化数据，定期输出复盘报告 20+ 份，基于数据反馈优化内容选题与发布节奏，使账号整体流量提升 25%、用户活跃度提升 20%，实现运营效果的持续正向增长。',
    ],
  },
  {
    period: '2024.09 — 2025.06',
    role: '学生助理',
    org: '教师教学发展中心',
    location: '广州',
    bullets: [
      '公众号运营：负责教务处公众号宣发，累计完成 22 条教学通知编辑排版与发布，单条平均阅读量 320、最高 586、累计 7000+，紧急通知 2 小时内完成发布。',
      '内容管理：对接 19 个院系搜集核对全校 400+ 门课程教学内容，完成合规核查与整理归档，材料收集覆盖率 100%。',
      '活动执行：参与校级教师教学能力提升培训会议筹备（规模 50-200 人），保障各环节流程落地。',
    ],
  },
  {
    period: '2022.09 — 2026.06',
    role: '团支书',
    location: '广州',
    bullets: [
      '活动策划：策划"国家安全 · 青春挺膺"主题联合团日活动，覆盖 32 人并回收反馈 32 条，完成活动资料整理归档。',
      '团务管理：处理 14 名团员团籍转入转出，推动团务流程线上化，提升事务办理效率。',
    ],
  },
]

const education = [
  {
    period: '2022.09 — 2026.06',
    role: '本科 · 数字媒体技术',
    desc: '系统学习影视制作、数字媒体技术与视觉传达的交叉领域，专注于影像创作与新媒体内容的全链路生产。',
    courses: [
      '影视-摄录技术',
      '影视项目管理',
      '品牌开发与授权管理',
      '用户界面设计与用户体验',
      '影视鉴赏',
      '音频处理技术',
      '新媒体广告',
      '数字媒体产业前沿',
      '影视-影像制作',
      '网络产品运营与推广',
    ],
    gpa: 'GPA 3.92 · 专业前 6%',
  },
]

const contactInfo = [
  { label: '邮箱',    value: '2309174393@qq.com' },
  { label: '电话',    value: '188 2598 2337' },
  { label: '所在地',  value: '中国 · 广州' },
  { label: '生日',    value: '2004.03' },
]

const videoSkills = [
  { num: '01', title: '前期策划', desc: '脚本 / 分镜 / 视觉风格定义' },
  { num: '02', title: '现场拍摄', desc: '布光 / 构图 / 人物与产品镜头' },
  { num: '03', title: '后期剪辑', desc: '节奏 / 调色 / 动效 / 声音设计' },
]

const honors = [
  { year: '2026', title: '优秀毕业生' },
  { year: '2026', title: '优秀学生奖学金（一等 ×2 · 二等 ×1）' },
  { year: '2025', title: '大学生视觉艺术设计竞赛 · 省级二等奖' },
  { year: '2025', title: '中国国际大学生创新大赛 · 校级优秀奖\n项目获评省级立项' },
  { year: '2024', title: 'ICAD 国际当代青年美术设计大赛 · 金奖' },
  { year: '2024', title: '优秀影视作品参展 · 广州设计周' },
  { year: '2024', title: '优秀学生骨干（×2）' },
  { year: '2022-26', title: '优秀共青团团干部' },
]

export default function About() {
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="about section">
      <div className={`about-card reveal${visible ? ' visible' : ''}`} ref={ref}>
        {/* —— Left: Badge + Contact —— */}
        <div className="about-left">
          <div className="about-badge">
            <div className="about-badge-hole" aria-hidden="true" />
            <div className="about-badge-lanyard" aria-hidden="true" />

            <div className="about-badge-inner">
              <div className="about-badge-header">
                <span className="about-badge-num">2026</span>
                <span className="about-badge-smiley" aria-hidden="true">☺</span>
              </div>

              <div className="about-badge-photo">
                <img src="/avatar.png" alt="个人形象" loading="lazy" />
              </div>

              <div className="about-badge-welcome">
                <span className="about-badge-welcome-en">WELCOME!</span>
                <span className="about-badge-welcome-cn">欢迎加入设计星球</span>
              </div>

              <div className="about-badge-name">
                <strong>吴宇</strong>
                <span>视觉与影像创作者</span>
              </div>

              <div className="about-badge-tags">
                <span>视觉设计</span>
                <span>AI 创作</span>
                <span>视频剪辑</span>
              </div>
            </div>

            <div className="about-badge-barcode" aria-hidden="true">
              ||| ||| | || |||| | ||| || ||| || |||| ||| | || ||||
            </div>
          </div>

          <div className="about-contact-panel">
            {contactInfo.map((c) => (
              <div key={c.label} className="about-contact-item">
                <span className="about-contact-label">{c.label}</span>
                <a href="#" className="about-contact-value">{c.value}</a>
              </div>
            ))}
          </div>

          {/* —— Filming & Editing (under contact panel, left column) —— */}
          <div className="about-video-section">
            <h4 className="about-section-title">
              <span>Filming & Editing</span>
              <span>拍摄与剪辑</span>
            </h4>
            <div className="about-video-grid">
              {videoSkills.map((item) => (
                <div key={item.num} className="about-video-card">
                  <span className="about-video-num">{item.num}</span>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* —— Right: About Content + Experience/Education + Honors + Filming & Editing —— */}
        <div className="about-content">
          <div className="about-content-main">
            <div className="about-header">
              <span className="about-bracket" aria-hidden="true">⌜</span>
              <div>
                <h2 className="about-title">ABOUT ME</h2>
                <p className="about-roles">
                  视觉设计师 · AI 设计师 · 品牌设计师 · 视频剪辑师
                </p>
              </div>
              <span className="about-bracket" aria-hidden="true">⌟</span>
            </div>

            <div className="about-greeting">
              <span className="about-greeting-tag">HI!</span>
              <h3>把日常拍成故事的人</h3>
            </div>

            <div className="about-bio">
              <p>
                我是一名<strong>视觉创作者</strong>，日常在<strong>视觉设计、AI 辅助创作、品牌策略与动态影像</strong>之间穿梭。
                我喜欢用镜头和画面去记录生活、表达想法，把每一帧都做成可被感知的视觉语言。
              </p>
              <p>
                除了平面与品牌设计，我也是一名<strong>视频剪辑师</strong>。
                我独立完成脚本分镜、现场拍摄、节奏剪辑与调色包装，
                擅长用影像讲述故事，让静态视觉在时间与声音中流动起来。
              </p>
            </div>

            {/* —— Education + Experience side by side (Education left / Experience right) —— */}
            <div className="about-experience-edu-row">
              <div className="about-experience-left-col">
                <div className="about-education">
                  <h4 className="about-section-title">
                    <span>Education</span>
                    <span>教育背景</span>
                  </h4>
                  <div className="about-timeline">
                    {education.map((item, idx) => (
                      <div key={idx} className="about-timeline-item about-timeline-item--edu">
                        <div className="about-timeline-dot" aria-hidden="true" />
                        <div className="about-timeline-main">
                          <div className="about-timeline-meta">
                            <div className="about-timeline-meta-left">
                              <strong>{item.role}</strong>
                              {item.org && <span className="about-timeline-org">{item.org}</span>}
                            </div>
                            <span className="about-timeline-period">{item.period}</span>
                          </div>
                          <p>{item.desc}</p>
                          {item.gpa && (
                            <div className="about-edu-gpa">
                              <span className="about-edu-gpa-label">在校成绩</span>
                              <span className="about-edu-gpa-value">{item.gpa}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {education[0]?.courses && (
                    <div className="about-edu-courses">
                      <span className="about-edu-courses-label">主修课程</span>
                      <div className="about-edu-courses-list">
                        {education[0].courses.map((c, i) => (
                          <span key={i} className="about-edu-course-tag">{c}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* —— Honors under Education, same left column —— */}
                <div className="about-honors-section">
                  <h4 className="about-section-title">
                    <span>Honors</span>
                    <span>荣誉与认证</span>
                  </h4>
                  <div className="about-honor-grid">
                    {honors.map((item, idx) => (
                      <div key={idx} className="about-honor-item">
                        <span className="about-honor-year">{item.year}</span>
                        <span className="about-honor-title">{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              <div className="about-experience">
                <h4 className="about-section-title">
                  <span>Experience</span>
                  <span>工作经历</span>
                </h4>
                <div className="about-timeline">
                  {experience.map((item, idx) => (
                    <div key={idx} className="about-timeline-item">
                      <div className="about-timeline-dot" aria-hidden="true" />
                      <div className="about-timeline-main">
                        <div className="about-timeline-meta">
                          <div className="about-timeline-meta-left">
                            <strong>{item.role}</strong>
                            {item.org && <span className="about-timeline-org">{item.org}{item.location ? ` · ${item.location}` : ''}</span>}
                          </div>
                          <span className="about-timeline-period">{item.period}</span>
                        </div>
                        {item.bullets ? (
                          <ul className="about-timeline-bullets">
                            {item.bullets.map((line, i) => {
                              const colonIdx = line.indexOf('：')
                              if (colonIdx > 0 && colonIdx < 14) {
                                const title = line.slice(0, colonIdx)
                                const rest = line.slice(colonIdx + 1)
                                return (
                                  <li key={i}>
                                    <strong>{title}：</strong>{rest}
                                  </li>
                                )
                              }
                              return <li key={i}>{line}</li>
                            })}
                          </ul>
                        ) : (
                          <p>{item.desc}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
