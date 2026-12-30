import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { networkNodes } from './network-data'

const NetworkScene = lazy(() => import('./NetworkScene'))
const sceneMedia = '(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

class SceneBoundary extends Component<PropsWithChildren, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

export function TechNetwork() {
  const diagram = useRef<HTMLDivElement>(null)
  const [enhanced, setEnhanced] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const section = diagram.current
    if (!section) return
    const target = section
    const media = matchMedia(sceneMedia)
    const device = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    let observer: IntersectionObserver | undefined
    let idle: number | undefined
    let timer: number | undefined

    function cancelPending() {
      observer?.disconnect()
      if (idle !== undefined) window.cancelIdleCallback(idle)
      if (timer !== undefined) window.clearTimeout(timer)
    }

    function sync() {
      cancelPending()
      if (!media.matches) {
        setEnhanced(false)
        setReady(false)
        return
      }
      if (device.connection?.saveData || (device.deviceMemory ?? 4) < 4
        || (device.hardwareConcurrency || 4) < 4 || !('WebGL2RenderingContext' in window)) return

      const initialize = () => {
        if (typeof window.requestIdleCallback === 'function') {
          idle = window.requestIdleCallback(() => setEnhanced(true), { timeout: 1800 })
        } else {
          timer = window.setTimeout(() => setEnhanced(true), 160)
        }
      }
      if (typeof IntersectionObserver === 'undefined') {
        initialize()
        return
      }
      observer = new IntersectionObserver(([entry], instance) => {
        if (entry?.isIntersecting) {
          instance.disconnect()
          initialize()
        }
      })
      observer.observe(target)
    }

    sync()
    media.addEventListener('change', sync)
    return () => {
      cancelPending()
      media.removeEventListener('change', sync)
    }
  }, [])

  return (
    <figure className="tech-network">
      <div ref={diagram} className="tech-network__diagram" role="img" aria-label={`Python connected to ${networkNodes.map((node) => node.name).join(', ')}`}>
        <div className="network-rings" aria-hidden="true" />
        <div className="network-static" hidden={ready} aria-hidden="true">
          {networkNodes.map(({ name, x, y }) => {
            const dx = x - 50
            const dy = y - 50
            return (
              <div key={name}>
                <span className="network-edge" style={{ width: `${Math.hypot(dx, dy)}%`, rotate: `${Math.atan2(dy, dx)}rad` }} />
                <span className="network-node" style={{ left: `${x}%`, top: `${y}%` }}>{name}</span>
              </div>
            )
          })}
          <span className="network-node network-node--primary">Python</span>
        </div>
        {enhanced && (
          <div className="network-scene" data-ready={ready} aria-hidden="true">
            <SceneBoundary>
              <Suspense fallback={null}>
                <NetworkScene onReady={setReady} />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
      </div>
      <figcaption>Backend engineering ecosystem</figcaption>
    </figure>
  )
}
