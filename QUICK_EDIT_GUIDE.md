# ⚡ QUICK EDIT GUIDE

Copy-paste these templates to quickly customize your portfolio.

---

## 🎯 HERO SECTION (Your Name & Intro)

**Find this in `index.html` around line 20-40**

Replace with your own:
```html
<h1 class="hero-title">YOUR NAME HERE</h1>
<p class="hero-subtitle">YOUR ROLE • DESCRIPTION • ANOTHER ROLE</p>
<p class="hero-intro">
    Your 1-2 sentence intro. Keep it concise and impactful.
    Explain what you do and why it matters.
</p>
```

---

## 📌 ABOUT ME SECTION

**Find this in `index.html` around line 70-85**

Replace the paragraphs:
```html
<p>
    Tell your story here. Who are you? What drives you?
    Keep it to 2-3 sentences per paragraph.
</p>

<p>
    Second paragraph: What are you learning? What interests you?
    Be genuine and forward-looking.
</p>
```

**Tips:**
- Be personal but professional
- Show your curiosity and motivation
- Mention AI, technology, building, learning

---

## 💡 WHAT MAKES ME DIFFERENT (4 Cards)

**Find this in `index.html` around line 100-150**

Each card template:
```html
<div class="card">
    <div class="card-icon">EMOJI_HERE</div>
    <h3>YOUR TITLE</h3>
    <p>
        2-3 sentences explaining what makes you different.
        Be specific. Give examples if possible.
    </p>
</div>
```

**Example Cards to Use:**
1. 🚀 **Learning by Building** - Build projects to learn
2. ⚡ **Speed & Energy** - Move fast, iterate quickly
3. 🎯 **Practical Results** - Focus on impact, not just theory
4. 📚 **Continuous Growth** - Always learning new things
5. 🤝 **Collaboration** - Work well with others
6. 🧠 **Critical Thinking** - Ask hard questions
7. ⚖️ **Ethical Focus** - Build responsibly
8. 🌍 **Purpose-Driven** - Use tech for good

---

## 🛠️ ADD A NEW PROJECT

**Find projects in `index.html` around line 165-250**

Copy this template and paste it in the projects grid:

```html
<div class="project-card">
    <div class="project-image">
        <div class="placeholder">EMOJI</div>
        <!-- OR replace with: <img src="images/project.jpg" alt="description"> -->
    </div>
    
    <div class="project-content">
        <h3>PROJECT NAME</h3>
        
        <div class="project-meta">
            <span class="meta-label">Problem</span>
            <p>What was the problem or need?</p>
        </div>
        
        <div class="project-meta">
            <span class="meta-label">Solution</span>
            <p>How did you solve it? What tools? (Python, Flask, etc.)</p>
        </div>
        
        <div class="project-meta">
            <span class="meta-label">Impact</span>
            <p>What was the result? Users? Time saved? Learning gained?</p>
        </div>
        
        <a href="https://your-project-link.com" class="project-link">Learn More →</a>
    </div>
</div>
```

**Project Description Formula:**
- **Problem**: Real issue someone had
- **Solution**: What you built (be specific with tech)
- **Impact**: Measurable result or what you learned

**Example:**
```
Problem: Manual data processing took 2 hours per day
Solution: Built Python script with pandas to automate CSV processing
Impact: Reduced processing time to 5 minutes, saved 9.5 hours/week
```

---

## 🎯 EDIT SKILLS SECTION

**Find this in `index.html` around line 360-395**

Skill category template:
```html
<div class="skill-category">
    <h3>CATEGORY NAME</h3>
    <div class="skill-badges">
        <span class="skill-badge">Skill 1</span>
        <span class="skill-badge">Skill 2</span>
        <span class="skill-badge">Skill 3</span>
        <span class="skill-badge">Skill 4</span>
    </div>
</div>
```

**Suggested Categories:**
- Programming (Python, JavaScript, etc.)
- AI & ML (TensorFlow, Prompt Engineering, etc.)
- Tools & Frameworks (Flask, React, etc.)
- Design & Problem Solving
- Soft Skills (Communication, Teamwork, etc.)

---

## 🌍 MISSION & PURPOSE SECTION

**Find this in `index.html` around line 270-320**

Main statement:
```html
<p class="mission-statement">
    Write a powerful 1-sentence statement about your purpose.
    What impact do you want to have?
</p>
```

Three subsections (keep these or customize):
```html
<div class="mission-point">
    <h4>🧠 Why I Learn</h4>
    <p>Why does learning matter to you? What drives your curiosity?</p>
</div>

<div class="mission-point">
    <h4>🌍 My Vision</h4>
    <p>What do you want to achieve with AI or technology?</p>
</div>

<div class="mission-point">
    <h4>🚀 Next Steps</h4>
    <p>What's your immediate goal or next chapter?</p>
</div>
```

---

## 📧 CONTACT SECTION

**Find this in `index.html` around line 400-450**

Update your email:
```html
<a href="mailto:YOUR.EMAIL@example.com" class="contact-method">
    <span class="method-icon">✉️</span>
    <span>YOUR.EMAIL@example.com</span>
</a>
```

Update GitHub link:
```html
<a href="https://github.com/YOUR_USERNAME" target="_blank" class="contact-method">
    <span class="method-icon">💻</span>
    <span>GitHub</span>
</a>
```

Update LinkedIn link:
```html
<a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank" class="contact-method">
    <span class="method-icon">🔗</span>
    <span>LinkedIn</span>
</a>
```

---

## 🎨 CHANGE COLORS

**Find this in `styles.css` at the very top**

Main accent color (blue):
```css
--color-primary: #0066ff;           /* Change this hex code */
--color-primary-hover: #0052cc;     /* Darker version on hover */
```

**Popular color hex codes:**
- Blue: #0066ff
- Purple: #8b5cf6
- Green: #10b981
- Pink: #ec4899
- Orange: #f97316
- Teal: #14b8a6

Just replace the hex code. That's it!

---

## 🌙 CHANGE DARK MODE COLORS

**Find in `styles.css` - Dark mode section**

```css
body.dark-mode {
    --color-bg-dark: #0f0f0f;              /* Background color */
    --color-text-dark: #ffffff;            /* Text color */
    --color-text-secondary-dark: #b0b0b0;  /* Secondary text */
}
```

---

## 🔤 CHANGE FONTS

**Find in `styles.css` - Typography section**

Current font (system font - fast & professional):
```css
--font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```

To use Google Fonts instead:
1. Go to fonts.google.com
2. Pick a font (e.g., "Inter", "Poppins", "Outfit")
3. Add to HTML `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

4. Change CSS variable:
```css
--font-family: 'Poppins', sans-serif;
```

---

## 🎞️ ADD PROJECT IMAGES

Replace placeholder emoji with real image:

**Before:**
```html
<div class="project-image">
    <div class="placeholder">📊</div>
</div>
```

**After:**
```html
<div class="project-image">
    <img src="images/project-name.jpg" alt="Description of project">
</div>
```

**Steps:**
1. Create an `images/` folder in your project
2. Add your project screenshots/images
3. Update the `src` path
4. Update the `alt` text (for accessibility)

---

## ✏️ FOOTER

**Find in `index.html` near the bottom**

Update year and name:
```html
<p>&copy; 2024 YOUR NAME. All rights reserved.</p>
```

---

## 📱 NAVBAR BRANDING

**Find near top of `index.html`**

Update logo/name:
```html
<span class="logo-name">YOUR NAME</span>
```

---

## 🚀 QUICK CHECKLIST

Before launching:

- [ ] Update your name in Hero section
- [ ] Write your About Me section
- [ ] Customize "What Makes Me Different" cards
- [ ] Add your projects (at least 2-3)
- [ ] Update Skills section
- [ ] Write your Mission statement
- [ ] Add real contact email, GitHub, LinkedIn
- [ ] Update footer year and name
- [ ] Change colors if desired
- [ ] Test on mobile (F12, toggle mobile view)
- [ ] Test dark mode (click moon icon)
- [ ] Check all links work
- [ ] Spell-check everything

---

## 🎓 TIPS FOR EACH SECTION

### About Me
- Be authentic
- Show growth mindset
- Mention specific interests (AI, ML, automation, etc.)
- Keep it 2 paragraphs, 3-4 sentences each

### What Makes Me Different
- Show self-awareness
- Real examples > generic statements
- Connect to your actual life
- Show you're different from typical candidates

### Projects
- Real projects only (school, personal, open-source)
- Emphasize YOUR contribution
- Show problem → solution → impact
- Include technologies used
- Link to GitHub or live demo if available

### Mission
- Be inspiring but honest
- 1 powerful statement
- 3 supporting points
- Long-term vision + practical steps

### Skills
- Only list skills you actually have
- Group logically
- 4-6 skills per category
- Include both technical and soft skills

---

**Now go build something amazing! 🚀**

