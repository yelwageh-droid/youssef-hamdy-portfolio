import { useEffect } from 'react'
import ContactUs from '../components/home/ContactUs.jsx'
import Experience from '../components/home/Experience.jsx'
import Hero from '../components/home/Hero.jsx'
import Projects from '../components/home/Projects.jsx'
import Skills from '../components/home/Skills.jsx'
import Footer from '../components/layout/Footer.jsx'
import Navbar from '../components/layout/Navbar.jsx'

function Home() {
  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal-on-scroll')

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <ContactUs />
      </main>
      <Footer />
    </div>
  )
}

export default Home