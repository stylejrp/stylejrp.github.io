import { memo } from 'react'
import heroBg from '../assets/hero_ji.png'

const Hero = memo(function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      aria-label="Hero — Introduction"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: 600,
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
        }}
      />

      {/* Dark overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Bottom-left — View My Work */}
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          left: 48,
          zIndex: 2,
        }}
      >
        <button
          onClick={scrollToProjects}
          aria-label="View my work - scroll to projects"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            color: '#fff',
            fontFamily: 'Georgia, serif',
            fontWeight: 400,
            fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)',
            lineHeight: 1.2,
            textAlign: 'left',
            letterSpacing: '-0.01em',
          }}
        >
          View My<br />Work →
        </button>
      </div>

      {/* Bottom-right — Frontend Developer */}
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          right: 48,
          zIndex: 2,
          textAlign: 'right',
        }}
      >
        <p
          style={{
            color: '#fff',
            fontFamily: 'Georgia, serif',
            fontWeight: 400,
            fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)',
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
          }}
        >
          Frontend<br />Developer
        </p>
      </div>

      {/* Center-bottom — Hi I'm + name + arrow */}
      <div
        style={{
          position: 'absolute',
          bottom: 48,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        <p
          style={{
            color: '#fff',
            fontFamily: 'Georgia, serif',
            fontWeight: 400,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            letterSpacing: '-0.02em',
            lineHeight: 1.15,
            marginBottom: 6,
          }}
        >
          Hi, I'm
        </p>
        <p
          style={{
            color: '#fff',
            fontFamily: 'var(--font-heading)',
            fontWeight: 600,
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            letterSpacing: '0.08em',
            marginBottom: 20,
            opacity: 0.9,
          }}
        >
          Jiraporn Prakjaroen
        </p>
        <div
          aria-label="Scroll down"
          style={{
            color: '#fff',
            fontSize: '1.5rem',
            animation: 'heroArrowBounce 2s ease-in-out infinite',
            display: 'inline-block',
          }}
        >
          ↓
        </div>
      </div>

      <style>{`
        @keyframes heroArrowBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>
    </section>
  )
})

export default Hero
