import {
  siAirtable, siAnaconda, siClaude, siCplusplus, siCss, siDocker, siFastapi, siGit,
  siGooglecolab, siGooglegemini, siHtml5, siJinja, siLangchain, siMongodb, siN8n,
  siNumpy, siOpencv, siPostgresql, siPycharm, siPytest, siPython, siSqlite,
  siStreamlit, siUltralytics, siPandas, siScikitlearn, siJupyter,
} from 'simple-icons'

const BRANDS = {
  Pandas: siPandas,
  'Scikit-learn': siScikitlearn,
  Jupyter: siJupyter,
  Python: siPython,
  'C/C++': siCplusplus,
  HTML: siHtml5,
  CSS: siCss,
  Gemini: siGooglegemini,
  LangChain: siLangchain,
  YOLOv11: siUltralytics,
  OpenCV: siOpencv,
  NumPy: siNumpy,
  FastAPI: siFastapi,
  Jinja2: siJinja,
  MongoDB: siMongodb,
  SQLite: siSqlite,
  PostgreSQL: siPostgresql,
  n8n: siN8n,
  Streamlit: siStreamlit,
  'Google Colab': siGooglecolab,
  'Claude Code': siClaude,
  Airtable: siAirtable,
  Git: siGit,
  Docker: siDocker,
  Pytest: siPytest,
  Anaconda: siAnaconda,
  PyCharm: siPycharm,
}

// Simple line drawings for skills that have no brand mark.
const DRAWINGS = {
  Embeddings: 'M5 6h.01M12 4h.01M19 8h.01M7 13h.01M14 11h.01M10 19h.01M18 17h.01',
  'Vector databases': 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  FAISS: 'M10 4a6 6 0 1 0 .01 0M15 15l5 5M8 10h4M10 8v4',
  'Tool integration': 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  'Layered architecture': 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
}

const LETTERS = { OpenAI: 'AI', Groq: 'Gq', SQL: 'SQL', 'REST APIs': 'API', HTTPX: 'HX', Loguru: 'Lg', Pillow: 'PIL' }

// Dark brand colours would vanish on the black background.
const isDark = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b < 70
}

export default function TechIcon({ name }) {
  const brand = BRANDS[name]

  if (brand) {
    return (
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" style={{ fill: isDark(brand.hex) ? 'var(--text)' : `#${brand.hex}` }}>
        <path d={brand.path} />
      </svg>
    )
  }

  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {DRAWINGS[name]
        ? <path className="icon-line" d={DRAWINGS[name]} />
        : <text className="icon-letters" x="12" y="17">{LETTERS[name] ?? name.slice(0, 2)}</text>}
    </svg>
  )
}
