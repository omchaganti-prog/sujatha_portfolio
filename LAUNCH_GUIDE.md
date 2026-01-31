# Launch Preparation Guide

## Part 1: Pre-Deployment Checklist

### Critical Setup (MUST DO)
- [ ] **Update all URLs to your domain**
  - [ ] `index.html` - Change `yourdomain.com` to your actual domain
  - [ ] `sitemap.xml` - Update domain URLs
  - [ ] `manifest.json` - Update start_url
  - [ ] Social meta tags - Update og:url, og:image

- [ ] **Update personal information**
  - [ ] LinkedIn URL in `script.min.js`
  - [ ] Email address in footer
  - [ ] GitHub username
  - [ ] Twitter handle (if using Twitter card)

- [ ] **Create favicon files** (3 options - choose 1)
  - Option A: Generate at [favicon.io](https://favicon.io)
  - Option B: Use simple text favicon
  - Option C: Create 192x192px PNG and convert
  - Files needed:
    - `favicon.ico` (main favicon)
    - `apple-touch-icon.png` (180x180px for iOS)

- [ ] **Create social preview image**
  - File: `og-image.jpg`
  - Size: 1200x630px (1.91:1 ratio)
  - Shows when shared on LinkedIn, Twitter, etc.
  - Tools: Canva, Figma, or screenshot + edit

### Content Review
- [ ] All project descriptions are accurate
- [ ] Links to GitHub repos work
- [ ] Live demo links are correct
- [ ] Email contact info is current
- [ ] All social links point to right profiles
- [ ] No placeholder text remains

### Technical Review
- [ ] Test on mobile device
- [ ] Test keyboard navigation (Tab key)
- [ ] Test theme toggle
- [ ] All buttons are clickable
- [ ] No broken images
- [ ] Console has no errors (F12)
- [ ] Page loads fast (<3s)

### SEO Review
- [ ] Page title is compelling
- [ ] Meta description is accurate
- [ ] All major sections have proper headings
- [ ] Images have alt text
- [ ] Links have descriptive text (not "click here")

---

## Part 2: Favicon Implementation

### Simple Option (Text-Based)
1. Go to [favicon.io/favicon-generator](https://favicon.io/favicon-generator)
2. Input: "SE" (your initials)
3. Style: Choose matching design
4. Download
5. Extract to portfolio root folder

### File Structure After Adding Favicon
```
portfolio/
├── favicon.ico                    # Main favicon
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── manifest.json
└── robots.txt
```

### Verify Favicon Works
- Refresh browser (Ctrl+F5)
- Check browser tab for icon
- Check iPhone home screen after "Add to Home"

---

## Part 3: Social Preview Image

### Create OG Image (1200x630px)
**Option A: Using Canva (Easiest)**
1. Go to [canva.com](https://canva.com)
2. Create new design: 1200px × 630px
3. Add:
   - Background color (#0B0F19 - your theme color)
   - Your name (large, bold)
   - Tagline (e.g., "System Design & Architecture")
   - Your website name/logo
4. Export as JPG
5. Upload as `og-image.jpg` to portfolio root

**Option B: Using Screenshot**
1. Take clean screenshot of your portfolio hero
2. Crop to 1200×630px
3. Optimize using TinyPNG
4. Save as `og-image.jpg`

**Option C: Using Figma**
1. Create 1200×630 artboard
2. Design matching your portfolio aesthetic
3. Export as JPG
4. Optimize and upload

### Test OG Image
1. Go to [opengraph.xyz](https://www.opengraphxyz.com/)
2. Enter your portfolio URL
3. Verify image displays correctly
4. Update if needed

---

## Part 4: Google Analytics Setup

### Install Google Analytics 4

**Step 1: Create Google Analytics Account**
1. Go to [analytics.google.com](https://analytics.google.com)
2. Click "Start measuring"
3. Create account with your portfolio name
4. Accept terms

**Step 2: Create Web Property**
1. Property name: "Portfolio"
2. Website URL: Your domain (e.g., yourdomain.com)
3. Industry: Information Technology or Consulting
4. Time zone: Your timezone

**Step 3: Get Tracking Code**
1. Go to Admin → Data Streams
2. Click your web stream
3. Copy the Measurement ID (starts with G-)

**Step 4: Add to index.html**

Find this in your HTML head:
```html
</head>
```

Add before it:
```html
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX'); // Replace G-XXXXXXXXXX with your ID
    </script>
```

**Step 5: Verify Installation**
1. Deploy website (wait 5 min)
2. Go to Analytics dashboard
3. Go to Reports → Realtime
4. Visit your website
5. Should see traffic appear in realtime

### What to Track

By default, GA4 tracks:
- ✅ Page views
- ✅ User sessions
- ✅ Device info
- ✅ Geography

**To track events manually** (optional), add to `script.min.js`:
```javascript
// Track project clicks
document.querySelectorAll('.project-link').forEach(link => {
  link.addEventListener('click', function() {
    gtag('event', 'project_view', {
      'project_name': this.textContent
    });
  });
});

// Track button clicks
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function() {
    gtag('event', 'cta_click', {
      'button_text': this.textContent
    });
  });
});
```

### Read Your Analytics

**Key Metrics:**
- **Users**: Unique visitors (top right)
- **Sessions**: Group of interactions
- **Average Session Duration**: How long visitors stay
- **Bounce Rate**: % who leave without interaction
- **Top Pages**: Most visited pages

**Where to Check:**
- Main dashboard: Overall overview
- Pages & Screens: Which content attracts visitors
- Events: What users click on
- Geography: Where visitors come from
- Device Category: Mobile vs desktop

### Privacy Considerations

**You should add a privacy policy** mentioning:
```
We use Google Analytics to understand how visitors use our site.
Google stores this data anonymously. You can opt-out by 
installing the Google Analytics Opt-out Browser Add-on.
```

**Optional: Add privacy-friendly alternative**
- [Plausible Analytics](https://plausible.io) - €9/month, GDPR compliant
- [Fathom Analytics](https://usefathom.com) - $14/month, privacy-first
- [Simple Analytics](https://www.simpleanalytics.com) - Privacy-first

---

## Part 5: Performance Optimization Checklist

### CSS Optimization ✅ (Already Done)
- Your `styles_v2.css` is clean and minified
- No unused code
- All critical styles inline

### JavaScript Optimization ✅ (Already Done)
- `script.min.js` is consolidated
- No external dependencies
- Efficient event listeners

### Images (If Adding Any)
- [ ] Compress with [TinyPNG](https://tinypng.com)
- [ ] Use WebP format when possible
- [ ] Add `loading="lazy"` attribute
- [ ] Include `alt` text for accessibility
- [ ] Max size: 100KB per image

### Font Loading
- You're using system fonts ✅ (fastest option)
- No custom fonts needed
- Perfect for performance

### Test Performance

**Lighthouse Test:**
1. Open your site in Chrome
2. Press F12 → Lighthouse tab
3. Click "Analyze page load"
4. Check scores:
   - Performance: Target 90+
   - Accessibility: Target 90+
   - Best Practices: Target 90+
   - SEO: Target 90+

**Other Tools:**
- [PageSpeed Insights](https://pagespeed.web.dev)
- [GTmetrix](https://gtmetrix.com)
- [WebPageTest](https://www.webpagetest.org)

**Target Metrics:**
- First Contentful Paint: <1.5s
- Largest Contentful Paint: <2.5s
- Cumulative Layout Shift: <0.1

---

## Part 6: Security Checklist

### HTTPS ✅ (Automatic on GitHub Pages)
- GitHub Pages auto-provides HTTPS
- All traffic encrypted
- Browser shows 🔒 lock

### No Dependencies
- ✅ No external frameworks
- ✅ No CDN dependencies
- ✅ No npm packages to update
- ✅ No security vulnerabilities

### Content Security
- [ ] No hardcoded API keys in client-side code
- [ ] No sensitive data in git history
- [ ] Only public information on site

### Keep Secure
- [ ] Update email addresses
- [ ] Don't commit passwords
- [ ] Don't hardcode API keys
- [ ] Use environment variables if needed

---

## Part 7: Final Deployment Steps

### Before Going Live

1. **Update all domain references**
   ```bash
   # Search all files for "yourdomain.com"
   # Replace with your actual domain
   grep -r "yourdomain.com" .
   ```

2. **Test 404 page**
   - Visit: yoursite.com/nonexistent
   - Should show custom 404 page

3. **Test sitemap**
   - Visit: yoursite.com/sitemap.xml
   - Should show XML structure

4. **Final Lighthouse audit**
   - Run full Lighthouse test
   - Fix any warnings

5. **Cross-browser test**
   - [ ] Chrome
   - [ ] Firefox
   - [ ] Safari
   - [ ] Edge
   - [ ] Mobile Safari (iOS)
   - [ ] Chrome Mobile (Android)

### After Deployment

1. **Submit to Google Search Console**
   - Go to [search.google.com/search-console](https://search.google.com/search-console)
   - Verify domain ownership
   - Submit sitemap
   - Monitor for errors

2. **Submit to Bing Webmaster**
   - Go to [bing.com/webmasters](https://bing.com/webmasters)
   - Add site
   - Submit sitemap

3. **Check DNS propagation**
   - Use [MXToolbox DNS Checker](https://mxtoolbox.com/dnschecker.aspx)
   - Verify domain points correctly

4. **Monitor analytics**
   - Watch for first visitors
   - Check for broken pages
   - Monitor bounce rate

---

## Quick Wins Checklist

- [ ] Favicon works (shows in tab)
- [ ] OG image previews correctly (test on LinkedIn)
- [ ] Analytics dashboard shows traffic
- [ ] Sitemap submittable to Google
- [ ] 404 page is custom and helpful
- [ ] Mobile responsive looks good
- [ ] Theme toggle works smoothly
- [ ] All links are live and correct
- [ ] Page loads in under 2 seconds
- [ ] Lighthouse score is 90+

---

**You're almost there! One more push to launch.** 🚀
