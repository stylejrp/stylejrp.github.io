import { memo } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const PROJECTS = [
  {
    id: 1,
    nameTh: 'รัฐสภาแห่งประเทศไทย',
    nameEn: 'Parliament of Thailand',
    tags: ['ภาครัฐ', 'WCAG 2.2', 'E-Gov 3.0'],
    description: 'พัฒนาเว็บไซต์หลักของรัฐสภาให้รองรับมาตรฐาน WCAG 2.2 และ E-Government 3.0 ตามแนวทางของภาครัฐ',
    descriptionEn: 'Developed the main Parliament website conforming to WCAG 2.2 accessibility and Thai E-Government 3.0 standards.',
    gradient: 'linear-gradient(135deg, #6C63FF 0%, #312E81 100%)',
    url: null,
  },
  {
    id: 2,
    nameTh: 'วุฒิสภา',
    nameEn: 'Senate of Thailand',
    tags: ['ภาครัฐ', 'Responsive', 'Accessibility'],
    description: 'ออกแบบและพัฒนาเว็บไซต์วุฒิสภาให้ตอบสนองทุกอุปกรณ์ พร้อมปรับปรุงการเข้าถึงสำหรับผู้พิการ',
    descriptionEn: 'Designed and developed the Senate website with full mobile responsiveness and enhanced accessibility for users with disabilities.',
    gradient: 'linear-gradient(135deg, #A78BFA 0%, #6C63FF 100%)',
    url: null,
  },
  {
    id: 3,
    nameTh: 'สำนักงานหลักประกันสุขภาพแห่งชาติ',
    nameEn: 'NHSO (สปสช.)',
    tags: ['สาธารณสุข', 'UI/UX', 'WCAG 2.2'],
    description: 'ปรับปรุง UI/UX และการเข้าถึงเว็บไซต์ สปสช. ให้ผู้ใช้ทุกกลุ่มสามารถเข้าถึงข้อมูลสุขภาพได้อย่างสะดวก',
    descriptionEn: 'Revamped the NHSO UI/UX and accessibility so all users, including elderly and disabled, can easily access health coverage information.',
    gradient: 'linear-gradient(135deg, #F472B6 0%, #A78BFA 100%)',
    url: null,
  },
  {
    id: 4,
    nameTh: 'สำนักงานคณะกรรมการดิจิทัลเพื่อเศรษฐกิจฯ',
    nameEn: 'ONDE (สดช.)',
    tags: ['ดิจิทัล', 'E-Gov', 'Responsive'],
    description: 'พัฒนาพอร์ทัลดิจิทัลของ สดช. รองรับนโยบายเศรษฐกิจดิจิทัลและการบริการออนไลน์ของรัฐ',
    descriptionEn: 'Built the ONDE digital portal supporting national digital economy policy and online government services with a responsive frontend.',
    gradient: 'linear-gradient(135deg, #6C63FF 0%, #F472B6 100%)',
    url: null,
  },
]

function ProjectCard({ project, index }) {
  const ref = useScrollAnimation({ threshold: 0.15 })

  return (
    <article
      ref={ref}
      className="reveal"
      aria-label={`Project: ${project.nameEn}`}
      style={{
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        transitionDelay: `${index * 100}ms`,
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
      }}
    >
      {/* Thumbnail */}
      <div
        role="img"
        aria-label={`${project.nameEn} project thumbnail`}
        style={{
          height: 180,
          background: project.gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '3.5rem',
            color: 'rgba(255,255,255,0.15)',
            letterSpacing: '-2px',
            userSelect: 'none',
          }}
        >
          {String(project.id).padStart(2, '0')}
        </span>
        {/* Decorative circles */}
        <span aria-hidden="true" style={{
          position: 'absolute', width: 120, height: 120, borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)', top: -30, right: -30,
        }} />
        <span aria-hidden="true" style={{
          position: 'absolute', width: 60, height: 60, borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)', bottom: 20, left: 20,
        }} />
      </div>

      {/* Body */}
      <div style={{ padding: '24px 28px' }}>
        {/* Tags */}
        <div role="list" aria-label="Project tags" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              role="listitem"
              style={{
                padding: '3px 12px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(244,114,182,0.1)',
                color: '#F472B6',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 500,
                border: '1px solid rgba(244,114,182,0.25)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: '1.1rem',
          color: 'var(--color-text-dark)',
          marginBottom: 4,
          lineHeight: 1.3,
        }}>
          {project.nameTh}
        </h3>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 12,
          color: 'var(--color-text-mid)',
          marginBottom: 14,
          fontStyle: 'italic',
        }}>
          {project.nameEn}
        </p>

        {/* Description */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          color: 'var(--color-text-mid)',
          lineHeight: 1.7,
          marginBottom: 12,
        }}>
          {project.description}
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          color: 'var(--color-text-mid)',
          lineHeight: 1.7,
          marginBottom: 22,
          opacity: 0.85,
        }}>
          {project.descriptionEn}
        </p>

        {/* CTA */}
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.nameEn} project`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-primary)',
              color: '#fff',
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
              fontSize: 13,
              transition: 'background 0.2s ease',
            }}
          >
            View Project →
          </a>
        ) : (
          <span
            aria-disabled="true"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(100,116,139,0.1)',
              color: 'var(--color-text-mid)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            Confidential Project
          </span>
        )}
      </div>
    </article>
  )
}

const Projects = memo(function Projects() {
  const titleRef = useScrollAnimation()

  return (
    <section id="projects" aria-label="Featured Projects" style={{ background: 'rgba(240,244,255,0.6)' }}>
      <div className="container">
        <div ref={titleRef} className="reveal">
          <h2 className="section-title">Featured Work · ผลงาน</h2>
          <p className="section-subtitle">Government digital projects I've helped build</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 28,
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
})

export default Projects
