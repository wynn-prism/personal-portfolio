import { useState, useRef } from 'react'
import { useReveal } from '../hooks/useReveal.js'
import './PhotoShowcase.css'

const photos = [
  {
    id: '01',
    src: '/images/photographs/photo-01.jpg',
    title: '色谱长廊',
    desc: '连续拱门将视线引向远方，粉红、橙与蓝绿在墙面层层递进，像一首关于色彩节奏的视觉诗。',
  },
  {
    id: '02',
    src: '/images/photographs/photo-02.jpg',
    title: '蓝绿之间',
    desc: '一面深蓝，一面青绿，几何浮雕在转角处形成明暗对话，空间被色彩切割成两个情绪面。',
  },
  {
    id: '03',
    src: '/images/photographs/photo-03.jpg',
    title: '色块对话',
    desc: '橙色与粉红并置，浮雕方块像被排列过的情绪样本，在墙面上完成一次克制的色彩叙事。',
  },
  {
    id: '04',
    src: '/images/photographs/photo-04.jpg',
    title: '橱窗剧场',
    desc: '红色拱门如同画框，将三组橱窗收进同一幕场景里，灯光与产品成为被观看的微小角色。',
  },
  {
    id: '05',
    src: '/images/photographs/photo-05.jpg',
    title: '深蓝独白',
    desc: '低饱和的蓝色包裹着人物轮廓，水晶球成为画面中唯一的光源，营造出安静而神秘的私人剧场。',
  },
  {
    id: '06',
    src: '/images/photographs/photo-06.jpg',
    title: '倒影之间',
    desc: '水晶球折射出手掌与面容，上下两个世界在球体中短暂相遇，像一场关于自我凝视的隐喻。',
  },
  {
    id: '07',
    src: '/images/photographs/photo-07.jpg',
    title: '玻璃帷幕',
    desc: '前景的模糊镜面切割出人物的侧影，多层空间叠加，让观者的视线在虚实之间不断穿梭。',
  },
  {
    id: '08',
    src: '/images/photographs/photo-08.jpg',
    title: '呼吸的球体',
    desc: '手指轻托透明球体，蓝色背景中的微光被玻璃放大，人物与器物共同构成一首缓慢的静物诗。',
  },
  {
    id: '09',
    src: '/images/photographs/photo-09.jpg',
    title: '来电时刻',
    desc: '手机屏幕的微光映在速写本上，铅笔线条与数字界面并置，记录创作被打断又继续的日常瞬间。',
  },
  {
    id: '10',
    src: '/images/photographs/photo-10.jpg',
    title: '持物的手',
    desc: '黑色绒面高跟鞋被手指轻轻提起，背景的深蓝与丝绒的哑光质地共同编织出一种克制的优雅。',
  },
  {
    id: '11',
    src: '/images/photographs/photo-11.jpg',
    title: '向上伸展',
    desc: '双臂托举水晶球的动作打破画面的静止，身体曲线与球体弧线形成一组向上的动势。',
  },
  {
    id: '12',
    src: '/images/photographs/photo-12.jpg',
    title: '折扇之后',
    desc: '半开的折扇遮住一半面容，只留下眼神与光影，东方元素与现代妆造在蓝色背景下轻声对话。',
  },
  {
    id: '13',
    src: '/images/photographs/photo-13.jpg',
    title: '屏幕前的她',
    desc: '笔记本电脑的冷光照亮人物侧脸，手托下巴的姿态让画面多了一分沉思与内省的气息。',
  },
  {
    id: '14',
    src: '/images/photographs/photo-14.jpg',
    title: '水乡行舟',
    desc: '乌篷船在狭窄水道中缓缓前行，两岸斑驳的白墙与浓荫构成一幅流动的江南日常。',
  },
  {
    id: '15',
    src: '/images/photographs/photo-15.jpg',
    title: '桥下人潮',
    desc: '青石桥上游人驻足，桥下船影交错，绿意从两岸倾泻而下，像被时间放慢的盛夏。',
  },
  {
    id: '16',
    src: '/images/photographs/photo-16.jpg',
    title: '柳岸泊舟',
    desc: '垂柳把水面染成浓绿，一艘旧木船停在岸边，等待下一段不紧不慢的航程。',
  },
  {
    id: '17',
    src: '/images/photographs/photo-17.jpg',
    title: '湖心亭',
    desc: '薄雾中的重檐亭阁立于荷叶之上，远山淡成一层水墨，天地忽然安静下来。',
  },
  {
    id: '18',
    src: '/images/photographs/photo-18.jpg',
    title: '荷间画舫',
    desc: '金色飞檐的画舫从荷叶深处驶出，传统形制与自然绿意相互映衬，庄重又不失生气。',
  },
  {
    id: '19',
    src: '/images/photographs/photo-19.jpg',
    title: '叶上珠',
    desc: '一滴雨水悬在荷叶中央，叶脉像放射的光线，把寻常的绿意放大成微型宇宙。',
  },
  {
    id: '20',
    src: '/images/photographs/photo-20.jpg',
    title: '接天莲叶',
    desc: '成片的荷叶铺满水面，粉白的荷花点缀其间，是夏日里最慷慨的绿色叙事。',
  },
  {
    id: '21',
    src: '/images/photographs/photo-21.jpg',
    title: '雨落荷塘',
    desc: '雨滴在水面敲出细密的涟漪，枯卷与鲜绿并置，让画面多了一份时序交替的温柔。',
  },
  {
    id: '22',
    src: '/images/photographs/photo-22.jpg',
    title: '荷心',
    desc: '破损的荷叶承住一滴水银般的光，残缺与完整在同一帧里达成和解。',
  },
  {
    id: '23',
    src: '/images/photographs/photo-23.jpg',
    title: '绿皮驾驶舱',
    desc: '斑驳的绿色铁皮、磨损的座椅与裸露的管线，记录下一台老拖拉机仍在服役的尊严。',
  },
  {
    id: '24',
    src: '/images/photographs/photo-24.jpg',
    title: '烟火厨房',
    desc: '锅碗瓢盆堆叠在老旧的灶台前，墙面与时间一同剥落，却盛满了最真实的烟火气。',
  },
  {
    id: '25',
    src: '/images/photographs/photo-25.jpg',
    title: '柴堆',
    desc: '墙角整齐码放的木柴，截面露出深浅不一的年轮，像被切割的时光切片。',
  },
  {
    id: '26',
    src: '/images/photographs/photo-26.jpg',
    title: '灶火',
    desc: '黑暗中的炉火把木柴烧成透亮的橙红，热量与光芒从旧炉膛里奔涌而出。',
  },
  {
    id: '27',
    src: '/images/photographs/photo-27.jpg',
    title: '乡间灶台',
    desc: '白瓷碗碟与家常菜肴围绕黑色铁锅，简陋的厨房里藏着最踏实的餐桌仪式。',
  },
  {
    id: '28',
    src: '/images/photographs/photo-28.jpg',
    title: '小卖部之夜',
    desc: '货架上堆满五颜六色的塑料袋，老式电视机播放着动画片，混杂出一种市井童话感。',
  },
]

export default function PhotoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const [ref, visible] = useReveal()
  const thumbsRef = useRef(null)

  const active = photos[activeIndex]

  const openLightbox = () => setLightbox(activeIndex)
  const closeLightbox = () => setLightbox(null)
  const prev = (e) => {
    e.stopPropagation()
    const idx = (lightbox + photos.length - 1) % photos.length
    setLightbox(idx)
    setActiveIndex(idx)
  }
  const next = (e) => {
    e.stopPropagation()
    const idx = (lightbox + 1) % photos.length
    setLightbox(idx)
    setActiveIndex(idx)
  }

  const selectThumb = (idx) => {
    setActiveIndex(idx)
    const thumb = thumbsRef.current?.children[idx]
    if (thumb) {
      thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  return (
    <div className="photo-showcase">
      <div className={`photo-header reveal${visible ? ' visible' : ''}`} ref={ref}>
        <span className="photo-header-en">PHOTOGRAPHS</span>
        <span className="photo-header-zh">摄影</span>
        <span className="photo-header-line" />
      </div>

      <div className={`photo-main reveal${visible ? ' visible' : ''}`}>
        <div
          className="photo-main-image"
          onClick={openLightbox}
        >
          <img
            key={active.src}
            src={active.src}
            alt={active.title}
          />
          <span className="photo-image-caption">{active.title}</span>
          <span className="photo-image-hint">点击放大</span>
        </div>

        <div className="photo-main-content">
          <div className="photo-label">
            <span className="photo-label-dash" />
            近期拍摄
          </div>
          <div className="photo-meta">COLOR · SPACE · GEOMETRY · GMT+8</div>
          <h3 className="photo-title">{active.title}</h3>
          <p className="photo-desc">{active.desc}</p>
          <div className="photo-info">
            <span>2024 系列</span>
            <span className="photo-info-dot" />
            <span>建筑空间</span>
            <span className="photo-info-dot" />
            <span>色彩构图</span>
          </div>
          <a href="#work" className="photo-link">
            查看全部作品
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div className={`photo-thumbs reveal-stagger${visible ? ' visible' : ''}`} ref={thumbsRef}>
        {photos.map((p, idx) => (
          <button
            key={p.id}
            className={`photo-thumb${idx === activeIndex ? ' active' : ''}`}
            onClick={() => selectThumb(idx)}
            aria-label={`查看 ${p.title}`}
          >
            <img src={p.src} alt={p.title} loading="lazy" />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div className="photo-lightbox" onClick={closeLightbox}>
          <button className="photo-lightbox-close" onClick={closeLightbox} aria-label="关闭">
            ×
          </button>
          <button className="photo-lightbox-nav photo-lightbox-prev" onClick={prev} aria-label="上一张">
            ‹
          </button>
          <button className="photo-lightbox-nav photo-lightbox-next" onClick={next} aria-label="下一张">
            ›
          </button>
          <div className="photo-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={photos[lightbox].src} alt={photos[lightbox].title} />
            <div className="photo-lightbox-title">{photos[lightbox].title}</div>
          </div>
        </div>
      )}
    </div>
  )
}
