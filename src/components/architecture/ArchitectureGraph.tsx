import { useMemo } from 'react'
import { Background, Controls, MarkerType, Position, ReactFlow } from '@xyflow/react'
import type { Edge, Node } from '@xyflow/react'
import type { DiagramNode } from '../../data/architectureScenarios'
import '@xyflow/react/dist/style.css'

type Props = {
  components: readonly DiagramNode[]
  links: readonly (readonly [string, string])[]
  selected: string
  playing: boolean
  current?: { node: string; from?: string }
  onSelect: (id: string) => void
}

export default function ArchitectureGraph({ components, links, selected, current, playing, onSelect }: Props) {
  const nodes = useMemo<Node[]>(() => components.map(({ id, label, x, y }) => ({
    id,
    position: { x, y },
    data: { label },
    ariaLabel: label,
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    className: id === selected ? 'architecture-node architecture-node--selected' : 'architecture-node',
    focusable: false,
  })), [components, selected])
  const edges = useMemo<Edge[]>(() => links.map(([source, target]) => {
    const active = current?.from === source && current.node === target
    return {
      id: `${source}-${target}`,
      source,
      target,
      type: 'smoothstep',
      animated: active && playing,
      focusable: false,
      markerEnd: { type: MarkerType.ArrowClosed, color: active ? 'var(--accent)' : 'var(--muted)' },
      style: { stroke: active ? 'var(--accent)' : 'var(--muted)', strokeWidth: active ? 2.6 : 1.4 },
    }
  }), [current, links, playing])

  return (
    <div className="architecture-canvas" role="group" aria-label="Interactive architecture diagram">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={(_, node) => onSelect(node.id)}
        fitView
        fitViewOptions={{ padding: 0.14 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        preventScrolling={false}
        minZoom={0.3}
        maxZoom={1.75}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="var(--border)" gap={20} />
        <Controls position="bottom-right" showInteractive={false} />
      </ReactFlow>
    </div>
  )
}
