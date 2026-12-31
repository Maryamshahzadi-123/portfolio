// All site content lives here. Source: Maryam's CV (public/Maryam_Shahzadi_CV.pdf);
// certifications and MCP come from her LinkedIn profile export.

export const profile = {
  name: 'Maryam Shahzadi',
  role: 'Software Engineer',
  focus: 'Artificial Intelligence & Backend · Python and FastAPI',
  location: 'Lahore, Pakistan',
  intro: 'I focus on Artificial Intelligence and backend development with Python and FastAPI.',
  typing: ['RAG applications', 'intelligent agent tools', 'FastAPI backends', 'computer vision'],
  // Contact form messages are delivered by FormSubmit to the address in this URL.
  // It must be activated once from that inbox (see README).
  formEndpoint: 'https://formsubmit.co/ajax/maryamdilshad268@gmail.com',
  email: 'maryamdilshad268@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maryam-shahzadi268/',
  github: 'https://github.com/Maryamshahzadi-123',
  resume: '/Maryam_Shahzadi_CV.pdf',
}

export const about = [
  'I am a Software Engineer focused on Artificial Intelligence and backend development with Python and FastAPI. I have built RAG applications with LangChain and FAISS, and Artificial Intelligence agent tools connecting an LLM chat assistant to the Talent Tree HR platform APIs.',
  'I have experience with OpenAI, Gemini and Groq integrations, n8n automation, MongoDB and clean, layered architecture.',
  'For my final year project, I built a YOLOv11-based hand fracture detection system.',
]

export const facts = [
  { label: 'Latest role', value: 'Associate AI/ML Engineer, Preesoft' },
  { label: 'Location', value: 'Lahore, Pakistan' },
  { label: 'Degree', value: 'BS Computer Science' },
  { label: 'Languages', value: 'Urdu, English' },
]

export const services = [
  { title: 'RAG applications', icon: 'Vector databases', text: 'Question-answering chatbots built with LangChain, embeddings and FAISS vector search.' },
  { title: 'Artificial Intelligence agents', icon: 'Tool integration', text: 'Agent tools that connect an LLM chat assistant to platform APIs.' },
  { title: 'Backend APIs', icon: 'Layered architecture', text: 'Async Python and FastAPI services with MongoDB, organised in clean layers.' },
  { title: 'Computer vision', icon: 'YOLOv11', text: 'Object detection models with YOLOv11 and OpenCV.' },
]

export const experience = [
  {
    title: 'Data Science Intern (CMIT Program)',
    company: 'Preesoft',
    period: 'January 2027 – Current',
    note: 'Selected for this position. Planned focus areas',
    logo: '/preesoft-logo.svg',
    tools: ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Jupyter'],
    points: [
      'Data collection, cleaning and exploratory analysis with Python, Pandas and SQL',
      'Building and evaluating machine learning models with Scikit-learn',
      'Presenting findings through clear charts and reports',
    ],
  },
  {
    title: 'Associate AI/ML Engineer',
    company: 'Preesoft',
    period: 'May 2026 – Current',
    logo: '/preesoft-logo.svg',
    tools: ['Python', 'FastAPI', 'OpenAI', 'Gemini', 'Groq', 'n8n'],
    points: [
      "Developed Artificial Intelligence assistant features for Talent Tree, Preesoft's HR and workforce management platform",
      'Integrated LLM APIs (OpenAI, Gemini, Groq) and n8n workflows for real-time Artificial Intelligence solutions',
      'Implemented agent tools connecting the LLM chat assistant to HR APIs, such as role and permission management, and tested them on the staging backend',
    ],
  },
  {
    title: 'Artificial Intelligence Engineer (Intern)',
    company: 'Preesoft',
    period: 'Feb 2026 – Apr 2026',
    logo: '/preesoft-logo.svg',
    tools: ['Python', 'FastAPI', 'MongoDB', 'LangChain', 'Embeddings'],
    points: [
      'Developed async Python/FastAPI backend services with MongoDB using clean, layered architecture',
      'Built RAG chatbot applications using LangChain, embeddings and vector databases',
      'Applied document embeddings and vector search so chatbot answers draw on relevant content',
    ],
  },
]

export const work = [
  {
    title: 'Talent Tree: HRM System with AI Assistant',
    icon: 'Tool integration',
    points: [
      'Contributed to the Artificial Intelligence assistant of Talent Tree, an HR and workforce management platform',
      "Implemented Artificial Intelligence agent tools connecting the LLM chat assistant to the platform's HR APIs",
      'Built tool functions such as role and permission management and tested them on the staging backend',
    ],
    flow: ['Chat message', 'LLM assistant', 'Agent tool', 'HR API'],
    tags: ['Python', 'FastAPI', 'LLM Tool Calling', 'REST APIs'],
  },
  {
    title: 'Doc Query Chatbot',
    icon: 'Vector databases',
    points: [
      'Built a PDF question-answering chatbot using RAG with chunking, embeddings and FAISS vector search',
      'Developed a Streamlit interface with real-time token streaming for responses',
    ],
    flow: ['PDF', 'Chunks', 'FAISS search', 'Answer'],
    tags: ['Python', 'LangChain', 'FAISS', 'Streamlit', 'RAG'],
  },
  {
    title: 'Nail Anchor AI API',
    icon: 'Layered architecture',
    points: [
      'Built a FastAPI system that scores user stories across four narrative dimensions using LLMs',
      'Added Gemini fallback for OpenAI via async HTTPX, Jinja2 prompt templates and structured logging',
    ],
    flow: ['User story', 'Prompt template', 'OpenAI / Gemini', 'Scores'],
    tags: ['Python', 'FastAPI', 'OpenAI', 'Gemini', 'HTTPX', 'Jinja2', 'Loguru'],
  },
  {
    title: 'Hand Fracture Detection (Final Year Project)',
    icon: 'YOLOv11',
    points: [
      'Trained a YOLOv11 computer vision model to detect hand fractures, using OpenCV, Pillow and NumPy',
      'Built a Streamlit web interface with custom HTML/CSS and downloadable PDF output using FPDF and Base64',
    ],
    flow: ['Image', 'YOLOv11', 'Detection', 'PDF output'],
    tags: ['Python 3.11', 'YOLOv11', 'OpenCV', 'Streamlit'],
  },
]

export const moreWork = [
  { title: 'Early Warning System', icon: 'FastAPI', text: 'Python CLI and REST API that detects unidentified airspace objects and raises alerts.' },
  { title: 'n8n Workflows', icon: 'n8n', text: 'NASA solar flare alerts and automated weekly sales reports (Airtable, Discord).' },
  { title: 'Personal AI Employee (Hackathon)', icon: 'Tool integration', text: 'Autonomous agent for Gmail, LinkedIn and reports with human approvals.' },
]

// `items` are shown as icons, `also` as text labels.
export const skills = [
  { group: 'Languages', items: ['Python', 'C/C++', 'SQL', 'HTML', 'CSS'] },
  {
    group: 'Artificial Intelligence & Machine Learning',
    items: ['OpenAI', 'Gemini', 'Groq', 'LangChain', 'Embeddings'],
    also: ['LLM APIs', 'RAG', 'Prompt Engineering', 'LLM Tool Calling', 'Agentic AI', 'MCP', 'Chatbot Development'],
  },
  { group: 'Computer Vision', items: ['YOLOv11', 'OpenCV', 'Pillow', 'NumPy'] },
  {
    group: 'Backend & APIs',
    items: ['FastAPI', 'REST APIs', 'HTTPX', 'Jinja2', 'Loguru'],
    also: ['Asynchronous Programming'],
  },
  { group: 'Databases', items: ['MongoDB', 'SQLite', 'PostgreSQL', 'FAISS'], also: ['PyMongo', 'SQL', 'Vector Databases'] },
  {
    group: 'Software Engineering',
    items: [],
    also: ['OOP', 'Clean Architecture', 'Layered Architecture', 'Service-Oriented Architecture', 'Dependency Injection', 'Strategy Pattern', 'Exception Handling'],
  },
  { group: 'Tools & Automation', items: ['n8n', 'Streamlit', 'Google Colab', 'Claude Code', 'Airtable', 'Git', 'Docker', 'Pytest', 'Anaconda', 'PyCharm'] },
]

export const education = [
  { title: "Bachelor's in Computer Science", school: 'Lahore College for Women University (LCWU), Lahore', period: '2021 – 2025' },
  { title: 'Certified Agentic & Robotic AI Engineering', school: 'PIAIC, Lahore', period: '2024' },
]

export const certifications = [
  'Model Context Protocol (MCP) Level 2 Certification Exam',
  'Fundamentals of Agentic AI Quiz, Level 1',
  'General Agents Fundamentals, Part 1',
  'Python for Beginners',
  'AI Engineer Intern',
]

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Professional' },
]
