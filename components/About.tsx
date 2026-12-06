import { CouchbaseMark, SpheronMark } from './CompanyMarks'

// Recent results first: two from Couchbase, then the design systems built at Couchbase and Spheron
const achievements = [
  {
    figure: '40%+',
    line: 'faster from feature spec to PR with Claude Code agentic workflows adopted by the UI team, with 60% of unit test generation automated',
    companies: ['couchbase'],
    when: '2025 to present',
  },
  {
    figure: 'Days to minutes',
    line: 'to set up OpenTelemetry exports (Datadog, Dynatrace, OTLP), now used by 5+ major customer orgs in place of a support-assisted setup',
    companies: ['couchbase'],
    when: '2025 to present',
  },
  {
    figure: 'Two design systems',
    line: 'built for both Couchbase Capella and Spheron Network: 12+ accessible components from Figma with unified Storybook patterns, adopted across every Capella page, and the reusable UI library behind Spheron’s internal and public-facing apps',
    companies: ['couchbase', 'spheron'],
    when: '2021 to present',
  },
]

const companies = {
  couchbase: { name: 'Couchbase', Mark: CouchbaseMark },
  spheron: { name: 'Spheron Network', Mark: SpheronMark },
} as const

const About = () => {
  return (
    <section id="about" className="section section--l" aria-labelledby="about-title">
      <div className="container cols">
        <h2 id="about-title" className="col-head">
          About me
        </h2>
        <p className="col-body statement">
          I build the consoles and design systems people run their infrastructure on, and lately the AI workflows
          that help my team ship them faster. Right now I’m at <span className="brand-couchbase">Couchbase</span>,
          working on Capella. Before that, I spent four years as the founding engineer at{' '}
          <span className="brand-spheron">Spheron Network</span>.
        </p>

        <h3 className="col-head">Key achievements</h3>
        <ul className="col-body achievements">
          {achievements.map((achievement) => (
            <li key={achievement.figure}>
              <p className="achievement__figure">{achievement.figure}</p>
              <p>{achievement.line}</p>
              <p className="label">
                {achievement.companies.map((key, index) => {
                  const { name, Mark } = companies[key as keyof typeof companies]
                  return (
                    <span key={key}>
                      {index > 0 && ' and '}
                      <span className={`brand-name brand-${key}`}>
                        <Mark className="brand-mark" />
                        {name}
                      </span>
                    </span>
                  )
                })}
                , <span className="nowrap">{achievement.when}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
