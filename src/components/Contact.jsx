import { memo } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const CONTACT_INFO = [
  {
    icon: '📧',
    label: 'Email',
    value: 'jiraporn.parkjareon@gmail.com',
    href: 'mailto:jiraporn.parkjareon@gmail.com',
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '080-397-8242',
    href: 'tel:0803978242',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'Bangkok, Thailand',
    href: null,
  },
]

const Contact = memo(function Contact() {
  const ref = useScrollAnimation({ threshold: 0.2 })

  return (
    <section
      id="contact"
      aria-label="Contact Jiraporn"
      style={{
        background: 'linear-gradient(135deg, #6C63FF 0%, #A78BFA 100%)',
        color: '#fff',
        textAlign: 'center',
        padding: '96px 24px',
      }}
    >
      <div className="container">
        <div ref={ref} className="reveal">
          {/* Heading */}
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              color: '#fff',
              marginBottom: 16,
              letterSpacing: '-0.5px',
            }}
          >
            Let's Work Together
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              color: 'rgba(255,255,255,0.8)',
              marginBottom: 12,
              maxWidth: 520,
              margin: '0 auto 12px',
              lineHeight: 1.7,
            }}
          >
            มีโปรเจคที่อยากให้ช่วย? พร้อมรับงานและให้คำปรึกษาด้าน Frontend &amp; Accessibility
          </p>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: 48,
              maxWidth: 480,
              margin: '0 auto 48px',
              lineHeight: 1.7,
            }}
          >
            Have a project in mind? I'm available for frontend development and WCAG accessibility consulting.
          </p>

          {/* Contact info rows */}
          <ul
            role="list"
            aria-label="Contact information"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              alignItems: 'center',
              marginBottom: 48,
            }}
          >
            {CONTACT_INFO.map((info) => (
              <li key={info.label} role="listitem">
                {info.href ? (
                  <a
                    href={info.href}
                    aria-label={`${info.label}: ${info.value}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '12px 24px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      color: '#fff',
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      textDecoration: 'none',
                      transition: 'background 0.2s ease, transform 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.22)'
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.12)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <span aria-hidden="true">{info.icon}</span>
                    <span>{info.value}</span>
                  </a>
                ) : (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '12px 24px',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: 'rgba(255,255,255,0.9)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                    }}
                  >
                    <span aria-hidden="true">{info.icon}</span>
                    <span>{info.value}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href="mailto:jiraporn.parkjareon@gmail.com"
            aria-label="Send email to Jiraporn"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '16px 40px',
              borderRadius: 'var(--radius-full)',
              background: '#fff',
              color: 'var(--color-primary)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '1.05rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
              transition: 'background 0.25s ease, color 0.25s ease, transform 0.2s ease, box-shadow 0.2s ease',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-text-dark)'
              e.currentTarget.style.color = '#fff'
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#fff'
              e.currentTarget.style.color = 'var(--color-primary)'
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)'
            }}
          >
            Say Hello 👋
          </a>
        </div>
      </div>
    </section>
  )
})

export default Contact
