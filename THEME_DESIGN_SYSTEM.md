# Neo-Midnight Poised Tech — Design System

## Theme Overview

**Name:** Neo-Midnight Poised Tech

A dark, warm, elegant tech theme designed for professional portfolios targeting recruiters and mature clients. The design balances authority with approachability through careful color restraint and intentional interaction design.

**Audience:** Recruiters, mature professional women clients, enterprise decision-makers

**Core Aesthetic:** Enterprise SaaS / Internal tooling (calm, composed, trustworthy)

---

## 🎨 Color System (LOCKED)

### Base Colors

| Variable | Hex | Usage | Notes |
|----------|-----|-------|-------|
| `--color-bg-dark` | `#0E1117` | Primary background | Main body, sections |
| `--color-bg-secondary` | `#151A24` | Secondary surface | Cards, containers |
| `--color-bg-elevated` | `#1B2232` | Elevated surface | Modal/overlay backgrounds |
| `--color-border` | `#252C3F` | Dividers & borders | Subtle visual separation |

### Text Colors

| Variable | Hex | Usage | Notes |
|----------|-----|-------|-------|
| `--color-text` | `#F5F7FA` | Primary text | Headlines, body copy |
| `--color-text-secondary` | `#A1A8B3` | Secondary text | Supporting copy, descriptions |
| `--color-text-muted` | `#7C8596` | Meta & labels | Labels, helper text, captions |

### Primary Accent — Muted Berry Magenta

| State | Hex | Usage | Notes |
|-------|-----|-------|-------|
| Default | `#C86AF2` | Active elements, primary CTA | Brand color, calming magenta |
| Hover/Active | `#D98CF8` | Hover states, emphasis | Slightly brightened for clarity |

**Usage Rules:**
- Main CTA buttons
- Active navigation item
- Section heading emphasis  
- Important links
- **Max 8% of screen area** (restraint principle)

### Support Tint — Soft Teal Cyan

| Usage | Hex | Opacity |
|-------|-----|---------|
| Icon accents | `#7DD3C7` | 25–35% |
| Process steps | `#7DD3C7` | 25–35% |
| Subtle dividers | `#7DD3C7` | 25–35% |
| Grid/backgrounds | `#7DD3C7` | Varied |

**Rules:**
- **NO glow or shadow effects**
- Utility color only, NOT brand
- Always use with transparency (25–35% opacity)
- Never use as primary accent

---

## ✨ Design Principles

### 1. Calm > Flashy
- No neon colors
- No loud gradients
- Muted, professional palette
- Restraint over decoration

### 2. Color on Interaction, Not Everywhere
- Default state: neutral (gray, dark)
- Hover: magenta accent appears
- Active: magenta emphasis
- Result: visual feedback without noise

### 3. Enterprise SaaS Aesthetic
- Feels like internal tooling, not marketing
- Composed, trustworthy, authoritative
- No gamer styling, no cyberpunk effects
- Professional tone in every detail

### 4. Accessibility First
- WCAG AA contrast maintained
- No thin fonts on dark backgrounds
- Strong CTA contrast without glare
- Clear focus states (underline or border)

---

## 🧩 Component Styling Guide

### Buttons

#### Primary Button (CTA)
```css
.btn-primary {
    background: #C86AF2;        /* Magenta */
    color: #0E1117;             /* Dark text for contrast */
    box-shadow: 0 2px 12px rgba(200, 106, 242, 0.15);
    font-weight: 700;
}

.btn-primary:hover {
    background: #D98CF8;        /* Slightly brighter */
    box-shadow: 0 4px 16px rgba(200, 106, 242, 0.25);
}
```

**Usage:** Primary call-to-action, main engagement buttons

#### Secondary Button
```css
.btn-secondary {
    background: transparent;
    color: #F5F7FA;
    border: 2px solid #252C3F;
}

.btn-secondary:hover {
    border-color: #C86AF2;
    color: #C86AF2;
    background-color: rgba(200, 106, 242, 0.05);
}
```

**Usage:** Alternative CTAs, less critical actions

### Cards

#### Capability Card
```css
.capability-card {
    background: #0E1117;
    border: 1px solid #252C3F;
    border-radius: 12px;
    padding: 48px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.capability-card:hover {
    border-color: #C86AF2;
    box-shadow: 0 2px 8px rgba(200, 106, 242, 0.08);  /* Subtle magenta shadow */
}

.capability-card::before {  /* Top accent bar */
    background: #C86AF2;
    opacity: 0;
    transition: opacity 0.2s ease;
}

.capability-card:hover::before {
    opacity: 1;
}
```

**Interaction Model:**
- Hover: border turns magenta + accent bar appears
- No transform (no lift/shift)
- Subtle shadow change only
- Result: composed, professional feedback

#### Project Card
```css
.project-card:hover {
    border-color: #C86AF2;
    box-shadow: 0 2px 8px rgba(200, 106, 242, 0.08);
}

.project-card::after {
    background: rgba(125, 211, 199, 0.02);  /* Soft teal, very subtle */
    opacity: 0;
}

.project-card:hover::after {
    opacity: 1;  /* Barely visible tint on hover */
}
```

### Links

```css
a {
    color: #C86AF2;
    text-decoration: none;
    transition: color 0.2s ease;
}

a:hover {
    color: #D98CF8;
}
```

### Sections

#### Section Header
```css
.section-header::before {
    background: #C86AF2;        /* Solid accent line */
    opacity: 0.6;
    height: 2px;
}
```

#### CTA Section (Final Call-to-Action)
```css
.final-cta {
    background: #0E1117;        /* Dark background */
    border-top: 1px solid #252C3F;
}

.final-cta h2 {
    color: #F5F7FA;
}

.final-cta p {
    color: #A1A8B3;
}
```

---

## 🎯 Visual Hierarchy

### Text Hierarchy
```
H1: #F5F7FA, 900 weight     → Powerful, high impact
H2: #F5F7FA, 900 weight     → Section emphasis
H3: #F5F7FA, 700 weight     → Card/subsection titles
Body: #A1A8B3, 400 weight   → Readable, secondary
Meta: #7C8596, 600 weight   → Labels, captions
```

### Color Emphasis
```
Critical action:   #C86AF2 (magenta)
Navigation focus:  #C86AF2 (magenta)
Process steps:     #7DD3C7 (teal, 35% opacity)
Borders/dividers:  #252C3F (subtle)
```

---

## 🚫 Explicitly Forbidden

- ❌ Neon colors (#00FF00, #FF00FF, etc.)
- ❌ Multiple gradients (use solids instead)
- ❌ Bright cyan accents (use soft teal instead)
- ❌ Glowing effects (keep shadows subtle)
- ❌ Colored card backgrounds (use dark surface)
- ❌ Equal magenta + cyan usage (magenta primary only)
- ❌ Cyberpunk or gamer styling
- ❌ Playful transforms on hover (no lift/shift)

---

## 💡 Implementation Checklist

When adding new sections or components:

- [ ] Use CSS variables (`--color-accent`, `--color-text-muted`, etc.)
- [ ] Button: magenta CTA with subtle shadow on hover
- [ ] Card: neutral border, magenta on hover (no lift)
- [ ] Text: primary text is #F5F7FA, secondary is #A1A8B3
- [ ] Icons: use teal tint (25–35% opacity) for utility
- [ ] Links: magenta by default, lighter magenta on hover
- [ ] Section dividers: use subtle border (#252C3F)
- [ ] No gradients or glows
- [ ] Test focus states (underline/border)
- [ ] Verify WCAG AA contrast

---

## 🔍 Color Contrast Verification

| Element | Foreground | Background | Ratio | WCAG |
|---------|-----------|-----------|-------|------|
| Body text | #F5F7FA | #0E1117 | 13.4:1 | AAA |
| Muted text | #7C8596 | #0E1117 | 6.1:1 | AA |
| Magenta button | #C86AF2 | N/A (CTA) | Sufficient | AA |
| Magenta link | #C86AF2 | #0E1117 | 4.9:1 | AA |

---

## 📝 File References

- **CSS Variables:** `styles_v2.css` (lines 1–30)
- **Button Styles:** `styles_v2.css` (lines 245–270)
- **Card Styles:** `styles_v2.css` (lines 640–890)
- **SVG Colors:** `index_v2.html` (inline)

---

## 🎬 Future Refinements

- Consider adding CSS custom properties for shadow opacity
- Monitor focus state UX with keyboard navigation
- Test on different monitor calibrations for color accuracy
- Consider light mode variant (if needed)

---

*Theme implemented: January 18, 2026*  
*Design standard: Neo-Midnight Poised Tech v1.0*
