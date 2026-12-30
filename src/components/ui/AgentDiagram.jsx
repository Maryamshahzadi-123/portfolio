import { useEffect, useRef } from 'react'

const FLOWS = [
  'M230 54V118',
  'M170 190H110V330',
  'M290 190H350V330',
  'M110 394V447H150',
  'M350 394V447H310',
]

function Node({ x, y, width, height, title, detail }) {
  const middle = x + width / 2
  return (
    <g className="node">
      <rect x={x} y={y} width={width} height={height} rx="10" />
      <text className="node-title" x={middle} y={detail ? y + 27 : y + 28}>{title}</text>
      {detail && <text className="node-detail" x={middle} y={y + 48}>{detail}</text>}
    </g>
  )
}

// How a question moves through an LLM agent. The robot's eyes follow the pointer.
export default function AgentDiagram() {
  const ref = useRef(null)

  useEffect(() => {
    const look = (event) => {
      const box = ref.current.getBoundingClientRect()
      const dx = event.clientX - (box.left + box.width / 2)
      const dy = event.clientY - (box.top + box.height * 0.4)
      const length = Math.hypot(dx, dy) || 1
      ref.current.style.setProperty('--look-x', `${(dx / length) * 4}px`)
      ref.current.style.setProperty('--look-y', `${(dy / length) * 4}px`)
    }
    window.addEventListener('pointermove', look)
    return () => window.removeEventListener('pointermove', look)
  }, [])

  return (
    <svg ref={ref} className="diagram" viewBox="0 0 460 480" role="img"
      aria-label="A user question goes to an LLM agent, which uses document retrieval and platform tools to produce an answer.">
      {FLOWS.map((path, i) => (
        <g key={path}>
          <path className="flow" d={path} />
          <circle className="signal" r="4">
            <animateMotion path={path} dur="2.4s" begin={`${i < 1 ? 0 : i < 3 ? -1.6 : -0.8}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      <Node x={150} y={10} width={160} height={44} title="User question" />
      <Node x={20} y={330} width={180} height={64} title="Retrieval" detail="LangChain · FAISS" />
      <Node x={260} y={330} width={180} height={64} title="Agent tools" detail="MCP · HR APIs" />
      <Node x={150} y={425} width={160} height={44} title="Answer" />

      <g className="bot">
        <path className="bot-line" d="M230 134V118" />
        <circle className="bot-beacon" cx="230" cy="118" r="6" />
        <rect className="bot-shell" x="156" y="170" width="14" height="40" rx="5" />
        <rect className="bot-shell" x="290" y="170" width="14" height="40" rx="5" />
        <rect className="bot-shell" x="170" y="134" width="120" height="108" rx="30" />
        <rect className="bot-screen" x="184" y="154" width="92" height="60" rx="20" />
        <g className="bot-eyes">
          <circle cx="210" cy="180" r="8" />
          <circle cx="250" cy="180" r="8" />
        </g>
        <path className="bot-line" d="M214 198q16 9 32 0" />
      </g>
      <text className="node-title" x="230" y="268">LLM agent</text>
    </svg>
  )
}
