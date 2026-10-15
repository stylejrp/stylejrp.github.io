import { memo } from 'react'

const Footer = memo(function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--color-text-dark)',
        color: 'rgba(255,255,255,0.6)',
        textAlign: 'center',
        padding: '28px 24px',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          lineHeight: 1.7,
        }}
      >
        © 2025 Jiraporn Prakjaroen ·{' '}
        <span style={{ color: 'rgba(255,255,255,0.4)' }}>Built with passion &amp; pixels</span>
        {' '}
        <span aria-hidden="true" style={{ color: 'var(--color-secondary)' }}>✦</span>
      </p>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          marginTop: 6,
          color: 'rgba(255,255,255,0.3)',
        }}
      >
        Frontend Developer · WCAG 2.2 Consultant · Bangkok, Thailand
      </p>
    </footer>
  )
})

export default Footer
