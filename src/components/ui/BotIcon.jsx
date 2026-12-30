// The animated assistant robot (styles: .bot-* in global.css).
export default function BotIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <g className="bot-orbit">
        <circle cx="24" cy="24" r="21" fill="none" stroke="#fff" strokeOpacity="0.35" strokeDasharray="3 6" />
        <circle cx="24" cy="3" r="2.6" fill="#fff" />
        <circle cx="42.200" cy="34.500" r="2" fill="#7ee8ff" />
        <circle cx="5.800" cy="34.500" r="2" fill="#ffd27a" />
      </g>
      <g className="bot-head">
        <path d="M24 16v-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <circle className="bot-signal" cx="24" cy="10.500" r="2.4" fill="#7ee8ff" />
        <path d="M12 23v6M36 23v6" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="16" width="20" height="19" rx="7" fill="#fff" />
        <rect x="17" y="20" width="14" height="8" rx="4" fill="#1b1030" />
        <g className="bot-eyes" fill="#7ee8ff">
          <circle cx="21" cy="24" r="2" />
          <circle cx="27" cy="24" r="2" />
        </g>
        <path d="M21 31.500q3 1.800 6 0" fill="none" stroke="#8b2cf5" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}
