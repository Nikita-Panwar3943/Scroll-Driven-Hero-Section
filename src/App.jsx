import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const heroRef = useRef(null)
  const headlineRef = useRef(null)
  const statsRef = useRef(null)
  const carRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split headline into letters - keep on load
      const tl = gsap.timeline()
      
      const headlineText = "WELCOME ITZFIZZ"
      const letters = headlineText.split('').map((letter, index) => {
        const span = document.createElement('span')
        span.textContent = letter === ' ' ? '\u00A0' : letter
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(40px)'
        return span
      })
      
      headlineRef.current.innerHTML = ''
      letters.forEach(letter => headlineRef.current.appendChild(letter))
      
      tl.to(letters, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out"
      })
      
      // Car movement animation - starts immediately on scroll
      gsap.to(carRef.current, {
        x: "40vw",
        rotation: 5,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        }
      })
      
      // Create scroll-based timeline for sequential reveals
      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
        }
      })
      
      // Add each element to appear at different points in the scroll
      scrollTimeline
        .to('.stat-box.yellow', {
          opacity: 1,
          y: 0,
          duration: 0.2
        }, 0.1)
        .to('.stat-box.dark-grey', {
          opacity: 1,
          y: 0,
          duration: 0.2
        }, 0.3)
        .to('.stat-box.blue', {
          opacity: 1,
          y: 0,
          duration: 0.2
        }, 0.6)
        .to('.stat-box.orange', {
          opacity: 1,
          y: 0,
          duration: 0.2
        }, 0.8)
      
    }, heroRef)
    
    return () => ctx.revert()
  }, [])

  return (
    <div className="app">
      <section ref={heroRef} className="hero">
        <div className="hero-content">
          <h1 ref={headlineRef} className="headline"></h1>
          
          <div ref={carRef} className="car-element">
            <div className="car-placeholder">🚗</div>
          </div>
          
          <div className="stats-container top">
            <div className="stat-box yellow">
              <span className="stat-percentage">58%</span>
              <span className="stat-description">Increase in pick up point use</span>
            </div>
            <div className="stat-box dark-grey">
              <span className="stat-percentage">27%</span>
              <span className="stat-description">Increase in pick up point use</span>
            </div>
          </div>
          
          <div className="stats-container bottom">
            <div className="stat-box blue">
              <span className="stat-percentage">23%</span>
              <span className="stat-description">Decreased in customer phone calls</span>
            </div>
            <div className="stat-box orange">
              <span className="stat-percentage">40%</span>
              <span className="stat-description">Decreased in customer phone calls</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
