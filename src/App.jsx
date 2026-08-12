import React, { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Archivements from './components/Archivements'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const App = () => {
  const appRef = useRef(null)

  useGSAP(
    () => {
      const fadeInUp = (targets, vars = {}) => {
        gsap.from(targets, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          ...vars,
        })
      }

      gsap.from('.navbar', {
        y: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      heroTl
        .from('.hero-intro', { y: 24, opacity: 0, duration: 0.7 })
        .from('.hero-title', { y: 60, opacity: 0, duration: 0.9 }, '-=0.45')
        .from('.hero-role', { y: 28, opacity: 0, duration: 0.7 }, '-=0.45')
        .from('.hero-description', { y: 28, opacity: 0, duration: 0.7 }, '-=0.4')
        .from('.hero-buttons', { y: 18, opacity: 0, duration: 0.7 }, '-=0.35')
        .from('.hero-circle', { scale: 0.88, opacity: 0, duration: 1 }, '-=0.65')

      gsap.to('.scroll-progress span', {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'max',
          scrub: 0.2,
        },
      })

      gsap.utils.toArray('.section-heading').forEach((heading) => {
        const title = heading.querySelector('h2')
        const kicker = heading.querySelector('p')

        fadeInUp(kicker, {
          scrollTrigger: {
            trigger: heading,
            start: 'top 78%',
          },
          y: 18,
          duration: 0.6,
        })

        fadeInUp(title, {
          scrollTrigger: {
            trigger: heading,
            start: 'top 78%',
          },
          y: 24,
          duration: 0.75,
          delay: 0.05,
        })
      })

      fadeInUp('.about-text p', {
        scrollTrigger: {
          trigger: '.about-content',
          start: 'top 75%',
        },
        stagger: 0.12,
      })

      fadeInUp('.about-info .info-card', {
        scrollTrigger: {
          trigger: '.about-info',
          start: 'top 75%',
        },
        stagger: 0.12,
      })

      ;['.skill-card', '.project-card', '.achievement-card', '.experience-item', '.education-item'].forEach(
        (selector) => {
          gsap.utils.toArray(selector).forEach((item) => {
            gsap.from(item, {
              y: 50,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 82%',
              },
            })
          })
        }
      )

      fadeInUp('.contact-text', {
        scrollTrigger: {
          trigger: '.contact',
          start: 'top 74%',
        },
        delay: 0.05,
      })

      fadeInUp('.contact-links', {
        scrollTrigger: {
          trigger: '.contact',
          start: 'top 74%',
        },
        delay: 0.15,
      })

      fadeInUp('.footer', {
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 90%',
        },
        y: 24,
      })
    },
    { scope: appRef }
  )

  return (
    <div ref={appRef} className="portfolio-shell">
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Archivements />
      <Contact />
      <Footer />
    </div>
  )
}

export default App;
