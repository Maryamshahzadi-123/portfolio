import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import TechStrip from './components/ui/TechStrip.jsx'
import About from './components/sections/About.jsx'
import Experience from './components/sections/Experience.jsx'
import Work from './components/sections/Work.jsx'
import Skills from './components/sections/Skills.jsx'
import Education from './components/sections/Education.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechStrip />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
