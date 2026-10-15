import { memo } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const SKILL_GROUPS = [
  {
    group: 'Languages',
    // groupTh: 'ภาษา',
    skills: ['HTML5', 'CSS3', 'JavaScript ES6+'],
  },
  {
    group: 'Frameworks',
    // groupTh: 'เฟรมเวิร์ก',
    skills: ['React', 'Vue.js', 'Next.js'],
  },
  {
    group: 'Tools',
    // groupTh: 'เครื่องมือ',
    skills: ['Git', 'Figma', 'REST API', 'Docker'],
  },
  {
    group: 'Standards',
    // groupTh: 'มาตรฐาน',
    skills: ['WCAG 2.2', 'Responsive Design', 'UI/UX'],
  },
]

function SkillBadge({ skill, delay }) {
  return (
    <span
      role="listitem"
      style={{
        display: 'inline-block',
        padding: '6px 16px',
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-mono)',
        fontWeight: 400,
        fontSize: 13,
        color: 'rgba(255,255,255,0.75)',
        border: '1px solid rgba(255,255,255,0.2)',
        background: 'rgba(255,255,255,0.06)',
        cursor: 'default',
        letterSpacing: '0.03em',
        transition: 'background 0.25s ease, color 0.25s ease, border-color 0.25s ease',
        animation: `badgePop 0.5s ease both`,
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
        e.currentTarget.style.color = '#fff'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
        e.currentTarget.style.color = 'rgba(255,255,255,0.75)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
      }}
    >
      {skill}
    </span>
  )
}

function SkillGroup({ group, index }) {
  const ref = useScrollAnimation({ threshold: 0.2 })
  const baseDelay = index * 100

  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.12)',
        padding: '28px 15px',
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <h3
          style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 400,
            fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
            color: '#fff',
            letterSpacing: '-0.01em',
            marginBottom: 2,
          }}
        >
          {group.group}
        </h3>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 12,
            color: 'rgba(255,255,255,0.4)',
            letterSpacing: '0.05em',
          }}
        >
          {group.groupTh}
        </span>
      </div>
      <ul
        role="list"
        aria-label={`${group.group} skills`}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 10 , margin: '1rem 0', padding: 0, listStyle: 'none' }}
      >
        {group.skills.map((skill, i) => (
          <SkillBadge key={skill} skill={skill} delay={baseDelay + i * 50} />
        ))}
      </ul>
    </div>
  )
}

const Skills = memo(function Skills() {
  const titleRef = useScrollAnimation()

  return (
    <section
      id="skills"
      aria-label="Tech Stack"
      style={{
        background: '#111',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle overlay texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Editorial two-column layout: title left, grid right */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '0 64px',
            alignItems: 'start',
            margin: '1rem 0',
          }}
          className="skills-layout"
        >
          {/* Left: title */}
          <div ref={titleRef} className="reveal skills-title">
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                color: 'rgba(255,255,255,0.35)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              Tech Stack
            </p>
            <h2
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: 400,
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: '#fff',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                margin: '0 0 32px 0',
              }}
            >
              Technologies<br />I work with<br />daily
            </h2>

            {/* Tool logos */}
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              {/* VS Code */}
              <div title="VS Code" style={{ opacity: 0.55, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.55}
              >
                <img alt="svgImg" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwLDAsMjU2LDI1NiIgd2lkdGg9IjUwcHgiIGhlaWdodD0iNTBweCIgZmlsbC1ydWxlPSJub256ZXJvIj48ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBmb250LWZhbWlseT0ibm9uZSIgZm9udC13ZWlnaHQ9Im5vbmUiIGZvbnQtc2l6ZT0ibm9uZSIgdGV4dC1hbmNob3I9Im5vbmUiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48ZyB0cmFuc2Zvcm09InNjYWxlKDUuMTIsNS4xMikiPjxwYXRoIGQ9Ik0zNS40NDUzMSwyLjAxMTcyYy0wLjM4ODUsMC4wMTM2MiAtMC43NzYwNSwwLjExNDg4IC0xLjEyMzA1LDAuMjk2ODhjMC45MDUsMC40NDggMS41NDM0NCwxLjMzMjgxIDEuNjQ4NDQsMi4zODI4MWMwLjAxOCwwLjEyNiAwLjAyOTMsMC4yNDA4NyAwLjAyOTMsMC4yOTY4OHY0MGMwLDEuMTg2IC0wLjY5MzQxLDIuMjAyNDUgLTEuNjkxNDEsMi42ODk0NWMwLjM2NCwwLjE5OSAwLjc3MDQxLDAuMzEwNTUgMS4xOTE0MSwwLjMxMDU1YzAuMzczLDAgMC43MjQ5NywtMC4wODY0MiAxLjA0Mjk3LC0wLjIzMjQybDAuMDAxOTUsMC4wMDM5MWMxLjYwOCwtMC44MzIgOS42NDczNiwtNC45OTUwNiA5Ljk0MzM2LC01LjE2NDA2YzAuOTMzLC0wLjUzNSAxLjUxMTcyLC0xLjUzNDQyIDEuNTExNzIsLTIuNjA3NDJ2LTMwYzAsLTAuOTk4IC0wLjQ5NDI3LC0xLjkyNjM4IC0xLjMyMjI3LC0yLjQ4NDM3Yy0wLjMyLC0wLjIxNyAtMTAuMDk1NywtNS4yNjc1OCAtMTAuMDk1NywtNS4yNjc1OGwtMC4wMDE5NSwwLjAwMzkxYy0wLjM1NiwtMC4xNjc1IC0wLjc0NjI3LC0wLjI0MjE0IC0xLjEzNDc3LC0wLjIyODUyek0zMywzLjk4ODI4Yy0wLjI1NTg4LDAgLTAuNTEyMDMsMC4wOTc0NyAtMC43MDcwMywwLjI5Mjk3YzAsMCAtNS43MjQ1LDYuNDM3NTkgLTEyLjA2MjUsMTMuNTU4NTlsNy40OTQxNCw2LjEzMDg2bDYuMjc1MzksLTUuMjg1MTZ2LTEzLjY5NzI3YzAsLTAuMjU2IC0wLjA5Nzk3LC0wLjUxMjAzIC0wLjI5Mjk3LC0wLjcwNzAzYy0wLjE5NTUsLTAuMTk1NSAtMC40NTExNiwtMC4yOTI5NyAtMC43MDcwMywtMC4yOTI5N3pNOCwxMC45ODgyOGMtMC4xNTYsMCAtMC40NDYxNCwwLjAwMDU2IC0xLjc0NDE0LDAuNjAxNTZjLTAuNzE1LDAuMzMxIC0zLjIwNTA4LDEuNjM4NjcgLTMuMjA1MDgsMS42Mzg2N2MtMC4zMywwLjE3OSAtMC41OTYyLDAuNDU5MiAtMC43ODMyLDAuNzgzMmMwLjA3NiwtMC4wMTIgMC4xNTE0NywtMC4wMjM0NCAwLjIzMDQ3LC0wLjAyMzQ0aDAuMDAxOTVjMC42NjgsMCAxLjA3NzY2LDAuNDY2MTkgMS4yMjI2NiwwLjYxNzE5YzAsMCAyOC4yMDczMSwzMC43MjY4NCAyOC41NzAzMSwzMS4wODk4NGMwLjE5NSwwLjE5NSAwLjQ0OTA4LDAuMjkyOTcgMC43MDUwOCwwLjI5Mjk3YzAuMjU2LDAgMC41MTIwMywtMC4wOTc5NyAwLjcwNzAzLC0wLjI5Mjk3YzAuMTk1LC0wLjE5NSAwLjI5NDkyLC0wLjQ1MTAzIDAuMjk0OTIsLTAuNzA3MDN2LTEzLjMzMDA4YzAsMCAtMjQuNDY2MjUsLTE5Ljk5NjM5IC0yNC42NTYyNSwtMjAuMTUwMzljLTAuMzY4LC0wLjMzNCAtMC44NDY3NSwtMC41MTk1MyAtMS4zNDM3NSwtMC41MTk1M3pNMi4xOTkyMiwxNS45ODgyOGMtMC4xMSwwIC0wLjE5OTIyLDAuMDkwMTcgLTAuMTk5MjIsMC4yMDExN3YxOC42MDU0N2MwLDAuMTA3IDAuMDg3MzEsMC4xOTUzMSAwLjE5NTMxLDAuMTk1MzFjMC4wNTYsMCAwLjEwNTYyLC0wLjAyNTQ1IDAuMTQwNjMsLTAuMDY0NDVsNS42NjQwNiwtNi4yODcxMXYtNi42MzA4NmwtNS42NTgyLC01Ljk2MDk0Yy0wLjAzNiwtMC4wMzYgLTAuMDg3NTgsLTAuMDU4NTkgLTAuMTQyNTgsLTAuMDU4NTl6TTEyLjI1MzkxLDI2LjgwMjczYzAsMCAtOC41OTUzNiw5LjY1MDA1IC04LjY5MzM2LDkuNzQ4MDVjLTAuMjcxLDAuMjcxIC0wLjY0NTU1LDAuNDM3NSAtMS4wNjA1NSwwLjQzNzVjLTAuMDc4LDAgLTAuMTUzNTIsLTAuMDA5NDggLTAuMjI4NTIsLTAuMDIxNDhjMC4yMDIsMC4zNTEgMC40OTgyMywwLjY0MDM2IDAuODY1MjMsMC44MTgzNmwtMC4wMDM5MSwwLjAwNTg2YzAuODcsMC40NDIgMy43NDExNCwxLjkwMDY5IDQuMTE5MTQsMi4wNTQ2OWMwLjIzOCwwLjA5NSAwLjQ4OTA1LDAuMTQyNTggMC43NDgwNSwwLjE0MjU4YzAuMzQ3LDAgMC42OTAwNSwtMC4wODk2MiAwLjk5ODA1LC0wLjI2NTYyYzAuMDIzLC0wLjAxMyA4LjUyOTMsLTcuMTY5OTIgOC41MjkzLC03LjE2OTkyeiI+PC9wYXRoPjwvZz48L2c+PC9zdmc+"/>
              </div>

              {/* Git */}
              <div title="Git" style={{ opacity: 0.55, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.55}
              >
                <img alt="svgImg" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwLDAsMjU2LDI1NiIgd2lkdGg9IjUwcHgiIGhlaWdodD0iNTBweCIgZmlsbC1ydWxlPSJub256ZXJvIj48ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBmb250LWZhbWlseT0ibm9uZSIgZm9udC13ZWlnaHQ9Im5vbmUiIGZvbnQtc2l6ZT0ibm9uZSIgdGV4dC1hbmNob3I9Im5vbmUiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48ZyB0cmFuc2Zvcm09InNjYWxlKDUuMTIsNS4xMikiPjxwYXRoIGQ9Ik00Ni43OTI5NywyMi4wODk4NGwtMTguODgyODEsLTE4Ljg4MjgxYy0wLjgwMDc4LC0wLjgwNDY5IC0xLjg1NTQ3LC0xLjIwNzAzIC0yLjkxMDE2LC0xLjIwNzAzYy0xLjA1NDY5LDAgLTIuMTA5MzcsMC40MDIzNCAtMi45MTAxNiwxLjIwNzAzbC0zLjczNDM3LDMuNzM0MzdsNC42MjEwOSw0LjYyMTA5YzEuNTM1MTYsLTAuOTAyMzQgMy41MzUxNiwtMC43MDcwMyA0Ljg1MTU2LDAuNjA5MzhjMS4zMTY0MSwxLjMxNjQxIDEuNTA3ODEsMy4zMTY0MSAwLjYwNTQ3LDQuODQ3NjZsNC41NDI5Nyw0LjU0Mjk3YzEuNTM1MTYsLTAuOTAyMzQgMy41MzUxNiwtMC43MDcwMyA0Ljg1MTU2LDAuNjA5MzhjMS41NjI1LDEuNTYyNSAxLjU2MjUsNC4wOTM3NSAwLDUuNjU2MjVjLTEuNTYyNSwxLjU2MjUgLTQuMDkzNzUsMS41NjI1IC01LjY1NjI1LDBjLTEuMzE2NDEsLTEuMzE2NDEgLTEuNTExNzIsLTMuMzE2NDEgLTAuNjA5MzcsLTQuODUxNTZsLTQuNTQyOTcsLTQuNTQyOTdjLTAuMzI0MjIsMC4xOTE0MSAtMC42NjQwNiwwLjMzMjAzIC0xLjAxOTUzLDAuNDIxODh2MTIuMjg1MTZjMS43MjI2NiwwLjQ0NTMxIDMsMS45OTYwOSAzLDMuODU5MzhjMCwyLjIxMDk0IC0xLjc4OTA2LDQgLTQsNGMtMi4yMTA5NCwwIC00LC0xLjc4OTA2IC00LC00YzAsLTEuODYzMjggMS4yNzczNCwtMy40MTQwNiAzLC0zLjg1OTM3di0xMi4yODUxNmMtMC42Njc5NywtMC4xNzE4NyAtMS4zMDQ2OSwtMC41MDM5MSAtMS44MjgxMiwtMS4wMjczNGMtMS4zMTY0MSwtMS4zMTY0MSAtMS41MDc4MSwtMy4zMTY0MSAtMC42MDU0NywtNC44NDc2NmwtNC42MjUsLTQuNjI1bC0xMy43MzQzNywxMy43MzQzOGMtMS42MDkzOCwxLjYwNTQ3IC0xLjYwOTM4LDQuMjE0ODQgMCw1LjgyMDMxbDE4Ljg4MjgxLDE4Ljg4MjgxYzAuODAwNzgsMC44MDQ2OSAxLjg1NTQ3LDEuMjA3MDMgMi45MTAxNiwxLjIwNzAzYzEuMDU0NjksMCAyLjEwOTM4LC0wLjQwMjM0IDIuOTEwMTYsLTEuMjA3MDNsMTguODgyODEsLTE4Ljg4MjgxYzEuNjA5MzgsLTEuNjA1NDcgMS42MDkzOCwtNC4yMTQ4NCAwLC01LjgyMDMxeiI+PC9wYXRoPjwvZz48L2c+PC9zdmc+"/>
              </div>

              {/* Claude AI — hexagon icon */}
              <div title="Claude AI" style={{ opacity: 0.55, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.55}
              >
                <img alt="svgImg" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwLDAsMjU2LDI1NiIgd2lkdGg9IjUwcHgiIGhlaWdodD0iNTBweCIgZmlsbC1ydWxlPSJub256ZXJvIj48ZyBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBmb250LWZhbWlseT0ibm9uZSIgZm9udC13ZWlnaHQ9Im5vbmUiIGZvbnQtc2l6ZT0ibm9uZSIgdGV4dC1hbmNob3I9Im5vbmUiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48ZyB0cmFuc2Zvcm09InNjYWxlKDUuMTIsNS4xMikiPjxwYXRoIGQ9Ik0xOS44NjEsMjcuNjI1di0wLjcxNmwtMTYuNjUsLTAuNjgxbC0xLjE0MSwtMC4yNDNsLTEuMDcsLTEuNDFsMC4xMSwtMC43MDNsMC45NTksLTAuNjQ1bDE3Ljk1LDEuMzQ1bDAuMTEsLTAuMzE0bC0xNC40MTMsLTkuODkzbC0wLjcyOSwtMC45MjRsLTAuMzE0LC0yLjAxNmwxLjMxMiwtMS40NDVsMi4yMTQsMC4yNGwxMS4zMTIsOC42MDJsMC4zMjcsLTAuMzUzbC03LjIxNSwtMTIuNDkyYzAsMCAtMC41NDgsLTIuMTc1IC0wLjU0OCwtMi42OTdsMS40OTQsLTIuMDI5bDAuODI3LC0wLjI2NmwyLjgzMywwLjk5NWw3LjkzNSwxNy4zMzFoMC4zMTRsMS4zNDgsLTE0LjgxOWwwLjc1MiwtMS44MjJsMS40OTQsLTAuOTg1bDEuMTY3LDAuNTU3bDAuOTU5LDEuMzc0bC0yLjU1MSwxNC4yOTRoMC40MjVsMC40ODYsLTAuNDg2bDguNDM0LC0xMC4xOTdsMS4wOTIsLTAuODYyaDIuMDY1bDEuNTIsMi4yNTlsLTAuNjgxLDIuMzM0bC03Ljk5NiwxMS4xMDhsMC4xNDYsMC4yMTdsMC4zNzYsLTAuMDM2bDEyLjQ3OSwtMi40MDVsMS42NjYsMC43NzhsMC4xODIsMC43OTFsLTAuNjU1LDEuNjE3bC0xNS40MzUsMy41MjNsLTAuMDg0LDAuMDYybDAuMDk3LDAuMTJsMTMuNzExLDAuODE0bDEuNTc4LDEuMDQ0bDAuOTQ3LDEuMjc3bC0wLjE1OSwwLjk3MmwtMi40MzEsMS4yMzhsLTEzLjU2MSwtMy4yNTRoLTAuMzYzdjAuMjE3bDExLjIxOCwxMC40MjdsMC4yNTYsMS4xNTRsLTAuNjQ1LDAuOTExbC0wLjY4MSwtMC4wOTdsLTkuOTY3LC04LjA1OGgtMC4yNTZ2MC4zNGw1LjU3OCw4LjM1bDAuMjQzLDIuMTYybC0wLjM0LDAuNzAzbC0xLjIxNSwwLjQyNWwtMS4zMzUsLTAuMjQzbC03Ljg2MywtMTIuMDgzbC0wLjI3OSwwLjE1OWwtMS4zNDgsMTQuNTI0bC0wLjYzMiwwLjc0MmwtMS40NTksMC41NThsLTEuMjE1LC0wLjkyNGwtMC42NDYsLTEuNDk0bDIuOTY2LC0xNC45MzlsLTAuMDIzLC0wLjA4NGwtMC4yNzksMC4wMzZsLTEwLjY4MywxMy41MjhsLTAuODI3LDAuMzI3bC0xLjQzMywtMC43NDJsMC4xMzMsLTEuMzI2bDAuODAxLC0xLjE4bDkuNTIsLTEyLjAxOWwtMC4wMTMsLTAuMzE0aC0wLjExbC0xMi42OSw4LjIzOWwtMi4yNTksMC4yOTJsLTAuOTczLC0wLjkxbDAuMTIsLTEuNDk0bDAuNDYsLTAuNDg2eiI+PC9wYXRoPjwvZz48L2c+PC9zdmc+"/>
              </div>
              {/* accessibility icon — hexagon icon */}
              <div title="Claude AI" style={{ opacity: 0.55, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.55}
              >
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFbklEQVR4nO2a7YsXVRTH96ebaynZamXgFluUrg9sUqlB70vLzTZfadkLcdt9oy5bEBU+RRJZEFRC/QOKWG9SC4MsJcJl3R7e5MOmlrkrlFoGpaLxibN9b5ydZuY3M7+fbYoHBmbm3PM055x7zz13amquwhUKwHjgMeA1YAdwADgNnNdl9/uFszELgPqa/wMAo4ElwMfAn+SHi8BO4EmgbjgMuBZ4BhhwSp0DdgGr5Jmp9sWBa3TV653hVgOfiiZAP9BlH+e/MuIR4LBToAdYBowrwOsGoA3Y5/h9B8y71GH0jhPYCzxYRf5zga8c/41V9w5wixQ3+B1YDowsQ9MAbAV+0/U+cFcZmpHASuAP5+2J1TLidrkbzTozMtCYEadiktveTcpA3wwcFE2f6VANTwQjvrApNiOdecJgmymua7vebcnIYwKw1xkzsZKc6HVGjMlBa6GE//rArXr3aw4+Y5wxPYVyxiX2/qyecLRnRNtQiSHOMyHMNtYUmGJDYpfNiRh6S2wUTg26bEU32FqAX7ObAObmWezCOrE8r1DxmAycTEj2Owvy7HT5Uj7EgGdF0BudYoHbgBeBF4D7gVIKH0vwLQqzM5oAEo0wXvzN0/g/58NS+Frga+nWmSXBQ9kxZLED7oiZUr8HXgfmpBlVRvk54mG8PPwcY8w84Y6n1mYq3gZniBjcWuF2A2+JWdQoq2pnZzBgtsZGlT8u3nv0vCbG8DCTLk4TYFWswbIY3DrhrFqdBowAHgDeAI5RHI6Jh/EaId474wyRHu3CfZS2n7ioinRcwgr/i1PgS1XAk1yI2Fc+mkH5oxo7GJLiYbyMZwCT1RijR732NxdiC1WV1wa7UjzWCLyrTVIA24d8Aiy1ajbR3fGV71LR+r3MacloTKH9TGMfjUNawhmsyqBEHdAKvAecdUqc1buFKbQLU+has2ywXL5uiEPuSLQynek44CnVVebuQUgZ7z35uardG3PKbBWPD+KQh4ScmodphEdDDkMaKpAzXTwOxCHDGpGrrkpStCg+C5gHxeanOKTNBAajLgND6sTm3BVtyKnLKLRuSgutipM9TlFgLHBdEv5SJPt2IRdUIKDkFdXzYX2kUmTWKlUgpzVt+g0L4uoKBDSJxwk9z3KKz9S7E3puqkDO2rQFsWyJkkFAh3hs1rPVUwHW691mPbdXIGe3eMyvSSjGQtGYuWaK8AhKdiisjjhD+uKMLSBjvCsar08aFMrntoJCwqasyYXVEWfQPS78BgrK6BD9h2mDntCgfQUETAn5IW9sCHHs7l8RLuTJlJwySq7UX1RuoQk7v4dyCmmP5EdoYNznvHNYyoQQfDqnjPmi+7FslazWPrI8tb8bodvk8sOHVSmSL/e68NiUg38t8I3oVmQhGO3apCtzCOp3+fFPWDl8ePeqy5P+HPy7RHMw86GQ61ZYU6w5Yx/L50f4+rPcmKiXQp5MzsB/ptuI5TvK0PlE+AITyoxtC/kRVdiNGWKgy5O2DHVVn8a+mcsIF2LWOEaN5MQmNvCSxr0MvB0Nq5jwspbPet2vS+E7FujWuO7C54zWyndfY2+SZ4AWhoJtY6clFHvRQ9OHUzzRrTFWq91cyIhIG6jPhdndMWMsbJ7XgviDNfpS+C1RL2tArdFSQk70OSMSOypFPNPjJgBrKNdWhfm/p9gul9jdFXsiIWfCBIAaylU5fZVH7SgjrBODiX1Jz951+hrcjnqx7UX+YlAB2BHpMB6q5mlxFu90RhrZ51Ver9HGZ7pOm0bpsvsZwOMas9v1CULZsWK4/oCw2myxNZS1BcgLF9QYXDQsBqR0HFu0VmzT2eNJ91ON3X9r21ONaUncT1yFmssf/gLdyiTp49OaXAAAAABJRU5ErkJggg==" alt="accessibility2"></img>
              </div>
              {/*  responsive icon - hexagon icon */}
              <div title="Claude AI" style={{ opacity: 0.55, transition: 'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.55}
              >
                <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFklEQVR4nO2ZQY7CMAxFveJOU5g9zL2YwrVAcxGgXOOhjLpAldvGQ9QkjN/WyrdfqlaVLOI4zv8CWAFH4E75dEAbZtZEDtTHtyYSLAMfUjhA08/aacVfpBIYm9dFMoGL1CwCfAHXic9fqO2UrLlzVq7DPlaRmGEuSlZKCbWPVSSKsazUiItE4iJGxEUicREj4iKRuEhGkQbYJBRR85YQCU0/E4qoeUuIzDYwipiQF0Te5u93FwKmwoGtkjV3zizBoI9JpGRwkcLARf4I8AOc30HkDJyWFOn6WiOFA6z7WW9aMewbamM/tuhpn55MydyChLrocQbEXqmUDi5S/ya46xex+V7cxJvgNqdIyp38PadIUsRxpDgeB5zrfLg+RRAAAAAASUVORK5CYII=" alt="media-queries"></img>
              </div>
            </div>
          </div>

          {/* Right: skill groups */}
          <div>
            {SKILL_GROUPS.map((group, i) => (
              <SkillGroup key={group.group} group={group} index={i} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes badgePop {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
        @media (max-width: 768px) {
          #skills .skills-layout {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          #skills .skills-title {
            margin-bottom: 32px;
          }
        }
      `}</style>
    </section>
  )
})

export default Skills
