import Hero from '../components/Hero'
import BiologicalChallenge from '../sections/BiologicalChallenge'
import About from '../sections/About'
import Technology from '../sections/Technology'
import HowItWorks from '../sections/HowItWorks'
import Capabilities from '../sections/Capabilities'
import ResearchPipeline from '../sections/ResearchPipeline'
import Impact from '../sections/Impact'
import ResearchNotes from '../sections/ResearchNotes'
import CallToAction from '../sections/CallToAction'

/** Home page — the full landing experience */
export default function Home() {
  return (
    <>
      <Hero />
      <BiologicalChallenge />
      <About />
      <Technology />
      <HowItWorks />
      <Capabilities />
      <ResearchPipeline />
      <Impact />
      <ResearchNotes />
      <CallToAction />
    </>
  )
}