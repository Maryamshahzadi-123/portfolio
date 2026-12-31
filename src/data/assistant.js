// Answers for the chat assistant. Everything comes from profile.js, so the bot
// only says what the portfolio says. It runs in the browser: no API or server.
import { about, certifications, education, experience, languages, moreWork, profile, services, skills, work } from './profile.js'

export const greeting = `Hi! I'm the automated guide to ${profile.name}'s portfolio. Ask me about her experience, projects or skills, or pick a topic below.`

export const suggestions = ['About Maryam', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']

const see = (id, label) => ({ label, href: `#${id}` })
const email = { label: 'Email Maryam', href: `mailto:${profile.email}` }
const list = (items) => items.map((item) => `• ${item}`).join('\n')
const has = (text, words) => new RegExp(`(^|[^a-z0-9])(${words})($|[^a-z0-9])`).test(text)
const escape = (word) => word.toLowerCase().replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')

// Words a visitor may use for each project, in the same order as `work` and `moreWork`.
const projectWords = [
  'talent tree|hrm|hr system',
  'doc query|document|pdf chatbot',
  'nail anchor|user stor(y|ies)',
  'fracture|final year|fyp',
  'early warning|airspace',
  'n8n workflows?|solar flare|sales report',
  'ai employee|hackathon',
]

const allSkills = skills.flatMap(({ group, items, also = [] }) => [...items, ...also].map((name) => ({ name, group })))
const aliases = { YOLOv11: 'yolo', MongoDB: 'mongo', PostgreSQL: 'postgres', 'C/C++': 'c\\+\\+', 'Model Context Protocol': 'mcp' }

const topics = [
  {
    words: 'contact|e-?mail|reach|hire|hiring|available|availability|salary|rate|freelance|interview|phone|number|linkedin|github',
    reply: () => ({
      text: `You can email Maryam at ${profile.email}, or use the contact form on this page. For availability, rates or interviews, please ask her directly.`,
      links: [email, see('contact', 'Contact form'), { label: 'LinkedIn', href: profile.linkedin }, { label: 'GitHub', href: profile.github }],
    }),
  },
  {
    words: 'cv|resume|résumé',
    reply: () => ({ text: "Here is Maryam's resume.", links: [{ label: 'Download resume', href: profile.resume, download: true }] }),
  },
  {
    words: 'experience|work(ed|ing|s)?( at| for)?|job|company|preesoft|intern(ship)?|cmit|data science|career',
    reply: () => ({
      text: experience.map((job) => `${job.title}, ${job.company} (${job.period})${job.note ? `\n${job.note}:` : ''}\n${list(job.points)}`).join('\n\n'),
      links: [see('experience', 'See experience')],
    }),
  },
  {
    words: 'projects?|built|build|portfolio',
    reply: () => ({
      text: `Her main projects:\n${list(work.map((item) => item.title))}\n\nAlso: ${moreWork.map((item) => item.title).join(', ')}.\n\nAsk me about any of them by name.`,
      links: [see('work', 'See projects')],
    }),
  },
  {
    words: 'services?|offer|help with|what (does|can) she do',
    reply: () => ({ text: list(services.map((item) => `${item.title}: ${item.text}`)), links: [see('services', 'See services')] }),
  },
  {
    words: 'skills?|tech|technolog(y|ies)|stack|tools?|know',
    reply: () => ({
      text: skills.map(({ group, items, also = [] }) => `${group}: ${[...new Set([...items, ...also])].join(', ')}`).join('\n\n'),
      links: [see('skills', 'See skills')],
    }),
  },
  {
    words: 'education|degree|study|studied|university|college|lcwu|piaic',
    reply: () => ({ text: list(education.map((item) => `${item.title}, ${item.school} (${item.period})`)), links: [see('education', 'See education')] }),
  },
  { words: 'certifications?|certificates?|certified', reply: () => ({ text: list(certifications), links: [see('education', 'See certifications')] }) },
  { words: 'languages?|speaks?|urdu|english', reply: () => ({ text: list(languages.map((item) => `${item.name}: ${item.level}`)) }) },
  { words: 'where|location|located|based|city|country|live[sd]?', reply: () => ({ text: `Maryam is based in ${profile.location}.` }) },
  { words: 'about|who|maryam|yourself|introduce|background', reply: () => ({ text: `In her words:\n\n${about.join('\n\n')}`, links: [see('about', 'Read more')] }) },
  { words: 'hi|hello|hey|salam|assalam( o alaikum)?', reply: () => ({ text: 'Hello! What would you like to know about Maryam?' }) },
  { words: 'thanks?|thank you|bye', reply: () => ({ text: "You're welcome. Thanks for visiting!" }) },
]

export function answer(question) {
  const text = question.toLowerCase()

  const projects = [...work, ...moreWork]
  const index = projectWords.findIndex((words) => has(text, words))
  if (index !== -1) {
    const project = projects[index]
    return {
      text: `${project.title}\n${project.points ? list(project.points) : project.text}${project.tags ? `\n\nBuilt with: ${project.tags.join(', ')}` : ''}`,
      links: [see('work', 'See projects')],
    }
  }

  const skill = allSkills.find(({ name }) => has(text, escape(name)) || (aliases[name] && has(text, aliases[name])))
  if (skill) return { text: `Yes, ${skill.name} is one of Maryam's skills (${skill.group}).`, links: [see('skills', 'See all skills')] }

  if (/\b(does|can|has) (she|maryam) (know|use|used)\b/.test(text)) {
    return { text: "That isn't listed among Maryam's skills. You can ask her directly.", links: [see('skills', 'See her skills'), email] }
  }

  const topic = topics.find(({ words }) => has(text, words))
  if (topic) return topic.reply()

  return { text: "I don't have that information. You can ask Maryam directly, or pick a topic below.", links: [email, see('contact', 'Contact form')] }
}
