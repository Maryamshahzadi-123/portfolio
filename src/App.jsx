import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import ChatBot from './components/ui/ChatBot.jsx'
import Loader from './components/ui/Loader.jsx'
import ScrollProgress from './components/ui/ScrollProgress.jsx'
import Services from './components/sections/Services.jsx'
import Education from './components/sections/Education.jsx'
import About from './components/sections/About.jsx'
import Experience from './components/sections/Experience.jsx'
import Work from './components/sections/Work.jsx'
import Skills from './components/sections/Skills.jsx'
import Contact from './components/sections/Contact.jsx'

export default function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Work />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </>
  )
}
