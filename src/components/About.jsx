import { memo } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useCountUp } from '../hooks/useCountUp'
import AboutBg from '../assets/hero_ji.png'

const STATS = [
  { value: 5, suffix: '+', label: 'ปีประสบการณ์', labelEn: 'Years of Experience', accent: '#6C63FF' },
  { value: 4, suffix: '', label: 'โปรเจคภาครัฐ', labelEn: 'Government Projects', accent: '#A78BFA' },
]

function StatCard({ stat }) {
  const { value, ref } = useCountUp(stat.value, 1500)
  const animRef = useScrollAnimation()

  return (
    <div
      ref={(el) => {
        ref.current = el
        animRef.current = el
      }}
      className="reveal"
      role="figure"
      aria-label={`${stat.value}${stat.suffix} ${stat.labelEn}`}
      style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        padding: '24px 28px',
        borderLeft: `4px solid ${stat.accent}`,
        boxShadow: 'var(--shadow-sm)',
        flex: 1,
        minWidth: 160,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '2.5rem',
          color: stat.accent,
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {value}{stat.suffix}
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 14, color: 'var(--color-text-dark)' }}>
        {stat.label}
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--color-text-mid)', marginTop: 2 }}>
        {stat.labelEn}
      </div>
    </div>
  )
}

const CertStat = memo(function CertStat() {
  const animRef = useScrollAnimation()
  return (
    <div
      ref={animRef}
      className="reveal"
      role="figure"
      aria-label="WCAG 2.2 Certified Consultant"
      style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-md)',
        padding: '24px 28px',
        borderLeft: '4px solid #F472B6',
        boxShadow: 'var(--shadow-sm)',
        flex: 1,
        minWidth: 160,
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          fontSize: '1.25rem',
          color: '#F472B6',
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        WCAG 2.2
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: 14, color: 'var(--color-text-dark)' }}>
        ที่ปรึกษาด้านการเข้าถึง
      </div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--color-text-mid)', marginTop: 2 }}>
        Certified Consultant
      </div>
    </div>
  )
})

const About = memo(function About() {
  const titleRef = useScrollAnimation()
  const photoRef = useScrollAnimation()
  const textRef = useScrollAnimation()

  return (
    <section id="about" aria-label="About Jiraporn"
      style={{
        background: 'var(--color-surface)',
      }}>
      <div className="container">
        <div ref={titleRef} className="reveal">
          <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            fontSize: '1.25rem',
            color: 'rgb(132 0 0)',
            lineHeight: 1,
            marginBottom: 8,
            margin: '0 auto 8px auto',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
          >(JP® — 02)</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle-12"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: 1.8,
            color: 'rgb(132 0 0)',
            marginBottom: 12,
            textAlign: 'center',
          }}
          >(Frontend developer passionate about accessible, beautiful web experiences)</p>
          <p className="section-subtitle">นักพัฒนา Frontend ที่มีประสบการณ์กว่า 5 ปี เชี่ยวชาญด้านการสร้างเว็บไซต์ที่สวยงาม รวดเร็ว และเป็นมิตรกับผู้ใช้ทุกคน
            <br/>
            Frontend developer with 5+ years , specializing in React, Vue.js, 
            <br/>
            and WCAG 2.2 accessibility standards for Thai government digital services.</p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  )
})

export default About
