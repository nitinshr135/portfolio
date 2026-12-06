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

// The section pins and scrolling walks through the areas, where there is room for it
const PIN_QUERY = '(min-width: 60rem) and (min-height: 640px)'
const count = skillCategories.length

const Skills = () => {
  const [selected, setSelected] = useState(0)
  const [pinned, setPinned] = useState(false)
  const pinnedRef = useRef(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const panels = useRef<(HTMLDivElement | null)[]>([])

  // Where in the page a given area sits along the pinned track
  const scrollToStep = (index: number, behavior: ScrollBehavior) => {
    const track = trackRef.current
    if (!track) return
    const range = track.offsetHeight - window.innerHeight
    const top = window.scrollY + track.getBoundingClientRect().top + ((index + 0.5) / count) * range
    window.scrollTo({ top, behavior })
  }

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY)
    const update = () => {
      pinnedRef.current = query.matches
      setPinned(query.matches)
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // While pinned, the scroll position inside the track picks the area
  useEffect(() => {
    if (!pinned) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const track = trackRef.current
        if (!track) return
        const range = track.offsetHeight - window.innerHeight
        if (range <= 0) return
        const progress = Math.min(1, Math.max(0, -track.getBoundingClientRect().top / range))
        setSelected(Math.min(count - 1, Math.floor(progress * count)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pinned])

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
      const onMatch = () => {
        setSelected(index)
        // keep the scroll position in step with the area the match is in
        if (pinnedRef.current) requestAnimationFrame(() => scrollToStep(index, 'instant' as ScrollBehavior))
      }
      panel.addEventListener('beforematch', onMatch)
      return () => panel.removeEventListener('beforematch', onMatch)
    })
    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  // A click or key picks an area; while pinned it also moves the page to that area's place on the track
  const choose = (index: number) => {
    setSelected(index)
    if (pinned) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      scrollToStep(index, (reduce ? 'instant' : 'smooth') as ScrollBehavior)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = count - 1
    let next = selected
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = selected === last ? 0 : selected + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = selected === 0 ? last : selected - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    choose(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id="skills" className="section section--l skills" aria-labelledby="skills-title">
      <div className="skills__track" ref={trackRef} style={{ ['--steps' as string]: count }}>
        <div className="skills__pin">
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
                  onClick={() => choose(index)}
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
          </div>
        </div>
      </div>

      <div className="container">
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
