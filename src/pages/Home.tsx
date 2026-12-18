import { useState } from 'react'
import { Hero } from '../components/Hero'
import {
  About, Achievements, Programs, Method, Spotlight, Athletes, Testimonials, BlogPreview, Contact
} from '../components/Sections'

export default function Home() {
  const [program, setProgram] = useState('')
  return (
    <>
      <Hero />
      <About />
      <Achievements />
      <Programs onPick={setProgram} />
      <Method />
      <Spotlight />
      <Athletes />
      <Testimonials />
      <BlogPreview />
      <Contact program={program} onProgramChange={setProgram} />
    </>
  )
}
