import Navbar from './Navbar'
import { CouchbaseMark, SpheronMark } from './CompanyMarks'

const Hero = () => {
  return (
    <header className="sheet">
      <Navbar />
      <section id="home" className="hero container" aria-labelledby="hero-name">
        <div className="hero__head">
          <h1 id="hero-name" className="hero__name">
            Hi, I’m Nitin Sharma.
          </h1>
          <p className="hero__name hero__overprint" aria-hidden="true">
            Hi, I’m Nitin Sharma.
          </p>
        </div>

        <div className="hero__text">
          <p className="lead">
            Built{' '}
            <span className="brand-spheron">
              <SpheronMark className="brand-mark" />
              Spheron Network
            </span>{' '}
            from scratch as its founding engineer, scaled it to 50K+ active users and took it to its crypto token
            launch.
          </p>
          <div className="hero__actions">
            <a className="btn" href="mailto:nitinshr135@gmail.com">
              Get in touch
            </a>
            <a className="link" href="/Nitin-Sharma-Resume.pdf" download="Nitin-Sharma-Resume.pdf">
              Download resume
            </a>
            <a className="link" href="https://www.linkedin.com/in/nitinshr135" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="link" href="https://github.com/nitinshr135" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <p className="hero__figure">
          <b>
            Senior Software Engineer at{' '}
            <span className="hero__company">
              Couchbase
              <CouchbaseMark className="hero__logo" />
            </span>
          </b>
          <span>Building the Capella cloud console and its design system</span>
        </p>
      </section>
    </header>
  )
}

export default Hero
