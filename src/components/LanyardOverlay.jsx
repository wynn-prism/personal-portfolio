import { useEffect, useState, useRef, useCallback, lazy, Suspense } from 'react'
import './LanyardOverlay.css'
import ErrorBoundary from './ErrorBoundary.jsx'

const LanyardScene = lazy(() => import('./LanyardScene.jsx'))

export default function LanyardOverlay({ open, onClose }) {
  const [dragging, setDragging] = useState(false)
  const draggingRef = useRef(false)

  const handleDragChange = useCallback((v) => {
    draggingRef.current = v
    setDragging(v)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    // 用户滚动浏览时自动关闭（拖拽中不触发）
    const onWheel = () => {
      if (!draggingRef.current) onClose()
    }
    const onTouchMove = () => {
      if (!draggingRef.current) onClose()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className={`lanyard-overlay${dragging ? ' dragging' : ''}`}>
      <ErrorBoundary
        onError={(err) => console.error('Lanyard 3D 场景渲染失败：', err)}
        fallback={
          <div className="lanyard-fallback">
            <img src="/images/lanyard-front.png?v=2" alt="工牌" />
            <p>3D 视图暂时无法加载，已为你保留静态工牌</p>
            <button type="button" className="lanyard-fallback-close" onClick={onClose}>
              关闭
            </button>
          </div>
        }
      >
        <Suspense fallback={
          <div className="lanyard-loading">
            <span className="lanyard-loading-dot" />
            <span>加载 3D 场景中...</span>
          </div>
        }>
          <LanyardScene onDragChange={handleDragChange} />
        </Suspense>
      </ErrorBoundary>
      <div className="lanyard-hint">
        拖拽卡片甩动 · 点击卡片翻面 · 滚动浏览自动关闭
      </div>
    </div>
  )
}
