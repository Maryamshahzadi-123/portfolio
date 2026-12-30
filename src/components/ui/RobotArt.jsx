// Original robot illustrations drawn in SVG.

function Paints({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.55" stopColor="#dfe6ee" />
        <stop offset="1" stopColor="#97a8bb" />
      </linearGradient>
      <linearGradient id={`${id}-joint`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5b7388" />
        <stop offset="1" stopColor="#1c2a38" />
      </linearGradient>
      <linearGradient id={`${id}-teal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#b8f0ff" />
        <stop offset="1" stopColor="#2587a8" />
      </linearGradient>
    </defs>
  )
}

function Eye({ x, y, r, color }) {
  return (
    <g className="art-eye">
      <circle cx={x} cy={y} r={r} fill="#16222e" />
      <circle cx={x} cy={y} r={r * 0.68} fill={color} />
      <circle cx={x} cy={y} r={r * 0.3} fill="#fff" opacity="0.9" />
    </g>
  )
}

export function HelloRobot() {
  const shell = 'url(#hello-shell)'
  const joint = 'url(#hello-joint)'
  const teal = 'url(#hello-teal)'

  return (
    <svg className="robot-art" viewBox="0 0 420 420" role="img" aria-label="A friendly robot waving hello">
      <Paints id="hello" />

      {/* resting arm */}
      <path d="M308 262q52 20 46 92" fill="none" stroke={joint} strokeWidth="30" strokeLinecap="round" />
      <ellipse cx="316" cy="264" rx="30" ry="36" fill={shell} />
      <ellipse cx="355" cy="352" rx="23" ry="34" fill={teal} />

      {/* neck and torso */}
      <rect x="196" y="196" width="48" height="50" rx="12" fill={joint} />
      <path d="M198 212h44M198 224h44" stroke="#8fd8ee" strokeWidth="4" />
      <path d="M140 250q80-32 160 0l26 40q-4 80-34 130H148q-30-50-34-130z" fill={shell} />
      <path d="M182 240q38 28 76 0l-10 46h-56z" fill={joint} />
      <rect x="203" y="262" width="34" height="44" rx="8" fill={shell} />
      <path d="M160 350q60-36 120 0l-12 70H172z" fill={joint} />
      <circle cx="220" cy="376" r="22" fill="#0f1b27" />
      <circle className="art-core" cx="220" cy="376" r="10" fill={teal} />

      {/* waving arm */}
      <path d="M134 280q-50 26-62-8" fill="none" stroke={joint} strokeWidth="28" strokeLinecap="round" />
      <ellipse cx="128" cy="274" rx="28" ry="34" fill={shell} />
      <g className="art-wave">
        <path d="M76 274L62 188" stroke={shell} strokeWidth="38" strokeLinecap="round" />
        <circle cx="61" cy="178" r="17" fill={joint} />
        <g stroke={joint} strokeWidth="14" strokeLinecap="round">
          <path d="M45 154L30 108M62 148L58 96M78 152L88 106M84 172l30-22" />
        </g>
        <g stroke="#e8a45c" strokeWidth="14" strokeLinecap="round">
          <path d="M32 114l-2-6M58 103v-7M87 112l1-6M108 154l6-4" />
        </g>
        <rect x="36" y="140" width="52" height="44" rx="18" fill="#e8a45c" />
        <circle cx="62" cy="162" r="11" fill={teal} />
      </g>

      {/* head */}
      <ellipse cx="220" cy="118" rx="88" ry="98" fill={shell} />
      <ellipse cx="190" cy="62" rx="30" ry="18" fill="#fff" opacity="0.8" transform="rotate(-30 190 62)" />
      <g fill={joint}>
        <ellipse cx="132" cy="122" rx="20" ry="36" />
        <ellipse cx="308" cy="122" rx="20" ry="36" />
      </g>
      <ellipse cx="128" cy="122" rx="10" ry="22" fill={teal} />
      <ellipse cx="312" cy="122" rx="10" ry="22" fill={teal} />
      <Eye x={186} y={116} r={28} color="#ffb02e" />
      <Eye x={254} y={116} r={28} color="#ffb02e" />
      <path d="M176 160q44 48 88 0q-44 16-88 0z" fill="#16222e" stroke="#16222e" strokeWidth="6" strokeLinejoin="round" />
      <path d="M197 180q23 12 46 0" fill="none" stroke="#5cc8ff" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function LaptopRobot() {
  const shell = 'url(#laptop-shell)'
  const joint = 'url(#laptop-joint)'
  const teal = 'url(#laptop-teal)'

  return (
    <svg className="robot-art" viewBox="0 0 420 380" role="img" aria-label="A robot typing on a laptop">
      <Paints id="laptop" />

      {/* far arm */}
      <path d="M180 224q4 74 92 76" fill="none" stroke={joint} strokeWidth="24" strokeLinecap="round" />

      {/* neck and torso */}
      <path d="M160 160l26 52" stroke={joint} strokeWidth="36" strokeLinecap="round" />
      <path d="M62 236q48-58 122-34q42 40 34 140H76q-28-52-14-106z" fill={shell} />
      <path d="M92 240q40-30 88-8l-6 78q-42 18-76 0z" fill={joint} />
      <circle className="art-core" cx="138" cy="272" r="16" fill={teal} />

      {/* head */}
      <ellipse cx="170" cy="100" rx="86" ry="82" fill={shell} transform="rotate(18 170 100)" />
      <ellipse cx="160" cy="46" rx="32" ry="15" fill="#fff" opacity="0.85" transform="rotate(-8 160 46)" />
      <path d="M180 96q58-22 82 16q-8 62-58 64q-44-18-24-80z" fill={shell} />
      <circle cx="128" cy="98" r="40" fill={joint} />
      <circle cx="128" cy="98" r="25" fill={teal} />
      <circle cx="128" cy="98" r="10" fill="#16222e" />
      <Eye x={206} y={118} r={19} color="#5cd6ff" />
      <Eye x={247} y={128} r={13} color="#5cd6ff" />
      <path d="M204 154q18 12 34 2" fill="none" stroke="#16222e" strokeWidth="5" strokeLinecap="round" />

      {/* near arm */}
      <ellipse cx="88" cy="232" rx="36" ry="40" fill={shell} />
      <path d="M82 252L66 318" stroke={joint} strokeWidth="30" strokeLinecap="round" />
      <circle cx="66" cy="320" r="20" fill={teal} />
      <path d="M78 324l112 6" stroke={shell} strokeWidth="32" strokeLinecap="round" />
      <g className="art-type" stroke={joint} strokeWidth="11" strokeLinecap="round" fill="none">
        <path d="M194 326q30-8 42 14M196 334q22 0 30 14M192 318q34-14 58 8" />
      </g>

      {/* laptop */}
      <path d="M128 346l190 4v14l-188-6z" fill="#8797a8" />
      <path d="M318 350L352 198q2-8 10-8l46-4q10 0 7 10l-44 152q-3 9-12 10l-40 6z" fill={teal} />
      <circle className="art-core" cx="368" cy="272" r="9" fill="#fff" />
    </svg>
  )
}
