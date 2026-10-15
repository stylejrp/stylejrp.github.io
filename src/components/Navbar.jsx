import { useState, memo } from 'react'

const Navbar = memo(function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollToContact = (e) => {
    e.preventDefault()
    setMenuOpen(false)
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <header
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: '28px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Left — MENU */}
        <button
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            color: '#fff',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: 13,
            letterSpacing: '0.15em',
            padding: 0,
          }}
        >
          <span aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {[0, 1].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: 22,
                  height: 1.5,
                  background: '#fff',
                  borderRadius: 2,
                  transition: 'transform 0.3s ease, opacity 0.3s ease',
                  transform:
                    menuOpen
                      ? i === 0
                        ? 'translateY(2.75px) rotate(45deg)'
                        : 'translateY(-2.75px) rotate(-45deg)'
                      : 'none',
                }}
              />
            ))}
          </span>
          MENU
        </button>

        {/* Center — name */}
        <a
          href="#"
          onClick={scrollToTop}
          aria-label="Back to top"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 14,
            letterSpacing: '0.2em',
            color: '#fff',
            textDecoration: 'none',
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          jiraporn
        </a>

        {/* Right — contact */}
        <a
          href="#contact"
          onClick={scrollToContact}
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            fontSize: 14,
            letterSpacing: '0.15em',
            color: '#fff',
            textDecoration: 'none',
          }}
        >
          contact
        </a>
      </header>

      {/* Full-screen menu overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
        aria-hidden={!menuOpen}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          background: 'rgba(10,8,20,0.97)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {[
          { label: 'About', href: '#about' },
          { label: 'Skills', href: '#skills' },
          { label: 'Projects', href: '#projects' },
          { label: 'Contact', href: '#contact' },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault()
              setMenuOpen(false)
              document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
            }}
            style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 400,
              fontSize: 'clamp(2rem, 6vw, 4rem)',
              color: '#fff',
              textDecoration: 'none',
              letterSpacing: '-0.02em',
              transition: 'opacity 0.2s ease',
              opacity: 0.9,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.9')}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
})

export default Navbar
