import { LazyMotion, domAnimation } from 'framer-motion'
import { AboutMe } from './components/AboutMe'
import { Contact, Footer } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Grain } from './components/Grain'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Work } from './components/Work'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Grain />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Education />
        <Experience />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </LazyMotion>
  )
}
