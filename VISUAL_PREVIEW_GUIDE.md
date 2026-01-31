# 🎨 Visual Preview & Section Breakdown
## Senior Engineer Portfolio Template

This document shows you what each section looks like and what to fill in.

---

## 📍 Hero Section
**Location:** Top of page, above fold
**Purpose:** Establish trust immediately

```
┌─────────────────────────────────────┐
│                                     │
│   Senior Systems Engineer           │  ← Headline (bold, 48px)
│                                     │
│   Design systems that scale,        │  ← Subheadline (24px, secondary color)
│   fail gracefully, and think        │
│   long-term.                        │
│                                     │
│   [Opening paragraph explaining     │  ← Description (16px, good line height)
│    your seniority and scope]        │
│                                     │
│   [See My Work]  [Get in Touch]    │  ← Two CTAs
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- Change headline to your positioning
- Change subheadline to something memorable
- Update description with your scope and experience
- Update CTA links (email, LinkedIn)

---

## 📍 Core Capabilities Section
**Location:** Below hero
**Purpose:** Show what you're strong at, with proof

```
┌─────────────────────────────────────┐
│ CORE CAPABILITIES                   │  ← Section title
│ What I'm strong at.                 │  ← Subtitle
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Distributed Systems Architecture│ │
│ │ Designing systems that operate  │ │
│ │ reliably across regions...      │ │  ← Card 1 (2-column on desktop)
│ │                                 │ │
│ │ Real Work:                      │ │
│ │ • Built a multi-region event   │ │
│ │ • Designed consistent caching  │ │
│ │ • Led incident response        │ │
│ │                                 │ │
│ │ Tech: Kafka, Redis,            │ │
│ │ PostgreSQL, Golang, gRPC       │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Production Operations &         │ │
│ │ Observability                   │ │  ← Card 2
│ │ [Similar format...]             │ │
│ └─────────────────────────────────┘ │
│                                     │
│ [4 more capability cards...]        │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- 5-6 capability titles (your strengths)
- Scope sentence for each
- 3 real work examples per capability
- Tech stack for each

**Key:** Lead with outcomes, end with tools. Not the reverse.

---

## 📍 How I Think Section
**Location:** Below capabilities
**Purpose:** Show mental models and seniority

```
┌─────────────────────────────────────┐
│ HOW I THINK                         │  ← Section title
│ Principles grounded in experience.  │  ← Subtitle
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Trade-offs First, Trends Second │ │
│ │ Every system design is a         │ │
│ │ negotiation between speed,       │ │
│ │ safety, simplicity, and cost.    │ │  ← Principle 1
│ │ I evaluate options against       │ │
│ │ these dimensions explicitly.     │ │
│ │                                 │ │
│ │ Example: When evaluating        │ │
│ │ databases, I start with         │ │
│ │ consistency/availability         │ │
│ │ guarantees, not benchmarks.      │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Observability Is Non-Negotiable │ │
│ │ [Similar format...]              │ │  ← Principle 2
│ └─────────────────────────────────┘ │
│                                     │
│ [4 more principles...]              │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- 5-6 principle titles (2-5 words each)
- Explanation of each principle
- Real example for each

**Key:** No buzzwords. Grounded in what you've actually learned.

---

## 📍 Why Work With Me Section
**Location:** After principles
**Purpose:** Reduce hiring risk

```
┌─────────────────────────────────────┐
│ WHY WORK WITH ME                    │  ← Section title
│ What you can rely on.               │  ← Subtitle
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Sound Judgment Under Pressure   │ │
│ │ I don't panic when systems      │ │
│ │ break. I've managed incidents   │ │
│ │ affecting millions in prod.     │ │  ← Card 1 (2-column)
│ │                                 │ │
│ │ Credibility: Led incident       │ │
│ │ response reaching <5 min        │ │
│ │ recovery time.                  │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ Ownership of Outcomes           │ │
│ │ I don't hand off work at the    │ │
│ │ finish line.                    │ │  ← Card 2
│ │ [Similar format...]             │ │
│ └─────────────────────────────────┘ │
│                                     │
│ [2 more cards...]                   │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- 4 card titles (promise statements)
- Description of each (1-2 sentences)
- Credibility anchor (proof, not claims)

---

## 📍 Representative Architecture Section
**Location:** Center of page, visual
**Purpose:** Show systems thinking

```
┌─────────────────────────────────────┐
│ REPRESENTATIVE ARCHITECTURE         │  ← Section title
│ How I design systems.               │  ← Subtitle
│                                     │
│ Multi-Region Event Processing       │  ← System name
│ System                              │
│                                     │
│ ┌───────────────────────────────┐   │
│ │ Client Layer                  │   │
│ │ Web / Mobile                  │   │
│ └───────────────────────────────┘   │
│              ↓                       │  ← Simple box diagram
│ ┌───────────────────────────────┐   │
│ │ API Gateway (per-region)      │   │
│ └───────────────────────────────┘   │
│              ↓                       │
│ ┌───────────────────────────────┐   │
│ │ Kafka Stream                  │   │
│ └───────────────────────────────┘   │
│              ↓                       │
│ ┌─────────┬─────────┬─────────────┐ │
│ │ Proc A  │ Proc B  │ Proc C      │ │
│ └─────────┴─────────┴─────────────┘ │
│              ↓                       │
│ ┌──────────────────────────────────┐│
│ │ Persistence Layer                ││
│ │ • Primary DB (strong)            ││
│ │ • Cache (eventual)               ││
│ │ • Time-series (append-only)      ││
│ └──────────────────────────────────┘│
│                                     │
│ Why This Structure                  │
│ ────────────────────────────────    │
│ This system had to handle 2M+       │
│ events/sec, operate across 2        │
│ datacenters, degrade gracefully.    │
│ [Full explanation...]               │
│                                     │
│ Trade-offs Made                     │
│ ────────────────────────────────    │
│ We chose eventual consistency...    │
│ [Full tradeoff explanation...]      │
│                                     │
│ What It Solves                      │
│ ────────────────────────────────    │
│ • Horizontal scalability            │
│ • Regional independence             │
│ • Observability                     │
│ • Clear failure modes               │
│                                     │
│ What I'd Change Today               │
│ ────────────────────────────────    │
│ Looking back, I'd split the stream  │
│ processor tier into smaller,        │
│ single-purpose services...          │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- System name
- Diagram (boxes and arrows showing layers)
- Why this structure exists
- Trade-offs made
- What problems it solves
- What you'd change today (honest reflection)

---

## 📍 Representative Projects Section
**Location:** Lower half of page
**Purpose:** Proof of work and thinking

```
┌─────────────────────────────────────┐
│ REPRESENTATIVE PROJECTS             │  ← Section title
│ Proof of work and thinking.         │  ← Subtitle
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ PROJECT 1: Distributed Tracing  │ │
│ │ Implementation                  │ │
│ │                                 │ │
│ │ Context                         │ │
│ │ A Slack instance serves 500K+   │ │
│ │ users. Incident response was    │ │
│ │ unpredictable...                │ │  ← Project card
│ │                                 │ │
│ │ The Problem                     │ │
│ │ Engineers couldn't trace a      │ │
│ │ request across services...      │ │
│ │                                 │ │
│ │ The Decision                    │ │
│ │ I evaluated three approaches... │ │
│ │                                 │ │
│ │ Outcome & Impact                │ │
│ │ Incident response time dropped  │ │
│ │ from 30 minutes to 5 minutes.   │ │
│ │                                 │ │
│ │ What Was Learned                │ │
│ │ The biggest win wasn't the      │ │
│ │ technology—it was forcing       │ │
│ │ teams to think about service    │ │
│ │ boundaries...                   │ │
│ └─────────────────────────────────┘ │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ PROJECT 2: Database Migration   │ │
│ │ [Similar format...]              │ │
│ └─────────────────────────────────┘ │
│                                     │
│ [2 more projects...]                │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize (per project):**
- Project title
- Context (why it mattered)
- Problem (what was wrong)
- Decision (how you approached it)
- Outcome (what changed, with numbers)
- Learning (honest reflection)

**Key:** Show you think about people, not just code.

---

## 📍 Experience & Expertise Section
**Location:** Lower page
**Purpose:** Depth over time

```
┌─────────────────────────────────────┐
│ EXPERIENCE & EXPERTISE              │  ← Section title
│ Depth over time.                    │  ← Subtitle
│                                     │
│ ┌───────────────────────┐           │
│ │ Distributed Systems   │           │
│ │ 12+ years | Scale:    │           │  ← Item 1 (2-column grid)
│ │ 10M+ DAU              │           │
│ │                       │           │
│ │ Built systems         │           │
│ │ handling 10M+ daily   │           │
│ │ active users, 2M+     │           │
│ │ events/sec...         │           │
│ └───────────────────────┘           │
│ ┌───────────────────────┐           │
│ │ Production Operations │           │
│ │ 10 years | Scale:     │           │  ← Item 2
│ │ 100+ services         │           │
│ │ [Similar...]          │           │
│ └───────────────────────┘           │
│                                     │
│ [6 more expertise items...]         │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- 6-8 expertise titles
- Years of depth
- Scale or scope
- One-line description

---

## 📍 About Section
**Location:** Near bottom
**Purpose:** Personal context, make relatable

```
┌─────────────────────────────────────┐
│ ABOUT                               │  ← Section title
│                                     │
│ [Personal narrative paragraphs]     │
│                                     │
│ I've built systems and led teams    │
│ for over a decade, and the pattern  │
│ I notice is this: good engineering  │
│ isn't about being clever—it's       │
│ about being clear.                  │
│                                     │
│ [More paragraphs...]                │
│                                     │
│ ┌─────────────────────────────────┐ │
│ │ WHAT MATTERS TO ME IN WORK      │ │
│ │                                 │ │
│ │ Clarity over cleverness          │ │  ← Values
│ │ I'll take a straightforward...   │ │
│ │                                 │ │
│ │ Long-term thinking               │ │
│ │ I optimize for the next 3-5...  │ │
│ │                                 │ │
│ │ Psychological safety             │ │
│ │ I won't work somewhere that...  │ │
│ │                                 │ │
│ │ Growth and mentorship            │ │
│ │ I'm interested in roles...      │ │
│ └─────────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- Your narrative (4-5 paragraphs)
- Why you do this work
- What you care about
- 4 values/principles

**Key:** Warm but professional. No oversharing.

---

## 📍 Final CTA Section
**Location:** Bottom of page
**Purpose:** Clear, low-pressure contact

```
┌─────────────────────────────────────┐
│                                     │
│ LET'S TALK                          │  ← Heading
│                                     │
│ I'm always interested in            │
│ conversations about hard technical  │  ← Closing statement
│ problems, team building, and how    │
│ to do sustainable engineering.      │
│ If you think there's a fit, let's   │
│ talk.                               │
│                                     │
│ [Email]  [LinkedIn]                │  ← Two action buttons
│                                     │
└─────────────────────────────────────┘
```

**What to Customize:**
- Closing statement (1-2 sentences)
- Email link
- LinkedIn link

**Key:** Confident, not desperate.

---

## 🎨 Overall Layout

```
┌───────────────────────────────┐
│     NAVIGATION BAR            │  Sticky nav with section links
├───────────────────────────────┤
│                               │
│     HERO SECTION              │  Above fold, establishes trust
│                               │
├───────────────────────────────┤
│                               │
│  CORE CAPABILITIES (Grid)     │  2-column on desktop
│                               │
├───────────────────────────────┤
│                               │
│  HOW I THINK (Cards)          │  2-column on desktop
│                               │
├───────────────────────────────┤
│                               │
│  WHY WORK WITH ME (Grid)      │  2-column on desktop
│                               │
├───────────────────────────────┤
│                               │
│  REPRESENTATIVE ARCHITECTURE  │  Full-width section with diagram
│                               │
├───────────────────────────────┤
│                               │
│  REPRESENTATIVE PROJECTS      │  Full-width cards, detailed
│                               │
├───────────────────────────────┤
│                               │
│  EXPERIENCE & EXPERTISE       │  2-column grid
│                               │
├───────────────────────────────┤
│                               │
│  ABOUT                        │  Narrative + values box
│                               │
├───────────────────────────────┤
│                               │
│  FINAL CTA                    │  Highlighted section, clear action
│                               │
├───────────────────────────────┤
│     FOOTER                    │  Minimal, just copyright
└───────────────────────────────┘
```

---

## 🎨 Color Scheme

```
Background:      #ffffff (white)
Secondary BG:    #f9fafb (light gray)
Text Primary:    #1a1a1a (dark)
Text Secondary:  #666666 (medium gray)
Text Tertiary:   #999999 (light gray)
Accent:          #0066ff (blue) ← Can customize
Border:          #e5e7eb (light gray)
```

---

## 📱 Responsive Breakpoints

**Desktop (768px+):**
- 2-column grids for cards
- Full width sections
- Generous padding

**Mobile (<768px):**
- 1-column layout
- Single card per row
- Smaller font sizes
- Reduced padding

---

## ✅ Visual Checklist

Before deploying, verify visually:

- [ ] All text is readable (sufficient contrast)
- [ ] Sections have clear visual separation
- [ ] Spacing is consistent throughout
- [ ] Cards/boxes are well-aligned
- [ ] Navigation links are visible
- [ ] CTA buttons are obvious
- [ ] Architecture diagram is clear
- [ ] Mobile layout looks good
- [ ] Colors feel professional
- [ ] No jarring visual elements

---

This visual guide should help you understand the layout and know what to put where.

**Start with `CONTENT_TEMPLATE.md` to plan your content, then use this guide to visualize it in the HTML.**
