# Portfolio Website Spec — Jiraporn Prakjaroen
> Design Blueprint · Version 1.0

---

## 🎯 ภาพรวมและเป้าหมาย

| หัวข้อ | รายละเอียด |
|--------|-----------|
| **เจ้าของเว็บ** | นางสาวจิราภรณ์ ปรักเจริญ (Ms. Jiraporn Prakjaroen) |
| **ตำแหน่ง** | Frontend Developer / Web Developer |
| **เป้าหมาย** | ดึงดูด HR และ Tech Lead — แสดงความสามารถ, ผลงานจริง, และความเชี่ยวชาญด้าน Accessibility |
| **โทนภาพรวม** | Modern · Youthful · Clean · Light · Interactive |

---

## 🎨 Design System

### Color Palette

| ชื่อสี | Hex | การใช้งาน |
|--------|-----|-----------|
| **Ice Blue** | `#F0F4FF` | Background หลักทั้งเว็บ |
| **White Surface** | `#FFFFFF` | Card, Modal, Section |
| **Indigo Primary** | `#6C63FF` | CTA Button, Accent, Active state |
| **Lavender Glow** | `#A78BFA` | Gradient, Particle color, Hover |
| **Deep Navy** | `#1E1B4B` | Heading text หลัก |
| **Mid Gray** | `#64748B` | Body text, Subtitle |
| **Pink Pop** | `#F472B6` | Badge, Tag, Highlight เล็กน้อย |
| **Glass White** | `rgba(255,255,255,0.6)` | Glassmorphism card |

### Typography

| Role | Font | ขนาด / น้ำหนัก | การใช้งาน |
|------|------|----------------|-----------|
| **Display** | Space Grotesk | 56–80px / 700 | ชื่อ, Hero headline |
| **Heading** | Space Grotesk | 28–40px / 600 | Section title |
| **Body** | Inter | 16–18px / 400 | เนื้อหาทั่วไป |
| **Caption / Tag** | JetBrains Mono | 12–14px / 500 | Skill badge, Label, Code |

> Import จาก Google Fonts: `Space Grotesk`, `Inter`, `JetBrains Mono`

### Spacing & Radius

- Base unit: `8px`
- Card border-radius: `20px`
- Button border-radius: `12px`
- Section padding: `80px` vertical / `clamp(24px, 6vw, 120px)` horizontal

---

## ✨ Signature Element — Three.js Hero Background

**ชื่อ Effect:** _"Floating Constellation"_

### พฤติกรรม:
- Particles ลอยอยู่ใน 3D space สี `#A78BFA` และ `#6C63FF` บน background `#F0F4FF`
- **Mouse Parallax:** particles เคลื่อนตาม cursor เล็กน้อย (depth effect)
- **Scroll Dissolve:** เมื่อ scroll ลง particles ค่อยๆ fade out / drift away ให้พื้นที่โล่งสำหรับ content
- Line connection ระหว่าง particles ที่อยู่ใกล้กัน (network graph feel)
- Performance: จำกัด particle count ≤ 150 ตัว, ใช้ `requestAnimationFrame`

### Three.js Setup:
```
- Renderer: WebGL (alpha: true)
- Camera: PerspectiveCamera FOV 60°
- Geometry: SphereGeometry ขนาดเล็ก (radius 0.05)
- Material: MeshBasicMaterial + transparency
- Canvas position: absolute, z-index 0, pointer-events: none
```

---

## 📐 Layout — Single Page Scroll

```
┌─────────────────────────────────────┐
│           NAVBAR (sticky)           │
│  Logo · About · Skills · Work · 📧  │
├─────────────────────────────────────┤
│                                     │
│         HERO SECTION                │
│   [Three.js Particle BG]            │
│                                     │
│   Hi, I'm Jiraporn 👋               │
│   Frontend Developer                │
│   ● WCAG Consultant  ● 5 Yrs Exp    │
│                                     │
│   [View My Work ↓]  [Contact Me]    │
│                                     │
├─────────────────────────────────────┤
│         ABOUT SECTION               │
│  Photo (optional) + Bio paragraph   │
│  + 2–3 stat cards                   │
│  [5 ปี] [4 หน่วยงานรัฐ] [WCAG 2.2] │
├─────────────────────────────────────┤
│         SKILLS SECTION              │
│  กลุ่ม Tags แบบ floating badge      │
│  ● Languages  ● Frameworks          │
│  ● Tools      ● Standards          │
├─────────────────────────────────────┤
│         PROJECTS SECTION            │
│  Grid Card 2-3 คอลัมน์              │
│  ┌─────────┐  ┌─────────┐          │
│  │ รัฐสภา │  │  สปสช.  │          │
│  └─────────┘  └─────────┘          │
│  ┌─────────┐  ┌─────────┐          │
│  │ วุฒิสภา│  │  สดช.   │          │
│  └─────────┘  └─────────┘          │
├─────────────────────────────────────┤
│         CERTIFICATE SECTION         │
│  Timeline card แนวนอน              │
│  📜 WCAG 2.2 Consultant (2024)     │
├─────────────────────────────────────┤
│         CONTACT SECTION             │
│  Email · Phone · Location           │
│  [ส่ง Email]                        │
├─────────────────────────────────────┤
│  Footer: © 2025 Jiraporn            │
└─────────────────────────────────────┘
```

---

## 📄 Section Breakdown

### 1. NAVBAR
- Sticky top, `backdrop-filter: blur(12px)`, glass effect
- Logo: ตัวอักษรย่อ `JP` — ใช้ font Space Grotesk ตัวหนา + วงกลม gradient
- Links: About · Skills · Projects · Contact
- Active link: underline สี Indigo แบบ animated
- Mobile: Hamburger menu → slide-in drawer จากขวา

---

### 2. HERO SECTION
- Full viewport height (`100vh`)
- **Layout:** Center-align, text อยู่กลาง
- **Elements:**
  - Eyebrow tag: `<span>` สไตล์ pill — `"✦ Available for hire"`  
  - Headline H1: `"Hi, I'm Jiraporn."` — font 64px Space Grotesk
  - Sub-headline: `"Frontend Developer & WCAG Accessibility Consultant"`
  - Paragraph สั้น: 1–2 ประโยค bio
  - CTA Buttons:
    - Primary: `"View My Work"` → scroll to Projects
    - Secondary (outline): `"Download CV"` → link ไฟล์ PDF
- **Background:** Three.js canvas ด้านหลัง
- **Scroll indicator:** animated chevron ↓ ด้านล่าง

---

### 3. ABOUT SECTION
- Background: `#FFFFFF`
- 2-column layout (desktop) / stack (mobile)
  - Left: รูปโปรไฟล์ใน frame วงกลมพร้อม gradient border
  - Right: Bio text + highlight stats
- **Stat Cards (3 ใบ):**

  | ตัวเลข | Label |
  |--------|-------|
  | 5+ | ปีประสบการณ์ |
  | 4 | โปรเจคภาครัฐ |
  | WCAG 2.2 | Certified Consultant |

- Animation: Cards fade-in เมื่อ scroll เข้า viewport (Intersection Observer)

---

### 4. SKILLS SECTION
- Background: `#F0F4FF` (Ice Blue)
- หัวข้อ: `"Tech Stack"` — Space Grotesk 36px
- แบ่งเป็น 4 กลุ่ม แต่ละกลุ่มมี label + badge grid:

  **Languages**
  ```
  [HTML5]  [CSS3]  [JavaScript ES6+]
  ```

  **Frameworks / Libraries**
  ```
  [React]  [Vue.js]  [Next.js]
  ```

  **Tools & Workflow**
  ```
  [Git]  [Figma]  [REST API]  [Docker]
  ```

  **Standards & Practices**
  ```
  [WCAG 2.2]  [Responsive Design]  [UI/UX]
  ```

- Badge style:
  - Font: JetBrains Mono
  - Background: `rgba(108,99,255,0.1)`
  - Border: `1px solid #6C63FF`
  - Color: `#6C63FF`
  - Hover: background เปลี่ยนเป็น `#6C63FF`, text สีขาว

---

### 5. PROJECTS SECTION
- Background: `#FFFFFF`
- หัวข้อ: `"Featured Work"` — Space Grotesk 36px
- **Card Layout:** CSS Grid 2 คอลัมน์ (desktop), 1 คอลัมน์ (mobile)
- แต่ละ Card มี:
  - Thumbnail / Screenshot placeholder (gradient placeholder ถ้ายังไม่มีรูป)
  - หน่วยงาน Logo / Icon
  - ชื่อโปรเจค
  - Tag: `[ภาครัฐ]` `[WCAG 2.2]` `[Responsive]`
  - คำอธิบายสั้น 2–3 ประโยค
  - Button: `"Visit Site →"` (ถ้ามี link) หรือ `"View Details"`
  
- **4 Project Cards:**

  | # | ชื่อโปรเจค | Tags |
  |---|-----------|------|
  | 1 | รัฐสภาแห่งประเทศไทย | ภาครัฐ, WCAG 2.2, E-Gov 3.0 |
  | 2 | วุฒิสภา | ภาครัฐ, Responsive, Accessibility |
  | 3 | สปสช. (NHSO) | สาธารณสุข, UI/UX, WCAG 2.2 |
  | 4 | สดช. (ONDE) | ดิจิทัล, E-Gov, Responsive |

- Card hover effect: slight `translateY(-6px)` + box shadow เข้มขึ้น

---

### 6. CERTIFICATE SECTION
- Background: `#F0F4FF`
- หัวข้อ: `"Certification"` — Space Grotesk 36px
- Timeline card แนวนอน (horizontal)
- **Certificate Card:**
  - Icon: 📜 หรือ badge SVG
  - ชื่อหลักสูตร: "การพัฒนาเว็บไซต์ที่ทุกคนเข้าถึงได้ (WCAG 2.2)"
  - ผู้จัด: สภาดิจิทัลเพื่อเศรษฐกิจและสังคมแห่งประเทศไทย
  - วันที่: 30 ต.ค. – 1 พ.ย. 2567
  - Role: "ผ่านการรับรองเพื่อทำหน้าที่เป็น WCAG Consultant"
  - Style: Glassmorphism card พร้อม gradient top-border สี Indigo

---

### 7. CONTACT SECTION
- Background: gradient เบาๆ `#6C63FF` → `#A78BFA`
- Text สีขาว
- Layout กลาง center-align
- ข้อมูลติดต่อ:
  - 📧 jiraporn.parkjareon@gmail.com
  - 📞 080-397-8242
  - 📍 กรุงเทพมหานคร
- CTA Button: `"Say Hello 👋"` → เปิด mailto:
- (Optional) Simple contact form: Name / Email / Message / Send

---

### 8. FOOTER
- Background: `#1E1B4B` (Deep Navy)
- Text สีขาว/gray
- เนื้อหา:
  ```
  © 2025 Jiraporn Prakjaroen · Built with passion & pixels
  ```
- Social links icons (ถ้ามี: LinkedIn, GitHub)

---

## 🎬 Animations & Interactions

| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero particles | Float + Mouse parallax | ตลอดเวลา |
| Particles | Dissolve / drift | On scroll |
| Stat cards | Count up number | Enter viewport |
| Section headings | Slide up + fade in | Enter viewport |
| Project cards | Stagger fade in | Enter viewport |
| Skill badges | Pop in with delay | Enter viewport |
| Navbar | Blur + shadow เพิ่ม | On scroll |
| Buttons | Scale 1.03 + shadow | Hover |

> ใช้ `Intersection Observer API` สำหรับ scroll-triggered animations  
> เพิ่ม `prefers-reduced-motion` media query เพื่อ accessibility

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | การปรับ |
|-----------|-------|--------|
| Mobile | < 768px | Stack layout, ซ่อน decoration |
| Tablet | 768–1024px | 2 col grid, ปรับ font ลง |
| Desktop | > 1024px | Full layout |
| Wide | > 1440px | Max-width container 1280px |

---

## 🛠 Tech Stack ที่จะใช้สร้างเว็บ

| ส่วน | เทคโนโลยี |
|------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (Custom Properties + Flexbox/Grid) |
| Interaction | Vanilla JavaScript (ES6+) |
| 3D Effect | Three.js (CDN) |
| Fonts | Google Fonts |
| Icons | Lucide Icons หรือ Font Awesome |
| Hosting (แนะนำ) | GitHub Pages / Vercel / Netlify |

> เนื่องจาก Jiraporn เป็น Frontend Dev อยู่แล้ว — เว็บจะเป็น **single HTML file** หรือ **React** ก็ได้ตามที่ต้องการ

---

## 📂 โครงสร้างไฟล์ (ถ้าแยกไฟล์)

```
portfolio/
├── index.html
├── css/
│   ├── main.css
│   ├── hero.css
│   └── components.css
├── js/
│   ├── main.js
│   ├── three-particles.js
│   └── animations.js
├── assets/
│   ├── images/
│   │   └── profile.jpg
│   └── docs/
│       └── Jiraporn_Resume.pdf
└── favicon.ico
```

---

## ✅ สิ่งที่ต้องเตรียมก่อนสร้างเว็บจริง

- [ ] **รูปโปรไฟล์** สำหรับ About section (ถ้ามี)
- [ ] **Screenshot หรือ URL** ของ 4 โปรเจคภาครัฐ
- [ ] **Resume PDF** สำหรับปุ่ม Download CV
- [ ] **Social Media links** (LinkedIn, GitHub — ถ้ามี)
- [ ] ยืนยัน **ภาษาที่ใช้บนเว็บ** → ไทย / อังกฤษ / สองภาษา?
- [ ] ต้องการ **Contact Form จริง** (ต้องใช้ backend/service) หรือแค่ mailto: link?

---
 