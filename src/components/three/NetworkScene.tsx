import { Html, OrthographicCamera } from '@react-three/drei'
import { createRoot, extend, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Group, LineBasicMaterial, LineSegments, OrthographicCamera as ThreeCamera } from 'three'
import { networkNodes } from './network-data'

extend({ BufferAttribute, BufferGeometry, Group, LineBasicMaterial, LineSegments, OrthographicCamera: ThreeCamera })

const points = networkNodes.map(({ name, x, y, depth }) => ({
  name,
  position: [(x - 50) * 0.06, (50 - y) * 0.06, depth] as const,
}))
const segments = new Float32Array(points.flatMap(({ position }) => [0, 0, 0, ...position]))

function Nodes({ onReady }: { onReady: (ready: boolean) => void }) {
  const group = useRef<Group>(null)
  const target = useRef({ x: 0, y: 0 })
  const canvas = useThree((state) => state.gl.domElement)
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    function move(event: PointerEvent) {
      const bounds = canvas.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      target.current.x = (0.5 - (event.clientY - bounds.top) / bounds.height) * 0.44
      target.current.y = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.64
      invalidate()
    }
    function reset() {
      target.current = { x: 0, y: 0 }
      invalidate()
    }
    function lost(event: Event) {
      event.preventDefault()
      onReady(false)
    }
    function restored() {
      invalidate()
      onReady(true)
    }
    onReady(true)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', reset)
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', restored)
    return () => {
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', reset)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', restored)
    }
  }, [canvas, invalidate, onReady])

  useFrame((_state, delta) => {
    if (!group.current) return
    const rotation = group.current.rotation
    const dx = target.current.x - rotation.x
    const dy = target.current.y - rotation.y
    if (Math.abs(dx) + Math.abs(dy) < 0.001) {
      rotation.x = target.current.x
      rotation.y = target.current.y
      return
    }
    const smoothing = 1 - Math.exp(-Math.min(delta, 0.05) * 8)
    rotation.x += dx * smoothing
    rotation.y += dy * smoothing
    invalidate()
  })

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[segments, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#10b981" transparent opacity={0.48} />
      </lineSegments>
      {points.map(({ name, position }) => (
        <Html key={name} center position={position} style={{ pointerEvents: 'none' }}>
          <span className="network-chip">{name}</span>
        </Html>
      ))}
      <Html center style={{ pointerEvents: 'none' }}>
        <span className="network-chip network-chip--primary">Python</span>
      </Html>
    </group>
  )
}

export default function NetworkScene({ onReady }: { onReady: (ready: boolean) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let root: ReturnType<typeof createRoot<HTMLCanvasElement>> | undefined
    let observer: ResizeObserver | undefined
    let disposed = false
    let rendered = false

    const frame = requestAnimationFrame(() => {
      const settings = { alpha: true, antialias: true, powerPreference: 'low-power' } as const
      const context = canvas.getContext('webgl2', settings)
      if (!(context instanceof WebGL2RenderingContext)) return

      const scene = createRoot(canvas)
      root = scene
      const resize = () => {
        const { width, height } = canvas.getBoundingClientRect()
        if (!width || !height) return
        void scene.configure({
          gl: { ...settings, context },
          size: { width, height, top: 0, left: 0 },
          frameloop: 'demand',
          dpr: [1, 1.25],
        }).then(() => {
          if (disposed || rendered) return
          rendered = true
          scene.render(
            <>
              <OrthographicCamera makeDefault manual left={-3} right={3} top={3} bottom={-3} position={[0, 0, 8]} />
              <Nodes onReady={onReady} />
            </>,
          )
        }).catch(() => { if (!disposed) onReady(false) })
      }
      observer = new ResizeObserver(resize)
      observer.observe(canvas)
      resize()
    })

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer?.disconnect()
      root?.unmount()
    }
  }, [onReady])

  return <canvas ref={canvasRef} />
}
