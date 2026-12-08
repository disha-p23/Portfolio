import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

// App is the root component: it decides which sections appear, and in what order.
// Want to reorder the page? Just move these lines around.
export default function App() {
  return (
    <>
      <a href="#work" className="skip-link">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
