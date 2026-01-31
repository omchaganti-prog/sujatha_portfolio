# 🌓 Dark/Light Mode Toggle - Implementation Guide

## Overview

Your portfolio now supports **both light and dark modes** with a seamless toggle button in the navigation bar. The default mode is **light mode**, and user preference is automatically saved to local storage.

---

## How It Works

### Toggle Button
- Located in the **top-right of the navbar**
- Shows **🌙 (moon icon)** in light mode → Click to switch to dark mode
- Shows **☀️ (sun icon)** in dark mode → Click to switch to light mode
- Smooth transition between modes

### Automatic Persistence
- User's theme preference is **saved to browser local storage**
- When returning to the site, the **previously selected theme is automatically applied**
- Each user can have their own preferred theme

### Default Behavior
- **Light mode** is the default when first visiting
- Clean, professional, warm aesthetic (original design)
- Easy on the eyes in bright environments

---

## Color Schemes

### 🌞 Light Mode (Default)

**Backgrounds:**
- Primary: `#FFFFFF` (white)
- Secondary: `#F9FAFB` (off-white)
- Elevated: `#F3F4F6` (light gray)

**Text:**
- Primary: `#0F172A` (dark navy)
- Secondary: `#475569` (medium gray)
- Muted: `#78716C` (light gray)

**Accents:**
- Primary (Actions): `#EC4899` (warm pink)
- Support (Data/Systems): `#6366F1` (indigo)

**Borders:**
- Subtle: `#E5E7EB` (light gray)

**Visual Style:**
- Warm, approachable, creative
- Professional yet personable
- Good for general viewing

---

### 🌙 Dark Mode

**Backgrounds:**
- Primary: `#0E1117` (very dark blue-gray)
- Secondary: `#151A24` (dark blue-gray)
- Elevated: `#1B2232` (darker blue-gray)

**Text:**
- Primary: `#F5F7FA` (off-white)
- Secondary: `#A1A8B3` (light gray)
- Muted: `#7C8596` (muted gray)

**Accents:**
- Primary (Actions): `#C86AF2` (muted magenta)
- Support (Data/Systems): `#7DD3C7` (soft teal)

**Borders:**
- Subtle: `#252C3F` (subtle blue-gray)

**Visual Style:**
- Enterprise SaaS aesthetic
- Trustworthy, data-driven
- Better for extended viewing (less eye strain)
- Premium feel

---

## Technical Implementation

### HTML Changes
```html
<!-- Toggle button added to navbar -->
<button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
    <span class="theme-icon">🌙</span>
</button>
```

### CSS Changes

**Color Variables in `:root`** (Light Mode - Default)
```css
:root {
    --bg-primary: #FFFFFF;
    --text-primary: #0F172A;
    --accent-primary: #EC4899;
    --accent-support: #6366F1;
    /* ... more variables ... */
}
```

**Color Variable Overrides** (Dark Mode)
```css
body.dark-mode {
    --bg-primary: #0E1117;
    --text-primary: #F5F7FA;
    --accent-primary: #C86AF2;
    --accent-support: #7DD3C7;
    /* ... more variables ... */
}
```

All CSS uses these variables, so **entire page theme changes** when the `dark-mode` class is added/removed from the body.

### JavaScript Functionality

**Theme Toggle Function:**
```javascript
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon(true);
    }
    
    // Toggle on click
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        const isDarkMode = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        updateThemeIcon(isDarkMode);
    });
}
```

**Icon Update:**
```javascript
function updateThemeIcon(isDarkMode) {
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
}
```

---

## Feature Details

### Smooth Transitions
All color changes use CSS transitions for a smooth visual shift between modes.

### Local Storage Persistence
- Key: `theme`
- Values: `'light'` or `'dark'`
- Saved automatically on toggle
- Loaded automatically on page load

### Accessibility
- Toggle button has `aria-label` for screen readers
- Both light and dark modes maintain proper contrast ratios
- Icon emoji provides visual feedback

### Responsive
- Toggle button is visible on all screen sizes
- Works on mobile, tablet, and desktop
- No layout shift when toggling

---

## User Experience

### First Visit
1. Portfolio loads in **light mode** by default
2. User sees the **🌙 moon icon** in navbar
3. Option to switch to dark mode at any time

### Switching to Dark Mode
1. Click the **🌙 icon** in the navbar
2. Entire page smoothly transitions to dark theme
3. Icon changes to **☀️** (sun)
4. Preference is automatically saved

### Returning Visit
1. Page loads with **previously selected theme**
2. If user chose dark mode before, it loads in dark mode
3. If user never changed it, loads in light mode

---

## Color Semantics

Both themes maintain the same **semantic color meanings**:

**Pink/Magenta:** Actions, CTAs, primary emphasis
- Light mode: `#EC4899` (warm pink)
- Dark mode: `#C86AF2` (muted magenta)

**Indigo/Teal:** Data, systems, informational content
- Light mode: `#6366F1` (indigo)
- Dark mode: `#7DD3C7` (soft teal)

The semantic meanings stay consistent regardless of theme.

---

## Browser Compatibility

The theme toggle works in all modern browsers that support:
- CSS custom properties (variables)
- `localStorage` API
- Modern CSS selectors

**Tested in:**
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

---

## Customization

### Changing Default Theme
If you want dark mode to be the default instead of light:

In `script_senior.js`, change line:
```javascript
const savedTheme = localStorage.getItem('theme') || 'light';
```

To:
```javascript
const savedTheme = localStorage.getItem('theme') || 'dark';
```

### Modifying Colors
All colors are defined in CSS variables in `styles_senior.css`:

```css
:root {
    --accent-primary: #EC4899;      /* Change this for light mode */
}

body.dark-mode {
    --accent-primary: #C86AF2;      /* Change this for dark mode */
}
```

### Changing Toggle Icon
The moon/sun emojis are set in `script_senior.js`:

```javascript
themeIcon.textContent = isDarkMode ? '☀️' : '🌙';  /* Change emoji here */
```

Or modify the initial icon in `index_new.html`:
```html
<span class="theme-icon">🌙</span>  <!-- Change initial emoji here -->
```

---

## Files Modified

1. **index_new.html**
   - Added toggle button to navbar

2. **styles_senior.css**
   - Added light mode color variables (new `:root`)
   - Added dark mode color variables (`body.dark-mode`)
   - Added `.theme-toggle` button styles
   - Updated navbar backdrop to use variables

3. **script_senior.js**
   - Added `initializeThemeToggle()` function
   - Added `updateThemeIcon()` function
   - Integrated theme toggle into `DOMContentLoaded`

---

## Benefits

✅ **User Choice:** Respect user preference for light or dark mode
✅ **Accessibility:** Both themes have proper contrast ratios
✅ **Eye Comfort:** Dark mode reduces strain for extended viewing
✅ **Modern:** Expected feature in contemporary web design
✅ **Performance:** Uses CSS variables (no JavaScript color manipulation)
✅ **Persistence:** Remembers user choice across sessions
✅ **Seamless:** Smooth transitions, no page reload needed

---

## Testing

To verify the feature works:

1. ✅ Click the toggle button → Page switches to dark mode
2. ✅ Moon icon changes to sun icon
3. ✅ Click again → Returns to light mode
4. ✅ Refresh page → Stays in selected theme
5. ✅ Open in new tab → Uses saved preference
6. ✅ Clear localStorage → Resets to light mode default

---

## Summary

Your portfolio now offers visitors a **choice between light and dark modes**, with automatic persistence and smooth transitions. The feature is lightweight, accessible, and enhances user experience by respecting individual preferences.

**Default:** Light mode (warm, approachable)
**Alternative:** Dark mode (enterprise, focused)
**Stored:** Browser local storage (per device/browser)
**Button:** Top-right navbar (easily discoverable)

