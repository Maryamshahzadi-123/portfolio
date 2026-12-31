// Original robotic hand holding a glass card.
const WORDS = [
  { text: 'Retrieve.', x: 126, y: 112 },
  { text: 'Reason.', x: 292, y: 112 },
  { text: 'Connect.', x: 210, y: 180 },
  { text: 'Automate.', x: 130, y: 248 },
  { text: 'Deploy.', x: 290, y: 248 },
]

// A finger segment: dark outline, metal body, and a highlight.
function Bone({ d, width }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#0d0e12" strokeWidth={width + 5} />
      <path d={d} stroke="url(#metal)" strokeWidth={width} />
      <path d={d} stroke="#fff" strokeWidth={width / 7} opacity="0.35" />
    </g>
  )
}

function Joint({ x, y, r }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#15171d" stroke="#8b93a3" strokeWidth="2" />
      <circle cx={x} cy={y} r={r * 0.4} style={{ fill: 'var(--accent)' }} className="art-core" />
    </g>
  )
}

export default function RobotHand() {
  return (
    <svg className="robot-art hand-art" viewBox="0 0 420 500" role="img"
      aria-label="A robotic hand holding a glass card that reads Artificial Intelligence and Backend">
      <defs>
        <linearGradient id="metal" gradientUnits="userSpaceOnUse" x1="60" y1="200" x2="380" y2="470">
          <stop offset="0" stopColor="#eef0f5" />
          <stop offset="0.3" stopColor="#8a92a2" />
          <stop offset="0.55" stopColor="#d7dbe4" />
          <stop offset="1" stopColor="#3a404d" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.13" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.5" style={{ stopColor: 'var(--accent)' }} />
          <stop offset="1" style={{ stopColor: 'var(--c3)' }} />
        </linearGradient>
      </defs>

      <rect x="72" y="20" width="276" height="300" rx="24" fill="url(#glass)" stroke="url(#edge)" strokeWidth="1.5" />
      <text className="card-title" x="210" y="56">Artificial Intelligence</text>
      <text className="card-title" x="210" y="84">&amp; Backend</text>
      {WORDS.map((word) => <text key={word.text} className="card-word" x={word.x} y={word.y}>{word.text}</text>)}

      {/* forearm and wrist */}
      <path d="M188 500l18-92h70l26 92z" fill="url(#metal)" stroke="#0d0e12" strokeWidth="3" />
      <path d="M226 418l-10 82M256 418l14 82" stroke="#15171d" strokeWidth="7" />

      {/* palm */}
      <path d="M128 344q34-46 108-20l92-30q34 26 12 64l-54 48q-42 20-84 2z" fill="url(#metal)" stroke="#0d0e12" strokeWidth="3" />
      <path d="M170 346q56-20 120 6M196 386q34 10 74-4" fill="none" stroke="#2b303b" strokeWidth="3" />
      <Joint x={242} y={406} r={26} />

      {/* fingers on the right */}
      <Bone d="M304 368l54-22" width={26} />
      <Bone d="M360 344l14-36" width={22} />
      <Bone d="M314 338l52-44" width={30} />
      <Bone d="M366 290l-4-52" width={26} />
      <Bone d="M361 232l-12-28" width={21} />
      <Joint x={314} y={340} r={15} />
      <Joint x={367} y={292} r={13} />
      <Joint x={361} y={235} r={10} />

      {/* thumb on the left */}
      <Bone d="M162 356l-66-50" width={42} />
      <Bone d="M92 300l-22-56" width={32} />
      <Bone d="M70 240l6-30" width={26} />
      <Joint x={96} y={305} r={17} />
      <Joint x={70} y={242} r={12} />
    </svg>
  )
}
