import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  MoveUpRight,
  Send,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import {
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  roles,
  services,
  skills,
  type Project,
} from './data/portfolio'

const navigation = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
] as const

const filters = ['All work', ...new Set(projects.map((project) => project.category))]

const appear = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

function SectionHeading({
  eyebrow,
  title,
  note,
  light = false,
}: {
  eyebrow: string
  title: ReactNode
  note?: string
  light?: boolean
}) {
  return (
    <motion.div
      className={`section-heading${light ? ' section-heading-light' : ''}`}
      variants={appear}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <div>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </motion.div>
  )
}

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: Project
  onSelect: (project: Project) => void
  index: number
}) {
  return (
    <motion.article
      className="project-card"
      variants={appear}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay: index * 0.07 }}
    >
      <button
        className={`project-art art-${project.color}`}
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`View details for ${project.title}`}
      >
        <span className="art-index">PROJECT / {project.number}</span>
        <span className="art-sun" />
        <span className="art-window">
          <span className="window-top"><i /><i /><i /></span>
          <span className="window-layout">
            <i className="window-sidebar" />
            <i className="window-main"><b /><b /><b /></i>
          </span>
        </span>
        <span className="art-open"><ArrowUpRight size={19} /></span>
      </button>
      <div className="project-meta">
        <div>
          <span className="project-category">{project.category} <span>·</span> Sample concept</span>
          <h3>{project.title}</h3>
        </div>
        <button
          className="icon-button project-details"
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Read ${project.title} details`}
        >
          <ArrowUpRight size={18} />
        </button>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
    </motion.article>
  )
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!project) return
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    const focusable = Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    )
    focusable[0]?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('dialog-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('dialog-open')
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.section
            ref={dialogRef}
            className="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <button className="icon-button dialog-close" onClick={onClose} aria-label="Close project details" type="button">
              <X size={20} />
            </button>
            <p className="eyebrow"><span />PROJECT / {project.number} · SAMPLE CONCEPT</p>
            <h2 id="dialog-title">{project.title}</h2>
            <p className="dialog-intro">{project.description}</p>
            <div className="dialog-tags tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            <div className="project-story">
              <div><h3>Objective</h3><p>{project.objective}</p></div>
              <div><h3>Process</h3><p>{project.process}</p></div>
              <div><h3>Challenge</h3><p>{project.challenge}</p></div>
              <div><h3>Solution</h3><p>{project.solution}</p></div>
            </div>
            <div className="dialog-actions">
              <a className="button button-primary" href={project.sourceUrl} target="_blank" rel="noreferrer">
                <Github size={16} /> Source placeholder <ArrowUpRight size={15} />
              </a>
              {project.liveUrl && (
                <a className="button button-quiet" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const [roleIndex, setRoleIndex] = useState(0)
  const [filter, setFilter] = useState('All work')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [formNotice, setFormNotice] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The selected theme still works for this page when storage is unavailable.
    }
  }, [theme])

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2800)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -58% 0px', threshold: [0, 0.15, 0.4, 0.7] },
    )
    sections.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const visibleProjects = filter === 'All work'
    ? projects
    : projects.filter((project) => project.category === filter)

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const body = `From: ${name} (${email})\n\n${message}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setFormNotice('Your email app should open with this message ready to send.')
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Your Name, home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">Y<span>.</span></span>
          <span className="brand-name">YOUR NAME <i> / PORTFOLIO</i></span>
        </a>
        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a
              href={`#${id}`}
              className={activeSection === id ? 'nav-active' : ''}
              key={id}
              onClick={() => setMenuOpen(false)}
            >{label}</a>
          ))}
          <a className="nav-resume" href={profile.resumePath} download>Resume <ArrowDown size={13} /></a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <div className="header-controls">
          <button
            className="theme-toggle icon-button"
            type="button"
            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="mobile-toggle icon-button"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <span /> AVAILABLE FOR OPPORTUNITIES
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.65 }}>
                Making ideas<br />work <em>beautifully.</em>
              </motion.h1>
              <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                Hey, I’m <strong>{profile.name}</strong> — a{' '}
                <span className="role-word" aria-live="polite">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roles[roleIndex]}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >{roles[roleIndex]}</motion.span>
                  </AnimatePresence>
                </span>
                {' '}who cares about the details behind useful digital experiences.
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
                <a className="button button-outline" href={profile.resumePath} download>Resume starter <ArrowDown size={16} /></a>
              </motion.div>
              <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                <span>FIND ME ELSEWHERE</span>
                <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17} /></a>
                <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
                <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}><Mail size={17} /></a>
              </motion.div>
            </div>
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.96, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-cross cross-one">+</div>
              <div className="visual-cross cross-two">+</div>
              <div className="visual-card">
                <div className="visual-card-top"><span>CREATIVE ENGINEERING</span><ArrowUpRight size={16} /></div>
                <div className="visual-monogram">Y<span>.</span></div>
                <div className="visual-card-bottom"><span>DESIGN WITH INTENT</span><span>✳ 2025—∞</span></div>
              </div>
              <div className="float-note note-code"><Code2 size={15} /><span>thoughtful<br />by design</span></div>
              <div className="float-note note-live"><span className="live-dot" /> OPEN TO WORK</div>
            </motion.div>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
          <span className="hero-coordinate">01 / 06 — PORTFOLIO</span>
        </section>

        <section className="intro-strip" aria-label="Introduction">
          <div className="intro-label"><Sparkles size={16} /> A LITTLE ABOUT MY APPROACH</div>
          <p>Good software should feel <span>effortless to use</span> and <span>meaningful to make.</span></p>
          <span className="intro-index">[ 01 — 06 ]</span>
        </section>

        <section className="content-section about-section" id="about">
          <div className="section-inner">
            <SectionHeading eyebrow="A BIT ABOUT ME" title={<>Curious mind.<br /><span>Considered work.</span></>} note="A little context on what I do, what I value, and where I’m headed." />
            <div className="about-grid">
              <motion.div className="about-copy" variants={appear} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <p className="about-lead">{profile.introduction}</p>
                <p>{profile.about}</p>
                <div className="about-facts">
                  <div><span className="fact-label">CURRENTLY</span><strong>{profile.experience}</strong></div>
                  <div><span className="fact-label">EDUCATION</span><strong>{profile.education}</strong></div>
                  <div><span className="fact-label">BASED IN</span><strong>{profile.location}</strong></div>
                </div>
                <a className="text-link" href="#contact">A bit more about me <ArrowRight size={16} /></a>
              </motion.div>
              <motion.div className="about-side" variants={appear} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <div className="about-note">
                  <div className="note-symbol">“</div>
                  <p>I believe the best solutions start with good questions, honest collaboration, and room to keep learning.</p>
                  <span>PERSONAL PRINCIPLE / 001</span>
                </div>
                <div className="about-stat-grid">
                  <div><strong>—</strong><span>YEARS OF<br />EXPERIENCE</span></div>
                  <div><strong>—</strong><span>PROJECTS<br />COMPLETED</span></div>
                  <p>Replace dashes with your real numbers—or remove this block.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-inner">
            <SectionHeading eyebrow="TOOLS OF THE TRADE" title={<>Curiosity, meet<br /><span>capability.</span></>} note="A flexible toolkit for going from first thought to finished product. Skills below are editable examples, not proficiency claims." />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <motion.article className="skill-card" key={group.title} variants={appear} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }}>
                  <div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="skill-count">0{index + 1}</span></div>
                  <h3>{group.title}</h3>
                  <div className="skill-list">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section content-section" id="projects">
          <div className="section-inner">
            <SectionHeading eyebrow="SELECTED WORK" title={<>A few things<br /><span>in the making.</span></>} note="Sample concepts to show how projects can be presented. Swap them for your own work before publishing." light />
            <div className="project-toolbar">
              <span className="project-count"><span>{String(visibleProjects.length).padStart(2, '0')}</span> PROJECTS / PORTFOLIO</span>
              <div className="project-filters" aria-label="Filter projects">
                {filters.map((item) => (
                  <button className={filter === item ? 'filter-active' : ''} type="button" key={item} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>
                ))}
              </div>
            </div>
            <motion.div className="projects-grid" layout>
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <ProjectCard key={project.title} project={project} index={index} onSelect={setSelectedProject} />
                ))}
              </AnimatePresence>
            </motion.div>
            <div className="projects-endline"><span>MORE IN PROGRESS</span><span>SCROLL TO DISCOVER <ArrowDownRight size={15} /></span></div>
          </div>
        </section>

        <section className="content-section experience-section" id="experience">
          <div className="section-inner">
            <SectionHeading eyebrow="THE JOURNEY SO FAR" title={<>Experience that<br /><span>keeps evolving.</span></>} note="Add the real roles, internships, freelance work, and contributions that brought you here." />
            <div className="timeline">
              {experience.map((item, index) => (
                <motion.article className="timeline-entry" key={`${item.title}-${index}`} variants={appear} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
                  <span className="timeline-period">{item.period}</span>
                  <div className="timeline-content">
                    <span className="timeline-org">{item.organization}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="editable-label"><BriefcaseBusiness size={13} /> EDITABLE PLACEHOLDER</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section content-section" id="education">
          <div className="section-inner">
            <SectionHeading eyebrow="LEARNING & RECOGNITION" title={<>Built on a love<br /><span>of learning.</span></>} note="Formal education, self-directed learning, and milestones worth remembering." />
            <div className="learning-grid">
              <div className="learning-column">
                <div className="subsection-title"><GraduationCap size={18} /><h3>Education</h3><span>01</span></div>
                {education.map((item, index) => (
                  <article className="learning-card" key={`${item.title}-${index}`}>
                    <span className="learning-date">{item.period}</span>
                    <h4>{item.title}</h4>
                    <p>{item.organization}</p>
                    <p className="learning-detail">{item.detail}</p>
                    <span className="editable-label">EDITABLE PLACEHOLDER</span>
                  </article>
                ))}
              </div>
              <div className="learning-column" id="certifications">
                <div className="subsection-title"><Sparkles size={17} /><h3>Certifications</h3><span>02</span></div>
                {certifications.map((item, index) => (
                  <article className="learning-card certification-card" key={`${item.title}-${index}`}>
                    <span className="certificate-badge"><Check size={16} /></span>
                    <span className="learning-date">{item.date}</span>
                    <h4>{item.title}</h4>
                    <p>{item.organization}</p>
                    <p className="learning-detail">{item.credential}</p>
                    {item.url && <a className="text-link" href={item.url} target="_blank" rel="noreferrer">Verify credential <ArrowUpRight size={14} /></a>}
                    <span className="editable-label">EDITABLE PLACEHOLDER</span>
                  </article>
                ))}
                <div className="subsection-title achievement-title"><Sparkles size={17} /><h3>Achievements</h3><span>03</span></div>
                {achievements.map((item, index) => (
                  <article className="achievement-card" key={`${item.title}-${index}`}>
                    <span className="learning-date">{item.date}</span>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                    <span className="editable-label">EDITABLE PLACEHOLDER</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="services-section content-section">
          <div className="section-inner">
            <SectionHeading eyebrow="WHAT I CAN HELP WITH" title={<>Small details.<br /><span>Big picture.</span></>} note="A few ways I like to turn technology into something genuinely useful." light />
            <div className="services-grid">
              {services.map((service, index) => (
                <motion.article className="service-item" key={service.title} variants={appear} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ArrowUpRight className="service-arrow" size={16} />
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section content-section" id="contact">
          <div className="section-inner">
            <SectionHeading eyebrow="HAVE A GOOD ONE IN MIND?" title={<>Let’s make<br /><span>something matter.</span></>} note="Have a project, a role, or just a thought to share? My inbox is open." />
            <div className="contact-grid">
              <div className="contact-copy">
                <p>Good things start with a conversation. Tell me what you’re working on and we’ll take it from there.</p>
                <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<MoveUpRight size={17} /></a>
                <div className="contact-details">
                  <div><span>LOCATION</span><strong>{profile.location}</strong></div>
                  <div><span>ELSEWHERE</span><div className="contact-socials">
                    <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
                  </div></div>
                </div>
              </div>
              <form className="contact-form" onSubmit={submitContact}>
                <div className="form-row">
                  <label>Your name<input name="name" type="text" autoComplete="name" placeholder="How should I address you?" required maxLength={100} /></label>
                  <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
                </div>
                <label>Subject<input name="subject" type="text" placeholder="What’s this about?" required maxLength={150} /></label>
                <label>Your message<textarea name="message" rows={4} placeholder="A few words to get us started..." required minLength={10} maxLength={4000} /></label>
                <div className="form-bottom">
                  <p>{formNotice || 'This opens your email app — your message stays on your device.'}</p>
                  <button className="button button-primary" type="submit">Write a message <Send size={15} /></button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <a href="#top" className="brand" aria-label="Back to top">
            <span className="brand-mark">Y<span>.</span></span>
            <span className="brand-name">YOUR NAME <i> / PORTFOLIO</i></span>
          </a>
          <p>Building thoughtfully. Learning constantly.</p>
          <a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>DESIGNED WITH INTENTION <span className="footer-star">✳</span></span>
          <a href={`mailto:${profile.email}`}>SAY HELLO <ArrowUpRight size={13} /></a>
        </div>
      </footer>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default App
