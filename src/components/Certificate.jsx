import { memo } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const Certificate = memo(function Certificate() {
  const titleRef = useScrollAnimation()
  const cardRef = useScrollAnimation({ threshold: 0.2 })

  return (
    <section id="certificate" aria-label="Certificate" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div ref={titleRef} className="reveal">
          <h2 className="section-title">Certificate · ใบรับรอง</h2>
          <p className="section-subtitle">Professional certification in web accessibility</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            ref={cardRef}
            className="reveal cert-card"
            role="figure"
            aria-label="WCAG 2.2 Web Accessibility Consultant Certificate"
            style={{
              maxWidth: 640,
              width: '100%',
              background: 'var(--color-glass)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(108,99,255,0.2)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              position: 'relative',
            }}
          >
            {/* Top gradient border */}
            <div
              aria-hidden="true"
              style={{
                height: 4,
                background: 'linear-gradient(90deg, #6C63FF, #A78BFA, #F472B6)',
              }}
            />

            {/* Shine overlay */}
            <div
              aria-hidden="true"
              className="cert-shine"
              style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '60%',
                height: '100%',
                background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)',
                pointerEvents: 'none',
                transition: 'left 0.6s ease',
              }}
            />

            <div style={{ padding: '40px 48px' }}>
              {/* Icon */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 'var(--radius-md)',
                  background: 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(167,139,250,0.12))',
                  border: '1px solid rgba(108,99,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 36,
                  marginBottom: 28,
                }}
                aria-hidden="true"
              >
                📜
              </div>

              {/* Badge row */}
              <div style={{ marginBottom: 20 }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '4px 14px',
                    borderRadius: 'var(--radius-full)',
                    background: 'linear-gradient(135deg, #6C63FF, #A78BFA)',
                    color: '#fff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: 0.5,
                  }}
                >
                  ✓ CERTIFIED
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.25rem, 3vw, 1.6rem)',
                  color: 'var(--color-text-dark)',
                  marginBottom: 8,
                  lineHeight: 1.3,
                }}
              >
                WCAG 2.2 Web Accessibility Consultant
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.95rem',
                  color: 'var(--color-text-mid)',
                  marginBottom: 24,
                  lineHeight: 1.7,
                }}
              >
                ที่ปรึกษาด้านการเข้าถึงเว็บไซต์ตามมาตรฐาน WCAG 2.2 ได้รับการรับรองจากสภาดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งชาติ
              </p>

              {/* Details grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                  paddingTop: 24,
                  borderTop: '1px solid rgba(108,99,255,0.12)',
                }}
                className="cert-details-grid"
              >
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--color-text-mid)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                    Issued by
                  </p>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 13, color: 'var(--color-text-dark)', lineHeight: 1.4 }}>
                    สภาดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งชาติ
                  </p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--color-text-mid)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                    Date
                  </p>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 13, color: 'var(--color-text-dark)' }}>
                    30 Oct – 1 Nov 2024
                  </p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--color-text-mid)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                    Role
                  </p>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 13, color: 'var(--color-text-dark)' }}>
                    Accessibility Consultant
                  </p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--color-text-mid)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                    Standard
                  </p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 13, color: 'var(--color-primary)' }}>
                    WCAG 2.2 Level AA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cert-card:hover .cert-shine {
          left: 140%;
        }
        @media (max-width: 600px) {
          .cert-details-grid {
            grid-template-columns: 1fr !important;
          }
          .cert-card > div > div:last-child {
            padding: 32px 28px !important;
          }
        }
      `}</style>
    </section>
  )
})

export default Certificate
