# ✅ GETTING STARTED CHECKLIST

Follow these steps to launch your portfolio in 30 minutes.

---

## 🎯 PHASE 1: SETUP (5 Minutes)

- [ ] Files are in: `C:\Users\satya\OneDrive\Desktop\sijatha_portfolio\`
- [ ] Check you have these 5 files:
  - [ ] index.html
  - [ ] styles.css
  - [ ] script.js
  - [ ] README.md
  - [ ] QUICK_EDIT_GUIDE.md
- [ ] Open `index.html` in your text editor (VS Code recommended)
- [ ] Open `index.html` in a browser to see it live

---

## 📝 PHASE 2: QUICK EDIT (15 Minutes)

Edit these in `index.html` (use Ctrl+F to find):

### Must Do:
- [ ] **Line ~25**: Change `<h1 class="hero-title">Your Name</h1>`
  - Replace "Your Name" with your actual name

- [ ] **Line ~27**: Change `<p class="hero-subtitle">AI Builder • Student • Problem Solver</p>`
  - Make it match your role/interests

- [ ] **Line ~30-33**: Edit the hero intro paragraph
  - Write 2 sentences about yourself

- [ ] **Line ~75-85**: Edit the About Me section
  - Replace both paragraphs with your story

- [ ] **Line ~103-145**: Edit "What Makes Me Different"
  - Customize each of the 4 cards
  - Keep or change emojis as you like

- [ ] **Line ~165-250**: Edit Projects
  - Update existing projects OR
  - Delete them and add your own
  - Use QUICK_EDIT_GUIDE.md for template

- [ ] **Line ~270-320**: Edit Mission section
  - Change the main statement
  - Update the 3 subsections

- [ ] **Line ~360-395**: Edit Skills
  - Add your actual skills
  - Keep or change categories

- [ ] **Line ~420-440**: Update Contact
  - Change email address
  - Change GitHub URL
  - Change LinkedIn URL

- [ ] **Line ~475**: Edit Footer
  - Update year (if needed)
  - Change to your name

### Optional (Can Do Later):
- [ ] Customize colors in `styles.css`
- [ ] Change fonts
- [ ] Add project images

---

## 🧪 PHASE 3: TEST (5 Minutes)

In your browser:

- [ ] **Test on Desktop**: Open portfolio, scroll through all sections
- [ ] **Test Dark Mode**: Click the moon icon (🌙) in top right
  - Should switch to dark theme
  - Should switch back when clicked again
- [ ] **Test Mobile**: 
  - Press F12 (open Developer Tools)
  - Click the mobile icon (top left of DevTools)
  - Toggle between portrait/landscape
  - Check everything is readable
- [ ] **Test Buttons**:
  - Click "View Projects" → Should scroll to projects
  - Click "Contact Me" → Should scroll to contact
- [ ] **Test Contact Form**:
  - Fill out the contact form
  - Click "Send Message"
  - Should show "Message Saved!"
  - Check console: Press F12 → Console → type: `window.viewContactMessages()`

---

## 🚀 PHASE 4: DEPLOY (5 Minutes)

Choose one option:

### OPTION A: GitHub Pages (Easiest)
- [ ] Go to github.com and sign up (if needed)
- [ ] Create new repository: `username.github.io`
- [ ] Upload your 3 files:
  - [ ] index.html
  - [ ] styles.css
  - [ ] script.js
- [ ] Wait 2 minutes
- [ ] Your site is live at: `https://username.github.io`

### OPTION B: Vercel (Modern)
- [ ] Go to vercel.com
- [ ] Sign up with GitHub
- [ ] Import your GitHub repository
- [ ] Click Deploy
- [ ] Wait 1 minute
- [ ] Your site is live at: `https://yourname.vercel.app`

### OPTION C: Netlify (Also Good)
- [ ] Go to netlify.com
- [ ] Sign up with GitHub
- [ ] Select your repo
- [ ] Click Deploy
- [ ] Wait 1 minute
- [ ] Your site is live at: `https://yourname.netlify.app`

See DEPLOYMENT.md for full details.

---

## 📋 DETAILED EDIT CHECKLIST

### Hero Section (Most Important!)
**File:** index.html | **Lines:** ~25-35

```html
<!-- FIND THIS: -->
<h1 class="hero-title">Your Name</h1>
<p class="hero-subtitle">AI Builder • Student • Problem Solver</p>
<p class="hero-intro">
    I build creative AI solutions and learn by doing. 
    Passionate about making technology accessible and impactful.
</p>

<!-- REPLACE WITH YOUR INFO -->
<h1 class="hero-title">Sarah Chen</h1>
<p class="hero-subtitle">AI Developer • High School Student • Researcher</p>
<p class="hero-intro">
    I develop AI tools to solve real problems. 
    Interested in machine learning and human-AI collaboration.
</p>
```

- [ ] Replaced with actual name
- [ ] Updated title/role
- [ ] Updated intro (your voice, not generic)

### About Me (Show Your Personality)
**File:** index.html | **Lines:** ~75-85

- [ ] Paragraph 1: Who are you? What drives you?
- [ ] Paragraph 2: What are you learning? What matters to you?
- [ ] Removed placeholder text completely
- [ ] Each paragraph is 2-4 sentences
- [ ] Authentic and genuine tone

### Projects (Your Best Work)
**File:** index.html | **Lines:** ~165-250

For EACH project:
- [ ] Project name is specific and clear
- [ ] Problem statement is real (not made up)
- [ ] Solution explains what you built (with tech)
- [ ] Impact shows measurable result or learning
- [ ] "Learn More" link goes somewhere (GitHub, live demo, or #)

Example:
```
❌ Bad: "AI project" → Too vague
✅ Good: "Email Spam Classifier" → Specific

❌ Bad: "Used AI" → Unclear
✅ Good: "Used TensorFlow to build a spam detector" → Clear tech

❌ Bad: "It worked" → No impact
✅ Good: "Achieved 94% accuracy, catching 1000+ spam emails" → Impact!
```

### Skills
**File:** index.html | **Lines:** ~360-395

- [ ] Only skills you actually have (no lying!)
- [ ] 3-4 categories maximum
- [ ] 4-6 skills per category
- [ ] Realistic for your level

### Contact Info
**File:** index.html | **Lines:** ~420-440

- [ ] Email updated to YOUR email
- [ ] GitHub link updated to YOUR GitHub
- [ ] LinkedIn link updated to YOUR LinkedIn (or removed if you don't have one)

---

## 🎨 OPTIONAL CUSTOMIZATION

These are nice but not necessary:

### Colors
**File:** styles.css | **Line ~10**

```css
--color-primary: #0066ff;  /* Change this hex code */
```

Popular colors:
- Blue: #0066ff (current)
- Purple: #8b5cf6
- Green: #10b981
- Orange: #f97316

- [ ] Picked a color if you want to change it

### Fonts
**File:** styles.css | **Line ~20**

Google Fonts: fonts.google.com

- [ ] Found a font you like (optional)
- [ ] Added to HTML head (optional)
- [ ] Updated CSS variable (optional)

---

## ✨ FINAL CHECKS (Before Going Live)

- [ ] Opened portfolio in browser
- [ ] Scrolled through all sections
- [ ] Tested dark mode toggle
- [ ] Tested on mobile view
- [ ] Tested "View Projects" button
- [ ] Tested "Contact Me" button
- [ ] Filled out and submitted contact form
- [ ] All text is your actual content (not placeholders)
- [ ] No spelling or grammar errors
- [ ] Email address is correct
- [ ] Links work (click them!)
- [ ] Images load (if you added any)
- [ ] Footer has current year and your name
- [ ] Navbar logo is your name
- [ ] Ready to share with the world!

---

## 📊 PROGRESS TRACKER

Mark your progress:

```
Phase 1: SETUP               [████████████████████] 100% ✓
Phase 2: QUICK EDIT          [████░░░░░░░░░░░░░░░░] 20% (in progress)
Phase 3: TEST                [░░░░░░░░░░░░░░░░░░░░] 0%
Phase 4: DEPLOY              [░░░░░░░░░░░░░░░░░░░░] 0%
```

---

## 🎓 YOUR PORTFOLIO STORY

Each section tells a story:

1. **Hero** → "Here's who I am"
2. **About** → "This is why I'm doing this"
3. **Different** → "Here's why I stand out"
4. **Projects** → "Look at what I built"
5. **Mission** → "Here's what I care about"
6. **Skills** → "Here's what I can do"
7. **Contact** → "Let's talk!"

Make sure each section is honest and compelling.

---

## 🚀 AFTER GOING LIVE

Once deployed:

- [ ] Test live URL in browser
- [ ] Share with friends/family
- [ ] Share on LinkedIn
- [ ] Share on social media
- [ ] Add to resume/applications
- [ ] Email to teachers/mentors
- [ ] Get feedback

---

## 📝 COMMON MISTAKES TO AVOID

❌ **Don't:**
- Copy-paste generic content
- Leave placeholder text
- Make spelling mistakes
- Use outdated projects
- Hide your GitHub
- Make it too complicated
- Add too many animations
- Use childish design

✅ **Do:**
- Be authentic
- Be specific
- Be clear
- Be updated
- Be proud of your work
- Keep it simple
- Proofread everything
- Show real projects

---

## 💾 BACKUP YOUR WORK

Save copies of your files:

```
// Local copy (on your computer)
C:\Users\satya\OneDrive\Desktop\sijatha_portfolio\
(You already have this)

// GitHub backup
github.com/your-username/your-portfolio
(After you deploy)

// Recommended: ZIP backup
Right-click folder → Send to → Compressed folder
Creates: sijatha_portfolio.zip
(Keep as backup)
```

---

## 🆘 QUICK HELP

**Site doesn't load?**
- Did you open index.html in a browser?
- Is it the full file path? Try just double-clicking the file.

**Styles look wrong?**
- Make sure styles.css is in the same folder as index.html
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

**Dark mode doesn't work?**
- Open as a file from disk (not a web server)
- Or use a local server: `python -m http.server 8000`

**Contact form not working?**
- Open browser console (F12)
- Check for errors
- Make sure JavaScript is enabled

**Deployment issues?**
- See DEPLOYMENT.md for detailed instructions
- Wait 2-5 minutes for changes to appear
- Check file names exactly match

---

## 🎉 YOU'RE READY!

You now have:
✅ A professional portfolio
✅ Clean, modern design
✅ Easy to customize
✅ Easy to deploy
✅ Easy to update

**Now go make it amazing! 🚀**

---

### Getting Started Checklist Summary

Just 3 quick steps:
1. **Edit** - Add your content (~15 min)
2. **Test** - Make sure it works (~5 min)
3. **Deploy** - Put it online (~5 min)

**Total: 25 minutes from now to live portfolio**

You got this! 💪
