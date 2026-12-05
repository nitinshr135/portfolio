'use client'

import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Svelte', 'Redux Toolkit', 'TanStack Query/Table', 'React Router', 'react-hook-form', 'Tailwind', 'Storybook'],
  },
  {
    id: 'backend',
    title: 'Backend & databases',
    skills: ['Python', 'GraphQL', 'REST', 'WebSockets', 'MongoDB', 'Redis'],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: ['Jest', 'Cypress', 'MSW'],
  },
  {
    id: 'platforms',
    title: 'Platforms',
    skills: ['AWS', 'Datadog', 'Sentry', 'Aikido', 'Docker', 'Vercel', 'Web3.js', 'Ethers.js'],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Figma', 'Atlassian Suite', 'Linear', 'Cursor', 'Claude Code'],
  },
]

const additionalExpertise = [
  'SSR/SSG',
  'Performance Optimization',
  'Responsive Design',
  'API Integration',
  'Payment Gateways',
  'Authentication',
  'Security Best Practices',
  'Agile Methodologies',
  'Code Review',
  'Technical Documentation',
  'Mentoring',
  'Project Management',
]

const Skills = () => {
  const [selected, setSelected] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const panels = useRef<(HTMLDivElement | null)[]>([])

  // Unselected panels stay findable with the browser's find-in-page: hidden="until-found"
  // reveals a match, and beforematch selects that panel's tab. Browsers without it keep plain hidden.
  useEffect(() => {
    panels.current.forEach((panel, index) => {
      if (panel && index !== selected) panel.setAttribute('hidden', 'until-found')
    })
  }, [selected])

  useEffect(() => {
    const cleanups = panels.current.map((panel, index) => {
      if (!panel) return () => {}
      const onMatch = () => setSelected(index)
      panel.addEventListener('beforematch', onMatch)
      return () => panel.removeEventListener('beforematch', onMatch)
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = skillCategories.length - 1
    let next = selected
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = selected === last ? 0 : selected + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = selected === 0 ? last : selected - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="skills" className="section section--l" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <h2 id="skills-title">Technical skills</h2>
          <p className="lead">
            A comprehensive overview of my technical expertise across various domains of software development.
          </p>
        </div>

        <div className="specimen__tabs" role="tablist" aria-label="Skill areas" onKeyDown={onKeyDown}>
          {skillCategories.map((category, index) => (
            <button
              key={category.id}
              ref={(el) => {
                tabs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`skills-tab-${category.id}`}
              aria-selected={selected === index}
              aria-controls={`skills-panel-${category.id}`}
              tabIndex={selected === index ? 0 : -1}
              className="specimen__tab"
              onClick={() => setSelected(index)}
            >
              {category.title}
            </button>
          ))}
        </div>

        {skillCategories.map((category, index) => (
          <div
            key={category.id}
            ref={(el) => {
              panels.current[index] = el
            }}
            role="tabpanel"
            id={`skills-panel-${category.id}`}
            aria-labelledby={`skills-tab-${category.id}`}
            hidden={selected !== index}
            className="specimen__panel"
          >
            <p className="specimen__count">
              <b>{category.skills.length}</b>
              <span className="label">technologies</span>
            </p>
            <ul className="specimen__list">
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="expertise cols">
          <div className="col-head">
            <h3>Additional expertise</h3>
            <p className="label">Specialized knowledge and best practices in modern web development</p>
          </div>
          <ul className="col-body expertise__list">
            {additionalExpertise.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Skills
