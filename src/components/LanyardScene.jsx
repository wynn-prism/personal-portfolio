import { useRef, useMemo, useState, useEffect, useCallback } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import './LanyardOverlay.css'

const N = 18                 // 挂绳段数
const SEG_LEN = 0.105        // 单段长度
const CARD_W = 1.9
const CARD_H = 2.85
const GRAVITY = -16          // 重力加速度
const DAMP = 0.995
const ITER = 8               // 约束迭代
const ANCHOR = new THREE.Vector3(0, 6.35, 0)

function solveDistance(a, b, dist) {
  const diff = new THREE.Vector3().subVectors(b, a)
  const d = diff.length()
  if (d === 0) return
  const correction = diff.multiplyScalar((d - dist) / d * 0.5)
  a.add(correction)
  b.sub(correction)
}

function LanyardCard({ onDragChange }) {
  const { camera, size } = useThree()

  // 加载正反面贴图
  const [frontTex, backTex] = useLoader(THREE.TextureLoader, [
    '/images/lanyard-front.png?v=2',
    '/images/lanyard-back.png?v=2'
  ])
  frontTex.colorSpace = THREE.SRGBColorSpace
  backTex.colorSpace = THREE.SRGBColorSpace

  // 物理点：P[0..N] 是挂绳，B 是卡片底部；P[N] 即卡片顶部
  const { pos, prev, B } = useMemo(() => {
    const pos = []
    const prev = []
    for (let i = 0; i <= N; i++) {
      pos.push(new THREE.Vector3(
        ANCHOR.x + (Math.random() - 0.5) * 0.04,
        ANCHOR.y - i * SEG_LEN,
        ANCHOR.z + (Math.random() - 0.5) * 0.04
      ))
      prev.push(pos[i].clone())
    }
    const B = new THREE.Vector3(pos[N].x, pos[N].y - CARD_H, pos[N].z)
    const prevB = B.clone()
    return { pos, prev, B: { now: B, prev: prevB } }
  }, [])

  // 交互状态
  const mouse = useRef(new THREE.Vector2())
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef(false)
  const grabOffset = useRef(new THREE.Vector3())
  const dragStartMouse = useRef(new THREE.Vector2())
  const movedDuringDrag = useRef(false)
  const flipTarget = useRef(0)
  const flipCurrent = useRef(0)
  const cardGroup = useRef()
  const ropeMesh = useRef()
  const raycaster = useRef(new THREE.Raycaster())
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), [])

  // 挂绳 TubeGeometry
  const ropeMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: 0x4a423a,
    roughness: 0.65,
    metalness: 0.15,
  }), [])

  const frontMat = useMemo(() => new THREE.MeshBasicMaterial({
    map: frontTex,
    transparent: false,
    alphaTest: 0.05,
    side: THREE.FrontSide,
  }), [frontTex])

  const backMat = useMemo(() => new THREE.MeshBasicMaterial({
    map: backTex,
    transparent: false,
    alphaTest: 0.05,
    side: THREE.FrontSide,
  }), [backTex])

  const cardGeo = useMemo(() => new THREE.PlaneGeometry(CARD_W, CARD_H), [])

  // 鼠标/触控在窗口层面监听，实现拖拽甩动
  const onPointerMove = useCallback((e) => {
    const x = (e.clientX / size.width) * 2 - 1
    const y = -(e.clientY / size.height) * 2 + 1
    mouse.current.set(x, y)

    if (dragRef.current) {
      const dx = e.clientX - dragStartMouse.current.x
      const dy = e.clientY - dragStartMouse.current.y
      if (Math.hypot(dx, dy) > 6) movedDuringDrag.current = true
    }
  }, [size])

  const onPointerUp = useCallback(() => {
    if (!dragRef.current) return
    setDragging(false)
    dragRef.current = false
    onDragChange?.(false)
    if (!movedDuringDrag.current) {
      // 轻点则翻面
      flipTarget.current += Math.PI
    }
  }, [onDragChange])

  useEffect(() => {
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [onPointerMove, onPointerUp])

  // 点击卡片开始拖拽
  const handlePointerDown = useCallback((e) => {
    e.stopPropagation()
    const center = new THREE.Vector3().addVectors(pos[N], B.now).multiplyScalar(0.5)
    grabOffset.current.subVectors(center, e.point)
    dragStartMouse.current.set(e.clientX, e.clientY)
    movedDuringDrag.current = false
    setDragging(true)
    dragRef.current = true
    onDragChange?.(true)
  }, [pos, B, onDragChange])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05) // 防止卡顿时物理爆炸
    const subSteps = 3
    const sdt = dt / subSteps

    // 相机轻微跟随鼠标视差
    const targetCamX = mouse.current.x * 0.6
    const targetCamY = 4 + mouse.current.y * 0.4
    camera.position.x += (targetCamX - camera.position.x) * 0.04
    camera.position.y += (targetCamY - camera.position.y) * 0.04
    camera.lookAt(0, 3.4, 0)

    for (let s = 0; s < subSteps; s++) {
      // Verlet 积分
      for (let i = 1; i <= N; i++) {
        const v = new THREE.Vector3().subVectors(pos[i], prev[i]).multiplyScalar(DAMP)
        prev[i].copy(pos[i])
        pos[i].add(v)
        pos[i].y += GRAVITY * sdt * sdt
      }
      {
        const v = new THREE.Vector3().subVectors(B.now, B.prev).multiplyScalar(DAMP)
        B.prev.copy(B.now)
        B.now.add(v)
        B.now.y += GRAVITY * sdt * sdt
      }

      // 微风扰动（仅非拖拽时更自然）
      const t = state.clock.elapsedTime
      if (!dragRef.current) {
        for (let i = 1; i <= N; i++) {
          pos[i].x += Math.sin(t * 1.1 + i * 0.35) * 0.00035
          pos[i].z += Math.cos(t * 0.7 + i * 0.25) * 0.00018
        }
      }

      // 拖拽时，直接把卡片（顶部+底部）拉到鼠标射线平面
      if (dragRef.current) {
        raycaster.current.setFromCamera(mouse.current, camera)
        const hit = new THREE.Vector3()
        if (raycaster.current.ray.intersectPlane(plane, hit)) {
          const targetCenter = new THREE.Vector3().addVectors(hit, grabOffset.current)
          const axis = new THREE.Vector3().subVectors(pos[N], B.now).normalize()
          // 如果卡片长度接近 0，给一个默认方向
          if (axis.lengthSq() < 0.001) axis.set(0, 1, 0)
          const half = axis.multiplyScalar(CARD_H / 2)
          pos[N].copy(targetCenter).add(half)
          B.now.copy(targetCenter).sub(half)
        }
      }

      // 约束求解
      for (let it = 0; it < ITER; it++) {
        for (let i = 0; i < N; i++) {
          solveDistance(pos[i], pos[i + 1], SEG_LEN)
        }
        solveDistance(pos[N], B.now, CARD_H)
        pos[0].copy(ANCHOR) // 顶部固定
      }
    }

    // 更新挂绳网格
    const curve = new THREE.CatmullRomCurve3(pos.slice(0, N + 1))
    const newGeo = new THREE.TubeGeometry(curve, N * 3, 0.018, 8, false)
    if (ropeMesh.current) {
      ropeMesh.current.geometry.dispose()
      ropeMesh.current.geometry = newGeo
    }

    // 更新卡片位置与朝向
    if (cardGroup.current) {
      const top = pos[N]
      const bottom = B.now
      const center = new THREE.Vector3().addVectors(top, bottom).multiplyScalar(0.5)
      const axis = new THREE.Vector3().subVectors(top, bottom).normalize()
      cardGroup.current.position.copy(center)
      cardGroup.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis)

      // 翻面动画
      flipCurrent.current += (flipTarget.current - flipCurrent.current) * 0.08
      cardGroup.current.rotateY(flipCurrent.current)
    }
  })

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 10, 5]} intensity={1.4} color="#fff8f0" />
      <pointLight position={[-4, 4, 4]} intensity={0.8} color="#c0877c" />
      <pointLight position={[4, 2, 3]} intensity={0.5} color="#b3894a" />

      {/* 挂绳 */}
      <mesh ref={ropeMesh} material={ropeMat}>
        <tubeGeometry args={[new THREE.CatmullRomCurve3(pos.slice(0, N + 1)), N * 3, 0.018, 8, false]} />
      </mesh>

      {/* 卡片组 */}
      <group ref={cardGroup} onPointerDown={handlePointerDown}>
        <mesh geometry={cardGeo} material={frontMat} position={[0, 0, 0.006]} />
        <mesh geometry={cardGeo} material={backMat} rotation={[0, Math.PI, 0]} position={[0, 0, -0.006]} />
      </group>
    </>
  )
}

export default function LanyardScene({ onDragChange }) {
  return (
    <Canvas
      camera={{ position: [0, 4, 15], fov: 20, near: 0.1, far: 50 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NoToneMapping
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
    >
      <LanyardCard onDragChange={onDragChange} />
    </Canvas>
  )
}
