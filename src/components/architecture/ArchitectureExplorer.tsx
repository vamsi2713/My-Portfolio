import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'
import { Button } from '../ui/Button'
import { architectureFor } from '../../data/architectureScenarios'
import './architecture.css'

const ArchitectureGraph = lazy(() => import('./ArchitectureGraph'))
const graphQuery = '(min-width: 840px)'

export default function ArchitectureExplorer({ slug }: { slug: string }) {
  const model = architectureFor(slug)
  const graphSlot = useRef<HTMLDivElement>(null)
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [stepIndex, setStepIndex] = useState(-1)
  const [selected, setSelected] = useState(model?.nodes[0]?.id ?? '')
  const [playing, setPlaying] = useState(false)
  const [showGraph, setShowGraph] = useState(false)

  const scenario = model?.scenarios[scenarioIndex]
  const step = scenario?.steps[stepIndex]
  const component = model?.nodes.find(({ id }) => id === selected)
  const nextStepIndex = stepIndex + 1
  const nextStep = scenario?.steps[nextStepIndex]
  const lastStep = (scenario?.steps.length ?? 0) - 1

  useEffect(() => {
    const media = matchMedia(graphQuery)
    let observer: IntersectionObserver | undefined
    const sync = () => {
      observer?.disconnect()
      if (!media.matches) {
        setShowGraph(false)
        return
      }
      const slot = graphSlot.current
      if (!slot || typeof IntersectionObserver === 'undefined') {
        setShowGraph(true)
        return
      }
      observer = new IntersectionObserver(([entry], instance) => {
        if (entry?.isIntersecting) {
          instance.disconnect()
          setShowGraph(true)
        }
      }, { rootMargin: '240px 0px' })
      observer.observe(slot)
    }
    sync()
    media.addEventListener('change', sync)
    return () => {
      observer?.disconnect()
      media.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!playing || !nextStep) return
    const timer = window.setTimeout(() => {
      setStepIndex(nextStepIndex)
      setSelected(nextStep.node)
      if (nextStepIndex === lastStep) setPlaying(false)
    }, 2200)
    return () => window.clearTimeout(timer)
  }, [lastStep, nextStep, nextStepIndex, playing])

  if (!model || !scenario || !component) return null

  function showStep(index: number) {
    const item = scenario?.steps[index]
    if (!item) return
    setStepIndex(index)
    setSelected(item.node)
  }

  function selectComponent(id: string) {
    setPlaying(false)
    setSelected(id)
  }

  function reset(index = scenarioIndex) {
    setPlaying(false)
    setScenarioIndex(index)
    setStepIndex(-1)
    setSelected(model?.nodes[0]?.id ?? '')
  }

  function togglePlayback() {
    if (playing) {
      setPlaying(false)
      return
    }
    if (stepIndex < 0 || stepIndex === lastStep) showStep(0)
    setPlaying(true)
  }

  return (
    <div className="architecture-explorer" role="region" aria-label={model.title}>
      <h3>{model.title}</h3>
      <p>{model.notice}</p>
      <div className="architecture-graph-slot" ref={graphSlot}>
        {showGraph && (
          <Suspense fallback={<p role="status">Loading diagram…</p>}>
            <ArchitectureGraph components={model.nodes} links={model.edges} selected={selected} current={step} playing={playing} onSelect={selectComponent} />
          </Suspense>
        )}
      </div>

      <div className="architecture-components" role="group" aria-label="Inspect components">
        {model.nodes.map(({ id, label }) => (
          <button className="architecture-component" type="button" key={id} aria-pressed={selected === id} onClick={() => selectComponent(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="architecture-inspector" aria-live={playing ? 'off' : 'polite'}>
        <h4>{component.label}</h4>
        <p>{component.detail}</p>
      </div>

      <div className="architecture-playback">
        {model.scenarios.length > 1 && (
          <label className="architecture-scenario">
            Scenario
            <select value={scenarioIndex} onChange={(event) => reset(Number(event.currentTarget.value))}>
              {model.scenarios.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
            </select>
          </label>
        )}
        <div className="architecture-actions" role="group" aria-label="Simulation controls">
          <Button onClick={togglePlayback}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            {playing ? 'Pause' : stepIndex === lastStep ? 'Replay' : stepIndex >= 0 ? 'Resume' : 'Run simulation'}
          </Button>
          <Button variant="secondary" aria-label="Previous step" disabled={stepIndex < 1} onClick={() => { setPlaying(false); showStep(stepIndex - 1) }}>
            <ArrowLeft size={16} aria-hidden="true" />
          </Button>
          <Button variant="secondary" aria-label="Next step" disabled={!nextStep} onClick={() => { setPlaying(false); showStep(nextStepIndex) }}>
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button variant="secondary" aria-label="Reset simulation" disabled={stepIndex === -1} onClick={() => reset()}>
            <RotateCcw size={16} aria-hidden="true" />
          </Button>
        </div>
        <div className="architecture-progress" role="status" aria-live={playing ? 'off' : 'polite'}>
          <span>{step ? `Step ${stepIndex + 1} of ${scenario.steps.length}` : scenario.title}</span>
          <p>{step?.text ?? 'Run the walkthrough or use the step controls to advance at your own pace.'}</p>
        </div>
      </div>
    </div>
  )
}
