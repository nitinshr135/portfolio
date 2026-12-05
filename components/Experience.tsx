import { CouchbaseMark, SpheronMark } from './CompanyMarks'

const experiences = [
  {
    title: 'Senior Software Engineer',
    company: 'Couchbase',
    brand: 'couchbase',
    location: 'Bengaluru, India (Hybrid)',
    start: 'Nov 2025',
    end: 'Present',
    description: 'Building the Couchbase Capella cloud console and the UI Platform design system',
    link: 'https://www.couchbase.com',
    achievements: [
      'Built Claude Code agentic workflows for Spec-Driven Development (SDD) and Intent-Driven Software Development (IDSD), adopted by the UI team, cutting feature spec-to-PR time by more than 40% and automating 60% of unit test generation',
      'Owned and built 12+ foundational design-system components from Figma with a11y alignment and unified Storybook patterns, adopted across entire Couchbase Capella pages',
      'Hardened the production UI against supply-chain and injection attacks, resolving 10+ critical vulnerabilities via Sentry monitoring and monthly dependency audits',
      'Built the OpenTelemetry export UI (Datadog, Dynatrace, OTLP), now used by 5+ major customer orgs, replacing a support-assisted setup and cutting configuration time from days to minutes',
      'Migrated 15+ critical pages from Svelte to React via Module Federation, improving LCP by ~25% and TBT by ~30%. Refactored hooks across ~2,000 files with zero regressions',
      'Shipped 100+ PRs and resolved 27 critical bugs. Mentored and onboarded engineers through code reviews, pairing and design discussions, and helped set frontend coding standards',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Svelte',
      'Redux Toolkit',
      'React Router 7',
      'TanStack Query/Table',
      'Tailwind',
      'Chart.js',
      'Jest',
      'Cypress',
      'MSW',
      'Storybook',
      'OpenTelemetry',
      'Datadog',
      'Sentry',
      'AWS',
      'Docker',
      'Figma',
      'Claude Code',
    ],
  },
  {
    title: 'Senior Frontend Developer',
    company: 'Spheron Network',
    brand: 'spheron',
    location: 'Bengaluru, India (Remote)',
    start: 'Aug 2021',
    end: 'Oct 2025',
    description: 'Built Spheron Network from scratch',
    link: 'https://www.spheron.network',
    achievements: [
      'Owned and delivered Spheron’s flagship Console and Provider apps end-to-end, implementing SSR Next.js features, React Server Components, sockets for real-time updates, and multi-chain payments',
      'Designed and published 5+ reusable SDKs and npm packages, enabling integrations with external apps and accelerating developer adoption',
      'Replatformed a legacy React app to Next.js with server-side rendering, improving FCP by 30%, boosting SEO visibility, and delivering Core Web Vitals gains of LCP +28%, INP +35%, and CLS <0.1',
      'Built and maintained a reusable UI component library, driving consistency across internal and public-facing apps',
      'Integrated Web3 payments via MetaMask, Phantom, and WalletConnect across Ethereum, Polygon, Solana, and Arbitrum, enabling 10K+ monthly transactions',
      'Implemented automated testing using Jest, reducing production bugs by 60% and ensuring scalable code quality',
    ],
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Redux',
      'Tailwind',
      'MongoDB',
      'Web3 APIs',
      'Stripe',
      'Docker',
      'Figma',
      'Atlassian Suite',
      'Vercel',
      'CI/CD',
    ],
  },
  {
    title: 'Programmer Analyst',
    company: 'Cognizant',
    brand: '',
    location: 'Chennai, India',
    start: 'Aug 2020',
    end: 'Aug 2021',
    description: 'Provided technical support and enhancements for enterprise platforms',
    link: 'https://www.cognizant.com',
    achievements: [
      'Delivered technical enhancements and support for enterprise platforms including ServiceNow and Oracle E-Business Suite, utilizing HTML, React, JavaScript, CSS, and SQL/PLSQL for configuration and data handling',
      'Maintained clear documentation of incidents, resolutions, and SOPs to enable efficient, repeatable issue handling',
    ],
    techStack: ['HTML', 'React', 'JavaScript', 'CSS', 'SQL', 'PLSQL', 'ServiceNow', 'Oracle E-Business Suite'],
  },
]

const marks: Record<string, typeof CouchbaseMark> = { couchbase: CouchbaseMark, spheron: SpheronMark }

const Experience = () => {
  return (
    <section id="experience" className="section paper-2" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head">
          <h2 id="experience-title">Work experience</h2>
          <p className="lead">
            My professional journey spanning 6+ years in software development, from leading Web3 platform development
            to building cloud database experiences at Couchbase.
          </p>
        </div>

        <ol className="roles" reversed>
          {experiences.map((experience, index) => (
            <li
              key={`${experience.company}-${experience.title}`}
              className={['role', index === 0 ? 'role--lead' : '', experience.brand ? `role--${experience.brand}` : '']
                .filter(Boolean)
                .join(' ')}
            >
              <div className="role__when">
                <p className="role__year">
                  <time>{experience.start.slice(-4)}</time>
                </p>
                <p className="label">
                  <time>{experience.start}</time> to{' '}
                  {experience.end === 'Present' ? 'present' : <time>{experience.end}</time>}
                  <br />
                  {experience.location}
                </p>
              </div>

              <div className="role__body">
                <div>
                  <h3 className="role__title">{experience.title}</h3>
                  <p className="role__company">
                    <a
                      className={experience.brand ? `company-link brand-name brand-${experience.brand}` : 'company-link brand-name'}
                      href={experience.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {(() => {
                        const Mark = marks[experience.brand]
                        return Mark ? <Mark className="brand-mark" /> : null
                      })()}
                      {experience.company}
                    </a>
                  </p>
                </div>
                <p className="role__desc">{experience.description}</p>

                <div>
                  <h4>Key achievements</h4>
                  <ul className="bullets">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4>Tech stack</h4>
                  <ul className="stack-list">
                    {experience.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
