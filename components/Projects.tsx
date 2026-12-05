const projects = [
  {
    title: 'SAHAYAK',
    subtitle: 'Smart India Hackathon 2019 Winning Project',
    description:
      'A full-stack mobile solution connecting NGOs, NRCs, and medical camps for real-time referrals of malnourished children, with centralized health tracking. This was a closed-source project submitted to the Government of India as part of the Smart India Hackathon.',
    highlights: [
      'Presented to Hon’ble Prime Minister Shri Narendra Modi via video conferencing as team lead',
      'Real-time health data tracking and referral system',
      'Mobile-first design for field workers',
      'Centralized database for health monitoring',
    ],
    techStack: ['React Native', 'Firebase', 'Node.js', 'Google Maps API', 'MongoDB', 'ImageJ', 'GitHub'],
    links: { github: null, live: null },
    badge: 'Winner',
  },
  {
    title: 'ExamStudio',
    subtitle: 'Exam platform, 2023',
    description:
      'An end-to-end exam conducting platform built with Next.js, TypeScript, and Appwrite. It enables secure creation, sharing, and participation of exams, with graphical result analytics and an answer key.',
    highlights: [
      'Secure exam creation, sharing and participation',
      'Graphical result analytics and answer key',
      'Maintains confidentiality and integrity of assessments',
      'Real-time exam management',
    ],
    techStack: ['Next.js', 'TypeScript', 'Appwrite', 'Tailwind CSS'],
    links: { github: 'https://github.com/nitinshr135/exam-studio', live: 'https://exam-studio.vercel.app' },
    badge: 'Live',
  },
  {
    title: 'Spheron Console',
    subtitle: 'Web3 Infrastructure Platform',
    description:
      'Spheron’s flagship Console and Provider apps, owned and delivered end-to-end: SSR Next.js features, React Server Components, sockets for real-time updates, and multi-chain payments.',
    highlights: [
      '10K+ monthly transactions through multi-chain Web3 payments',
      'Replatformed to Next.js with SSR, improving FCP by 30%',
      'Core Web Vitals gains of LCP +28%, INP +35%, and CLS <0.1',
      'Payments via MetaMask, Phantom, and WalletConnect',
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Redux', 'Tailwind', 'MongoDB', 'Web3 APIs', 'Stripe', 'Vercel'],
    links: { github: null, live: null },
    badge: '2021 to 2025',
  },
  {
    title: 'Web3 SDK',
    subtitle: 'Open Source Developer Tools',
    description:
      'Reusable SDKs and npm packages that let external apps integrate with Spheron, accelerating developer adoption.',
    highlights: [
      '5+ SDKs and npm packages published',
      'Multi-chain support (Ethereum, Polygon, Solana, Arbitrum)',
      'Wallet integration (MetaMask, Phantom, WalletConnect)',
    ],
    techStack: ['TypeScript', 'Web3.js', 'Ethers.js', 'NPM', 'GitHub', 'Documentation'],
    links: { github: null, live: 'https://www.npmjs.com/package/@spheron/protocol-sdk' },
    badge: 'Open source',
  },
]

const otherProjects = [
  {
    title: 'Technical Content Writing',
    description: '50+ in-depth articles on GeeksforGeeks covering Java and JavaScript',
    link: 'https://geeksforgeeks.org/nitinsharma/contributions',
  },
  {
    title: 'NPM Packages',
    description: 'Reusable SDKs and packages for UI components and Web3 utilities',
    link: 'https://www.npmjs.com/~nitinshr135',
  },
  {
    title: 'Decentralized Storage',
    description: 'IPFS, Arweave, and Filecoin integrations at Spheron',
    link: null,
  },
]

const Projects = () => {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-title">Featured projects</h2>
          <p className="lead">
            A showcase of my most impactful projects, from hackathon winners to production applications serving
            thousands of users.
          </p>
        </div>

        <ul className="projects">
          {projects.map((project, index) => (
            <li key={project.title} className={index === 0 ? 'project project--lead' : 'project'}>
              <div className="project__top">
                <div className="project__name">
                  <h3>{project.title}</h3>
                  <span className={project.badge === 'Winner' ? 'project__status project__status--mark' : 'project__status'}>
                    {project.badge}
                  </span>
                </div>
                <p className="project__sub">{project.subtitle}</p>
              </div>

              <p>{project.description}</p>

              <div>
                <h4>Key highlights</h4>
                <ul className="bullets">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4>Tech stack</h4>
                <ul className="stack-list">
                  {project.techStack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              {(project.links.github || project.links.live) && (
                <div className="project__links">
                  {project.links.github && (
                    <a className="link" href={project.links.github} target="_blank" rel="noopener noreferrer">
                      View code
                    </a>
                  )}
                  {project.links.live && (
                    <a className="link" href={project.links.live} target="_blank" rel="noopener noreferrer">
                      {project.title === 'Web3 SDK' ? 'View package' : 'Live demo'}
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="more cols">
          <h3 className="col-head">Other notable projects</h3>
          <div className="col-body">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">What it is</th>
                  <th scope="col">
                    <span className="visually-hidden">Link</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {otherProjects.map((project) => (
                  <tr key={project.title}>
                    <td>{project.title}</td>
                    <td>{project.description}</td>
                    <td>
                      {project.link && (
                        <a className="link" href={project.link} target="_blank" rel="noopener noreferrer">
                          View details
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
