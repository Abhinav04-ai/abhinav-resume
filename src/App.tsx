import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Linkedin,
  MapPin,
  Menu,
  Moon,
  Network,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Terminal,
  Trophy,
  Workflow,
  X,
} from 'lucide-react'
import { portfolio } from './config'
import {
  getPublicRepositories,
  getRepositoryDescription,
  getRepositoryDemoUrl,
  getRepositoryLanguages,
  getRepositoryTechnologies,
  getRepositoryTitle,
  type Repository,
} from './lib/github'

type Theme = 'dark' | 'light'

const categoryIcons: Record<string, ReactNode> = {
  'Programming & foundations': <Code2 size={17} />,
  'Web & application development': <Globe2 size={17} />,
  'AI & machine learning': <BrainCircuit size={17} />,
  'Tools & libraries': <Layers3 size={17} />,
}

const contentIcons: Record<string, ReactNode> = {
  Python: <Terminal size={11} />,
  'Data Structures & Algorithms': <Network size={11} />,
  'React.js': <Globe2 size={11} />,
  'Node.js': <Cpu size={11} />,
  'Full-stack web development': <Layers3 size={11} />,
  'Electron.js': <Cloud size={11} />,
  FastAPI: <Network size={11} />,
  'Artificial Intelligence': <Bot size={11} />,
  'Machine Learning': <BrainCircuit size={11} />,
  OpenCV: <Sparkles size={11} />,
  MediaPipe: <Cpu size={11} />,
  XGBoost: <Bot size={11} />,
  SHAP: <ShieldCheck size={11} />,
  Streamlit: <Globe2 size={11} />,
  PyAutoGUI: <Terminal size={11} />,
  'Claude API': <Bot size={11} />,
  Databases: <Database size={11} />,
  Networking: <Network size={11} />,
  JavaScript: <Code2 size={11} />,
  TypeScript: <Code2 size={11} />,
  HTML: <Globe2 size={11} />,
  CSS: <Sparkles size={11} />,
}

function ContentTag({ label }: { label: string }) {
  return (
    <span className="content-tag">
      {contentIcons[label] || <Code2 size={11} />}
      {label}
    </span>
  )
}

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem('portfolio:theme')
    return saved === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio:theme', theme)
  }, [theme])

  return { theme, toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark') }
}

function Navigation({ theme, toggleTheme }: { theme: Theme; toggleTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const sections = [
    ['About', 'about'],
    ['Skills', 'skills'],
    ['Projects', 'projects'],
    ['Journey', 'journey'],
  ]

  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link aria-label="Abhinav Jha home" className="wordmark" to="/">
          AJ<span>.</span>
        </Link>
        <nav aria-label="Main navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          {sections.map(([label, id]) => (
            <a key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="mobile-contact" href="/#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <div className="nav-actions">
          <button
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="icon-button theme-toggle"
            onClick={toggleTheme}
            type="button"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="nav-contact" href="/#contact">Let’s talk <ArrowUpRight size={14} /></a>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function Hero() {
  const [resumeAvailable, setResumeAvailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch(portfolio.resume, { method: 'HEAD', signal: controller.signal })
      .then((response) => setResumeAvailable(response.ok))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.warn('Could not check for the resume file.', error)
      })
    return () => controller.abort()
  }, [])

  return (
    <section className="hero section-shell">
      <div className="hero-copy">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="availability"
          initial={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.6 }}
        >
          <span className="availability-dot" /> COMPUTER SCIENCE · CHANDIGARH UNIVERSITY
        </motion.div>
        <motion.h1
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 18 }}
          transition={{ delay: 0.1, duration: 0.7 }}
        >
          Thoughtful code.
          <br />
          <span>Useful ideas.</span>
        </motion.h1>
        <motion.p
          animate={{ opacity: 1, y: 0 }}
          className="hero-description"
          initial={{ opacity: 0, y: 16 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          I’m <strong>{portfolio.name}</strong> — {portfolio.introduction.replace('I’m a Computer Science Engineering student at Chandigarh University, ', '')}
        </motion.p>
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="hero-actions"
          initial={{ opacity: 0, y: 14 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={16} /></a>
          <a className="button button-quiet" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
          {resumeAvailable && <a aria-label="Download Abhinav Jha's resume" className="button button-quiet resume-button" download href={portfolio.resume}>Resume <ArrowDownToLine size={15} /></a>}
        </motion.div>
        <motion.div
          animate={{ opacity: 1 }}
          className="hero-socials"
          initial={{ opacity: 0 }}
          transition={{ delay: 0.5 }}
        >
          <a href={portfolio.githubUrl} rel="noreferrer" target="_blank"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
          <span className="social-divider" />
          <a href={portfolio.linkedinUrl} rel="noreferrer" target="_blank"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
          <span className="hero-scroll"><ArrowDown size={14} /> SCROLL TO EXPLORE</span>
        </motion.div>
      </div>
      <motion.div
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="hero-portrait-wrap"
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <div className="portrait-frame">
          <img alt="Abhinav Jha" className="hero-portrait" src={portfolio.photo} />
          <div className="portrait-caption">
            <span className="caption-mark"><Code2 size={17} /></span>
            <span><strong>Learning by building</strong><small>One project at a time</small></span>
            <span className="caption-arrow"><ArrowUpRight size={16} /></span>
          </div>
        </div>
        <div aria-hidden="true" className="portrait-orbit orbit-one" />
        <div aria-hidden="true" className="portrait-orbit orbit-two" />
        <span className="portrait-index">01 / 04</span>
      </motion.div>
      <a aria-label="Scroll to About" className="hero-bottom-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
    </section>
  )
}

function About() {
  return (
    <section className="section section-shell" id="about">
      <div className="about-grid">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity is a<br />good place to start.</>} />
        <div className="about-content">
          <p className="about-lead">{portfolio.about}</p>
          <div className="about-facts">
            <div className="fact-card">
              <span className="fact-icon"><GraduationCap size={18} /></span>
              <span className="fact-label">Currently studying</span>
              <strong>{portfolio.degree}</strong>
              <small>{portfolio.university}</small>
            </div>
            <div className="fact-card">
              <span className="fact-icon"><Sparkles size={18} /></span>
              <span className="fact-label">Interested in</span>
              <strong>Software · AI/ML</strong>
              <small>Learning through practical builds</small>
            </div>
          </div>
          <a className="text-link" href="#journey">More about my journey <ArrowRight size={15} /></a>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section-muted" id="skills">
      <div className="section-shell">
        <SectionHeading
          copy="A working toolkit shaped by coursework and hands-on projects. I’m always learning something new."
          eyebrow="WHAT I WORK WITH"
          title="Tools, ideas & foundations"
        />
        <div className="skills-grid">
          {portfolio.skills.map((group, index) => (
            <motion.article
              className="skill-card"
              initial={{ opacity: 0, y: 14 }}
              key={group.category}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              viewport={{ once: true, amount: 0.2 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="skill-card-top">
                <span className="skill-index">0{index + 1}</span>
                <span className="skill-category-icon">{categoryIcons[group.category]}</span>
              </div>
              <h3>{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => <ContentTag key={skill} label={skill} />)}
              </div>
            </motion.article>
          ))}
        </div>
        <p className="skills-note"><Check size={14} /> Skills are listed from my current resume and project experience.</p>
      </div>
    </section>
  )
}

function ProjectCard({ repository, index }: { repository: Repository; index: number }) {
  const technologies = getRepositoryTechnologies(repository)
  const demo = getRepositoryDemoUrl(repository)
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 20 }}
      transition={{ delay: Math.min(index * 0.04, 0.2), duration: 0.5 }}
      viewport={{ once: true, amount: 0.08 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="project-card-top">
        <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
        <div className="project-stats">
          <span><Star size={13} /> {repository.stargazers_count}</span>
          <span><Workflow size={13} /> {repository.forks_count}</span>
        </div>
      </div>
      <Link aria-label={`View ${getRepositoryTitle(repository)} project details`} className="project-title-link" to={`/projects/${encodeURIComponent(repository.name)}`}>
        <h3>{getRepositoryTitle(repository)} <ArrowUpRight size={16} /></h3>
      </Link>
      <p className="project-description">{getRepositoryDescription(repository)}</p>
      <div className="project-tags">
        {technologies.length > 0
          ? technologies.slice(0, 4).map((technology) => <ContentTag key={technology} label={technology} />)
          : <span className="content-tag"><Code2 size={11} /> Technology not specified</span>}
      </div>
      <div className="project-card-bottom">
        <span className="project-updated">Updated {new Date(repository.updated_at).toLocaleDateString('en', { month: 'short', year: 'numeric' })}</span>
        <div className="project-links">
          {demo && <a aria-label={`Open live demo of ${repository.name}`} href={demo} rel="noreferrer" target="_blank"><ExternalLink size={15} /></a>}
          <a aria-label={`Open ${repository.name} on GitHub`} href={repository.html_url} rel="noreferrer" target="_blank"><Github size={15} /></a>
        </div>
      </div>
    </motion.article>
  )
}

function Projects({ repositories, loading, error }: { repositories: Repository[]; loading: boolean; error?: string }) {
  const [filter, setFilter] = useState('All')
  const filters = useMemo(() => ['All', ...new Set(repositories.flatMap(getRepositoryTechnologies).sort((a, b) => a.localeCompare(b)))], [repositories])
  const visibleRepos = useMemo(() => {
    const sorted = [...repositories].sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))
    return filter === 'All' ? sorted : sorted.filter((repo) => getRepositoryTechnologies(repo).includes(filter))
  }, [filter, repositories])

  return (
    <section className="section section-shell" id="projects">
      <div className="projects-heading-row">
        <SectionHeading
          copy="A live look at what I’ve been exploring. This list syncs with my public GitHub repositories."
          eyebrow="SELECTED WORK · LIVE FROM GITHUB"
          title="Projects in progress"
        />
        <a className="text-link all-projects-link" href={portfolio.githubUrl} rel="noreferrer" target="_blank">All repositories <ArrowUpRight size={15} /></a>
      </div>
      {error && <div className="github-notice" role="status">{error}</div>}
      {loading && repositories.length === 0 && (
        <div aria-label="Loading GitHub projects" className="loading-projects" role="status">
          <span className="loader" /> Fetching latest repositories…
        </div>
      )}
      {!loading && !error && repositories.length === 0 && (
        <div className="empty-projects"><Github size={21} /><p>No public repositories found yet.</p></div>
      )}
      {repositories.length > 0 && (
        <>
          <div aria-label="Filter projects by technology" className="project-filters" role="group">
            {filters.map((item) => (
              <button aria-pressed={filter === item} className={filter === item ? 'filter-chip active' : 'filter-chip'} key={item} onClick={() => setFilter(item)} type="button">
                {item}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {visibleRepos.map((repository, index) => <ProjectCard index={index} key={repository.id} repository={repository} />)}
          </div>
        </>
      )}
      <div className="github-footnote"><span className="github-live-dot" /> Automatically synced from public GitHub data · refreshed every {portfolio.repositoryCacheMinutes} minutes</div>
    </section>
  )
}

function Journey() {
  return (
    <section className="section section-muted" id="journey">
      <div className="section-shell">
        <SectionHeading
          copy="The foundations I’m building now, and the experiences that keep me growing."
          eyebrow="THE JOURNEY SO FAR"
          title="Learning, leading, exploring"
        />
        <div className="journey-grid">
          <article className="journey-card education-card">
            <div className="journey-card-heading"><span className="journey-icon"><GraduationCap size={19} /></span><span className="eyebrow">EDUCATION</span></div>
            <span className="timeline-date">JUL 2023 — JUN 2027</span>
            <h3>{portfolio.degree}</h3>
            <p>{portfolio.university}</p>
            <span className="journey-status">Expected graduation · June 2027</span>
            {(portfolio.academic.semester || portfolio.academic.cgpa) && (
              <div className="academic-details">
                {portfolio.academic.semester && <span>Semester <strong>{portfolio.academic.semester}</strong></span>}
                {portfolio.academic.cgpa && <span>CGPA <strong>{portfolio.academic.cgpa}</strong></span>}
              </div>
            )}
            <div className="coursework">
              <span className="fact-label">Coursework</span>
              <div className="project-tags">{portfolio.educationDetails.map((item) => <ContentTag key={item} label={item} />)}</div>
            </div>
          </article>
          <article className="journey-card research-card">
            <div className="journey-card-heading"><span className="journey-icon"><BookOpen size={19} /></span><span className="eyebrow">RESEARCH</span></div>
            <span className="timeline-date">{portfolio.research.date}</span>
            <h3>{portfolio.research.title}</h3>
            <p>{portfolio.research.detail}</p>
            <div className="research-status"><span /> Publication pending</div>
          </article>
          <article className="journey-card leadership-card">
            <div className="journey-card-heading"><span className="journey-icon"><BriefcaseBusiness size={19} /></span><span className="eyebrow">LEADERSHIP & SERVICE</span></div>
            <div className="leadership-list">
              {portfolio.leadership.map((item) => (
                <div className="leadership-item" key={item.title}>
                  <div className="leadership-meta"><h3>{item.title}</h3><span>{item.date}</span></div>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
        <div className="recognition-wrap">
          <div className="recognition-heading"><span className="journey-icon"><Award size={18} /></span><div>          <span className="eyebrow">MILESTONES</span><h3>Certifications & achievements</h3></div></div>
          <div className="recognition-grid">
          {portfolio.certifications.map((item) => (
            <article className="recognition-card" key={item.title}>
              <span className="recognition-date">{item.date}</span>
              <strong>Certificate</strong>
              <h4>{item.title}</h4>
              <p>{item.organization}</p>
              <a className="text-link" href={item.verificationUrl} rel="noreferrer" target="_blank">View certificate <ArrowUpRight size={13} /></a>
            </article>
          ))}
            {portfolio.recognition.map((item) => (
              <article className="recognition-card" key={item.title}>
                <span className="recognition-date">{item.date}</span>
                <span className="recognition-card-icon">
                  {item.detail.includes('1st') ? <Trophy size={15} /> : <Award size={15} />}
                </span>
                <strong>{item.detail}</strong>
                <h4>{item.title}</h4>
                <p>{item.organization}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function LinkedInCallout() {
  return (
    <section className="section section-shell linkedin-section" id="linkedin">
      <div className="linkedin-panel">
        <div className="linkedin-copy">
          <span className="eyebrow">LET’S CONNECT PROFESSIONALLY</span>
          <h2>Open to meaningful<br />conversations.</h2>
          <p>For my latest profile details and professional updates, find me on LinkedIn. My education, projects, and interests are shared here from my current resume.</p>
          <a className="button button-primary" href={portfolio.linkedinUrl} rel="noreferrer" target="_blank">Connect on LinkedIn <Linkedin size={16} /><ArrowUpRight size={14} /></a>
        </div>
        <div aria-hidden="true" className="linkedin-mark"><Linkedin size={76} strokeWidth={1.2} /><span>in</span></div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(data.get('subject') || `Hello, ${portfolio.name}`))
    const body = encodeURIComponent(`Hi ${portfolio.name},\n\n${String(data.get('message') || '')}\n\nFrom: ${String(data.get('sender') || '')}`)
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
    setSent(true)
  }
  return (
    <section className="section section-shell contact-section" id="contact">
      <div className="contact-grid">
        <div>
          <SectionHeading eyebrow="HAVE SOMETHING IN MIND?" title={<>Let’s make<br />a connection.</>} />
          <p className="contact-intro">Questions, opportunities, or just want to talk about something you’re building? My inbox is open.</p>
          <a className="email-link" href={`mailto:${portfolio.email}`}>{portfolio.email} <ArrowUpRight size={16} /></a>
          <div className="contact-meta">
            <span><Phone size={14} /> {portfolio.phone}</span>
            <span><MapPin size={14} /> {portfolio.university}</span>
          </div>
          <div className="contact-socials">
            <a href={portfolio.githubUrl} rel="noreferrer" target="_blank"><Github size={16} /> GitHub</a>
            <a href={portfolio.linkedinUrl} rel="noreferrer" target="_blank"><Linkedin size={16} /> LinkedIn</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="sender">Your name</label>
          <input autoComplete="name" id="sender" name="sender" placeholder="How should I address you?" required />
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" placeholder="What would you like to discuss?" />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" placeholder="A few details..." required rows={4} />
          <div className="form-bottom">
            <span>{sent ? 'Your email app should be ready.' : 'Opens your email app — no data is stored.'}</span>
            <button className="button button-primary" type="submit">{sent ? 'Compose again' : 'Send a note'} <Send size={14} /></button>
          </div>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <Link className="wordmark" to="/">AJ<span>.</span></Link>
        <span>Designed & built with curiosity by {portfolio.name}.</span>
        <a href="#top">Back to top <ArrowDown size={13} className="back-top-icon" /></a>
        <span className="footer-year">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

function ProjectDetail({ repositories, loading }: { repositories: Repository[]; loading: boolean }) {
  const { name = '' } = useParams()
  const repository = repositories.find((item) => item.name.toLowerCase() === name.toLowerCase())
  const [languages, setLanguages] = useState<string[]>([])
  const [languageError, setLanguageError] = useState<string>()
  const [languagesLoading, setLanguagesLoading] = useState(false)
  const technologies = repository
    ? [...new Set([...languages, ...repository.topics])]
    : []

  useEffect(() => {
    if (!repository) return
    let active = true
    setLanguages([])
    setLanguagesLoading(true)
    setLanguageError(undefined)
    getRepositoryLanguages(repository)
      .then((result) => {
        if (active) setLanguages(result)
      })
      .catch((error: unknown) => {
        if (active) {
          setLanguages(getRepositoryTechnologies(repository).filter((item) => !repository.topics.includes(item)))
          setLanguageError(error instanceof Error ? error.message : 'Could not load language details.')
        }
      })
      .finally(() => {
        if (active) setLanguagesLoading(false)
      })
    return () => { active = false }
  }, [repository?.full_name])

  useEffect(() => {
    const title = repository ? `${getRepositoryTitle(repository)} — ${portfolio.name}` : `${portfolio.name} — Software Developer in the making`
    const descriptionText = repository
      ? getRepositoryDescription(repository)
      : `${portfolio.name} is a Computer Science Engineering student at ${portfolio.university} exploring software development, AI, and machine learning.`
    document.title = title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (description) description.content = descriptionText
    if (openGraphTitle) openGraphTitle.content = title
    if (openGraphDescription) openGraphDescription.content = descriptionText
    return () => {
      document.title = `${portfolio.name} — Software Developer in the making`
      const defaultTitle = `${portfolio.name} — Software Developer in the making`
      const defaultDescription = `${portfolio.name} is a Computer Science Engineering student at ${portfolio.university} exploring software development, AI, and machine learning.`
      if (description) description.content = defaultDescription
      if (openGraphTitle) openGraphTitle.content = defaultTitle
      if (openGraphDescription) openGraphDescription.content = defaultDescription
    }
  }, [repository])

  if (!repository && loading) {
    return <main className="detail-page section-shell"><div aria-label="Loading project details" className="loading-projects" role="status"><span className="loader" /> Loading project details…</div></main>
  }

  if (!repository) {
    return (
      <main className="detail-page section-shell">
        <Link className="back-link" to="/#projects"><ArrowLeft size={15} /> Back to projects</Link>
        <div className="not-found"><span className="eyebrow">PROJECT NOT FOUND</span><h1>This project isn’t available.</h1><p>It may have been removed from the public GitHub profile.</p><Link className="button button-primary" to="/#projects">Browse projects <ArrowRight size={15} /></Link></div>
      </main>
    )
  }

  const demo = getRepositoryDemoUrl(repository)
  return (
    <main className="detail-page section-shell">
      <Link className="back-link" to="/#projects"><ArrowLeft size={15} /> Back to all projects</Link>
      <div className="detail-content">
        <span className="eyebrow">GITHUB REPOSITORY · {repository.full_name}</span>
        <h1>{getRepositoryTitle(repository)}</h1>
        <p className="detail-description">{getRepositoryDescription(repository)}</p>
        <div className="project-tags detail-tags">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
        {languagesLoading && <p className="detail-language-status">Loading repository language breakdown…</p>}
        {languageError && <p className="detail-language-status" role="status">Language breakdown unavailable: {languageError}</p>}
        <div className="detail-stats">
          <span><Star size={15} /> {repository.stargazers_count} stars</span>
          <span><Workflow size={15} /> {repository.forks_count} forks</span>
          <span>Updated {new Date(repository.updated_at).toLocaleDateString('en', { dateStyle: 'long' })}</span>
        </div>
        <div className="detail-actions">
          <a className="button button-primary" href={repository.html_url} rel="noreferrer" target="_blank"><Github size={16} /> View on GitHub <ArrowUpRight size={14} /></a>
          {demo && <a className="button button-quiet" href={demo} rel="noreferrer" target="_blank">Live demo <ExternalLink size={15} /></a>}
        </div>
        <div className="detail-note"><Check size={15} /> Project information is pulled from the public GitHub API and the resume where noted.</div>
      </div>
    </main>
  )
}

function NotFound() {
  return (
    <main className="detail-page section-shell">
      <div className="not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>Looks like a wrong turn.</h1><p>The page you’re looking for doesn’t exist or has moved.</p><Link className="button button-primary" to="/">Return home <ArrowRight size={15} /></Link></div>
    </main>
  )
}

function Home({ repositories, loading, error }: { repositories: Repository[]; loading: boolean; error?: string }) {
  return (
    <main id="top">
      <Hero />
      <About />
      <Skills />
      <Projects error={error} loading={loading} repositories={repositories} />
      <Journey />
      <LinkedInCallout />
      <Contact />
    </main>
  )
}

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [repositories, setRepositories] = useState<Repository[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>()
  const location = useLocation()

  useEffect(() => {
    let active = true
    getPublicRepositories().then((result) => {
      if (!active) return
      setRepositories(result.repositories)
      setError(result.error)
      setLoading(false)
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 80)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const pageUrl = `${window.location.origin}${location.pathname}`
    const openGraphUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    const openGraphImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]')
    if (canonical) canonical.href = pageUrl
    else {
      const link = document.createElement('link')
      link.rel = 'canonical'
      link.href = pageUrl
      document.head.appendChild(link)
    }
    if (openGraphUrl) openGraphUrl.content = pageUrl
    if (openGraphImage) openGraphImage.content = `${window.location.origin}${portfolio.photo}`
  }, [location.pathname])

  return (
    <>
      <Navigation theme={theme} toggleTheme={toggleTheme} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<Home error={error} loading={loading} repositories={repositories} />} path="/" />
          <Route element={<ProjectDetail loading={loading} repositories={repositories} />} path="/projects/:name" />
          <Route element={<NotFound />} path="*" />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
