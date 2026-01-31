# 🚀 ENTERPRISE PORTFOLIO V2 - QUICK START (15 MIN)

## ⚡ Get Started in 15 Minutes

This is a **quick start guide for the new enterprise AI portfolio**. For detailed customization, see `ENTERPRISE_GUIDE.md`.

---

## 📌 File Locations

- **Main page:** `index_v2.html` ← Open this in browser
- **Styling:** `styles_v2.css`
- **JavaScript:** `script_v2.js`
- **Project detail template:** `project-detail.html`
- **Documentation:** `ENTERPRISE_GUIDE.md` (full guide)

---

## 🎯 5-Minute Customization

### 1. Open `index_v2.html` in your text editor

### 2. Change Your Name (Line ~25 & ~60)
```html
<!-- Line 25: Logo -->
<span class="logo">AI</span>          <!-- Change to your initials -->
<span class="brand-text">Engineer</span>  <!-- Keep or change -->

<!-- Line 60: Hero Title -->
<h1 class="hero-title">
    AI Engineer & Data Scientist  <!-- Change to your title -->
</h1>
```

### 3. Update Hero Section (Line ~63-75)
```html
<p class="hero-subtitle">
    Building intelligent, data-driven systems...  <!-- Your subtitle -->
</p>

<p class="hero-description">
    Specializing in machine learning, generative AI...  <!-- Your description -->
</p>
```

### 4. Update Dashboard Metrics (Line ~95-110)
```html
<div class="metric-label">Models</div>
<div class="metric-value">12+</div>  <!-- Change numbers -->

<div class="metric-label">Projects</div>
<div class="metric-value">8</div>  <!-- Change numbers -->
```

### 5. Update Projects (Line ~360-530)

For each project, change:
```html
<h3>Predictive Analytics Platform</h3>  <!-- Project name -->

<p class="project-impact">
    Built ML system predicting...  <!-- Impact statement -->
</p>

<div class="detail-item">
    <span class="detail-label">Impact:</span>
    <span class="detail-value">$500K saved annually</span>  <!-- Your metric -->
</div>

<div class="detail-item">
    <span class="detail-label">Tech Stack:</span>
    <span class="detail-value">Python, XGBoost, PostgreSQL, Plotly</span>  <!-- Your tech -->
</div>
```

### 6. Update Links (Line ~655-670)
```html
<a href="https://github.com/YOUR_USERNAME" target="_blank" class="btn btn-secondary">GitHub Profile</a>
<a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank" class="btn btn-secondary">LinkedIn</a>
<a href="mailto:your.email@example.com" class="btn btn-primary">Download Resume</a>
```

### 7. Update Footer (Line ~750-765)
```html
<a href="https://github.com/YOUR_USERNAME" target="_blank">GitHub</a>
<a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank">LinkedIn</a>
<a href="mailto:your.email@example.com">Email</a>
```

---

## 🎨 1-Minute Color Change

In `styles_v2.css` (Line ~30):

```css
--color-primary: #3b82f6;  /* Change this hex code */
```

**Popular colors:**
- `#3b82f6` - Blue (current)
- `#8b5cf6` - Purple
- `#14b8a6` - Teal
- `#10b981` - Emerald
- `#ec4899` - Pink
- `#f97316` - Orange

---

## ✅ Quick Test Checklist

1. **Open in browser:** `http://localhost:8000/index_v2.html`
2. **Scroll through** all sections
3. **Click buttons:**
   - "Explore Projects" (should scroll smoothly)
   - "Connect on LinkedIn" (should open LinkedIn)
4. **Test dark mode:** Click moon icon (🌙) in top-right
5. **Test mobile:** Press F12 → click mobile device icon
6. **Check all links:** GitHub, LinkedIn, email

---

## 📱 What the Sections Are

| Section | Purpose | Edit Location |
|---------|---------|---------------|
| **Nav** | Logo + nav links | Line 15-30 |
| **Hero** | Your intro + image | Line 55-115 |
| **Capabilities** | 6 skills cards | Line 145-260 |
| **Problem-Solving** | 6-step approach | Line 280-330 |
| **Projects** | 4-8 project cards | Line 360-530 |
| **Skills** | Metrics dashboard | Line 570-615 |
| **About** | Your bio + buttons | Line 625-670 |
| **CTA** | Final call-to-action | Line 690-710 |
| **Footer** | Links + copyright | Line 750-765 |

---

## 🔧 Key Customizations

### Change Logo
**Line ~25:**
```html
<span class="logo">AI</span>  <!-- Change "AI" to your initials -->
```

### Change Title
**Line ~60:**
```html
<h1 class="hero-title">Your Title Here</h1>
```

### Update Dashboard
**Line ~95-110:** Change the metric values

### Add/Remove Projects
**Line ~360:** Copy entire `<div class="project-card">...</div>` and paste to add more

### Update Skills
**Line ~570:** Change skill names and percentages

### Change Links
**Throughout:** Replace all GitHub, LinkedIn, email URLs

---

## 🚀 Deploy in 5 Minutes

### Option 1: Vercel (Easiest)
1. Go to vercel.com
2. Click "Add New Project"
3. Import your GitHub repo
4. Click "Deploy"
5. Done! Live at `yourname.vercel.app`

### Option 2: GitHub Pages
1. Push to GitHub: `username/portfolio`
2. Settings → Pages → Source: main
3. Live at: `username.github.io/index_v2.html`

### Option 3: Netlify
1. Go to netlify.com
2. Connect GitHub or drag files
3. Deploy
4. Live at: `yourname.netlify.app`

---

## 📊 Before Publishing

- [ ] All text customized (no placeholder text)
- [ ] All links updated (GitHub, LinkedIn, email)
- [ ] Tested on desktop
- [ ] Tested on mobile (F12)
- [ ] Dark mode looks good (click 🌙)
- [ ] All buttons work
- [ ] Spelling/grammar correct

---

## 💡 Pro Tips

1. **Be Specific in Projects**
   - ❌ "AI project"
   - ✅ "Predictive Analytics Platform using XGBoost"

2. **Use Numbers**
   - ❌ "Saved money"
   - ✅ "$500K saved annually"

3. **Show Impact**
   - ❌ "Built a model"
   - ✅ "94% accuracy, processing 2M predictions/month"

4. **Tech Stack Matters**
   - List actual technologies: Python, FastAPI, PostgreSQL, Docker, etc.

5. **Keep It Updated**
   - Add new projects every 3 months
   - Update skills as you learn

---

## 🎯 What Impresses Recruiters

✅ **Specific metrics** - Numbers, percentages, impact
✅ **Real projects** - Actual work you've done
✅ **Tech stack** - Shows technical depth
✅ **Professional design** - Attention to detail
✅ **Easy to read** - Clear structure, good spacing
✅ **Active links** - Working GitHub, LinkedIn, etc.
✅ **Regular updates** - Fresh content shows you're active

---

## ❓ Common Questions

**Q: How do I add more projects?**
A: Copy the entire `<div class="project-card">` section and paste below.

**Q: How do I change the color?**
A: Edit `--color-primary: #3b82f6;` in styles_v2.css line 30.

**Q: How do I add images to projects?**
A: Replace the `<div class="placeholder">` with `<img src="path.jpg" alt="desc">`.

**Q: Can I change the layout?**
A: Yes, but it's complex. See ENTERPRISE_GUIDE.md for CSS details.

**Q: How do I test dark mode?**
A: Click the moon icon (🌙) in the top-right corner.

**Q: Is this mobile-friendly?**
A: Yes! Test with F12 → toggle mobile device. Should work on all sizes.

---

## 📞 Need Help?

- **Full customization guide:** Read `ENTERPRISE_GUIDE.md`
- **Understand all features:** See `PORTFOLIO_V2_SUMMARY.md`
- **Deployment steps:** Check `DEPLOYMENT.md`

---

## ✨ You're All Set!

**In 15 minutes, you now have:**
- ✅ Professional AI portfolio
- ✅ Enterprise-grade design
- ✅ Dark mode toggle
- ✅ Mobile responsive
- ✅ SaaS aesthetic
- ✅ Project showcase
- ✅ Ready to deploy

**Next: Customize, deploy, and start getting opportunities! 🚀**

---

## 📝 Checklist to Go Live

1. **Customize content** (5 min)
2. **Test locally** (2 min)
3. **Deploy to Vercel** (3 min)
4. **Share on LinkedIn** (2 min)
5. **Update resume with link** (1 min)

**Total time: 13 minutes**

---

*Built for AI engineers and data scientists who want to stand out.*
