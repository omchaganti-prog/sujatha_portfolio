# GitHub Pages Deployment Guide

## Complete Setup Instructions

### Prerequisites
- GitHub account (free)
- Git installed locally
- Your portfolio files ready

---

## Option A: GitHub Pages (username.github.io)

### Fastest Setup (5 minutes)

**Step 1: Create Repository on GitHub**

1. Go to [github.com](https://github.com)
2. Click "+" → "New repository"
3. **Repository name:** `username.github.io`
   - Replace "username" with your GitHub username
   - Example: `sarah-chen.github.io`
4. Make sure it's **PUBLIC**
5. DO NOT add .gitignore or README yet
6. Click "Create repository"

**Step 2: Copy Repository URL**

You'll see a page with:
```
https://github.com/your-username/your-username.github.io.git
```

Copy this URL.

**Step 3: Set Up Git Locally**

Open terminal/command prompt and navigate to your portfolio folder:

```bash
cd ~/Desktop/sijatha_portfolio
```

Initialize git:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/your-username/your-username.github.io.git
git push -u origin main
```

**Step 4: Wait & Test**

- Wait 2-3 minutes
- Visit `https://your-username.github.io`
- Your site is LIVE! 🎉

**Step 5: Enable GitHub Pages Settings** (usually automatic)

If not live, manually enable:

1. Go to your repo on GitHub
2. Settings → Pages
3. Source: Deploy from branch
4. Branch: main
5. Folder: / (root)
6. Click Save

---

## Option B: Custom Domain Setup

### Prerequisites
- Domain name ($12-15/year from Namecheap, GoDaddy, etc.)
- Your GitHub Pages repo already set up

### Connect Custom Domain to GitHub Pages

**Step 1: Add Domain to GitHub**

1. Go to your GitHub repo
2. Settings → Pages
3. Custom domain: `yourdomain.com`
4. Click Save
5. GitHub creates `CNAME` file automatically

**Step 2: Update DNS at Domain Registrar**

Go to your domain registrar (Namecheap, GoDaddy, etc.):

1. Find DNS settings
2. Look for "A Records" or "DNS Records"
3. Delete any existing records
4. Add these 4 A records:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

5. Add CNAME record:
   - Type: CNAME
   - Name: www
   - Value: `your-username.github.io`

**Step 3: Verify DNS**

Use [MXToolbox DNS Checker](https://mxtoolbox.com/dnschecker.aspx):

1. Enter your domain
2. Check A records resolve to GitHub IPs
3. Check CNAME for www points to GitHub

**Step 4: Wait for DNS Propagation**

DNS changes take 24-48 hours. Check status:

```bash
# On Mac/Linux
nslookup yourdomain.com
# Should return one of the GitHub IPs

# On Windows
nslookup yourdomain.com
```

**Step 5: Enable HTTPS (Automatic)**

1. Return to GitHub Settings → Pages
2. Wait for DNS check to complete
3. Check "Enforce HTTPS"
4. Your site is now HTTPS secured! 🔒

---

## Option C: Subdomain Setup (project.domain.com)

If you want to use a subdomain of an existing domain:

### DNS Configuration

In your domain registrar, add:

```
CNAME record
Name: project (or whatever subdomain)
Value: your-username.github.io
```

### GitHub Configuration

1. Go to repo Settings → Pages
2. Custom domain: `project.yourdomain.com`
3. Click Save
4. Wait 5 minutes
5. Enable HTTPS when available

---

## Updating Your Site

### Make Changes Locally

1. Edit files (`index.html`, `styles_v2.css`, etc.)
2. Test in browser

### Push Changes to GitHub

```bash
# From your portfolio folder
git add .
git commit -m "Describe what you changed"
git push origin main
```

Changes appear live in 1-2 minutes.

### Update Multiple Files

```bash
# Stage all changes
git add .

# Commit with message
git commit -m "Update projects and skills"

# Push to GitHub
git push origin main
```

---

## Troubleshooting

### Site Shows Blank Page

**Check 1:** Is GitHub Pages enabled?
- Go to Settings → Pages
- Verify "Deploy from branch" is selected
- Verify branch is "main"

**Check 2:** Are file paths correct?
- Check browser console (F12 → Console)
- Look for 404 errors
- Verify CSS file path: `styles_v2.css` (exact spelling)
- Verify JS file path: `script.min.js`

**Check 3:** Clear cache
- Hard refresh: Ctrl+Shift+Delete, then Ctrl+F5
- Or open in incognito window

### Custom Domain Not Working

**Check 1:** DNS propagation
- Use [MXToolbox DNS Checker](https://mxtoolbox.com/)
- Verify A records point to GitHub
- Verify CNAME for www points to your-username.github.io

**Check 2:** GitHub Settings
- Verify custom domain is set in Settings → Pages
- Verify CNAME file exists in repo
- Check "Enforce HTTPS" is enabled

**Check 3:** Wait for propagation
- DNS can take 24-48 hours
- Email your registrar if still broken after 48 hours

### SSL/HTTPS Not Available

**Cause:** DNS not fully propagated
**Solution:** Wait 24-48 hours and try again

Once DNS is correct:
1. Go to Settings → Pages
2. "Enforce HTTPS" button appears
3. Click it

### Files Not Updating

**Check:** Did you push changes?
```bash
git push origin main
```

**Verify:**
```bash
git status
# Should say "nothing to commit, working tree clean"
```

**Force refresh:**
- Ctrl+Shift+Delete (clear cache)
- Ctrl+F5 (hard refresh)

---

## Git Commands Reference

### First Time Setup
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin [URL]
git push -u origin main
```

### Regular Updates
```bash
git add .
git commit -m "Your message"
git push origin main
```

### Check Status
```bash
git status
```

### View Commit History
```bash
git log --oneline
```

### Undo Last Commit
```bash
git reset --soft HEAD~1
```

---

## GitHub Pages Features

### What's Included
- ✅ Free hosting
- ✅ HTTPS certificate (free)
- ✅ Custom domain support
- ✅ No build process needed
- ✅ Automatic deployment
- ✅ GitHub version control

### Limitations
- Static sites only (no backend)
- Bandwidth limit: 100 GB/month (plenty for portfolio)
- Build time limit: 10 min per push
- Max repo size: 100 MB (fine for portfolio)

### Best Practices

1. **Use meaningful commit messages**
   ```bash
   git commit -m "Add new project and update skills"
   ```

2. **Push regularly**
   - Backup your work on GitHub
   - Easy rollback if needed

3. **Keep repo clean**
   - Don't commit build files
   - Don't commit node_modules
   - Use .gitignore if needed

4. **Monitor deployment**
   - Go to Actions tab to see build status
   - Check for errors

---

## Alternative: GitHub Desktop (No Command Line)

If you prefer GUI instead of terminal:

1. Download [GitHub Desktop](https://desktop.github.com)
2. Clone repository
3. Make changes in your editor
4. GitHub Desktop shows changes
5. Click "Commit to main"
6. Click "Push origin"
7. Changes deploy automatically

---

## Final Verification

After deploying, check:

- [ ] Site accessible at yourdomain.com
- [ ] HTTPS lock shows in URL bar 🔒
- [ ] Mobile responsive
- [ ] All images load
- [ ] Links work
- [ ] Favicon displays
- [ ] No console errors (F12)

---

## Next Steps

1. **Set up Analytics** (see LAUNCH_GUIDE.md)
2. **Submit to Google Search Console**
3. **Share on LinkedIn** 
4. **Send to recruiters**
5. **Update regularly** with new projects

---

**Your portfolio is live!** 🚀 Share it and watch the opportunities come in.
