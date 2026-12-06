import Hero from '../components/Hero'
import About from '../components/About'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Education from '../components/Education'
import Recommendations from '../components/Recommendations'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
