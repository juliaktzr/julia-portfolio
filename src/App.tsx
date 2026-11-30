import { LazyMotion, domAnimation } from 'framer-motion'
import { useEffect } from 'react'
import { AboutMe } from './components/AboutMe'
import { PegaPage, WitnessPage } from './components/CaseStudyPage'
import { Contact, Footer } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Grain } from './components/Grain'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { PhotoDivider } from './components/PhotoDivider'
import { Work } from './components/Work'
import { dividers, pegaPage, witnessPage } from './content'

/** The path without a trailing slash, so /work/pega/ matches too. */
const path = window.location.pathname.replace(/\/+$/, '') || '/'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <Grain />
      <Nav />
      <main id="main">
        {path === pegaPage.path ? <PegaPage /> : path === witnessPage.path ? <WitnessPage /> : <Home />}
      </main>
      <Footer />
    </LazyMotion>
  )
}

function Home() {
  // Arriving from a case study at /#about: the section didn't exist when the browser tried to scroll.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [])
  return (
    <>
      <Hero />
      <Work />
      <PhotoDivider photo={dividers.education} />
      <Education />
      <Experience />
      <PhotoDivider photo={dividers.about} />
      <AboutMe />
      <Contact />
    </>
  )
}
