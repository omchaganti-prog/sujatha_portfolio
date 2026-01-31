# Glossy Card System — Quick Reference Guide

## What Was Changed?

All card and box components across the portfolio now feature a **subtle, premium glossy aesthetic** with:
- Warm ivory-to-cool-blue gradients
- Inner light reflections (glass polish effect)
- Layered shadows for depth
- Smooth 2–4px hover elevation

---

## CSS Variables (All Stylesheets)

### Light Mode (Default)
```css
--card-gradient          /* Warm ivory → Blush → Soft blue gradient */
--glossy-highlight       /* Top inner light reflection */
--glossy-depth           /* Bottom inner shadow (2 layers) */
--glossy-shadow          /* Default outer shadow */
--glossy-shadow-hover    /* Enhanced outer shadow on hover */
--glossy-border          /* Subtle warm-tinted border */
```

### Dark Mode
Same variables apply, but with adapted values:
- Darker gradient (cool blues)
- Teal-tinted highlights
- Stronger shadow depth
- Adjusted outer shadow values

---

## Updated Components (by file)

### styles_senior.css
✅ `.capability-card`  
✅ `.principle`  
✅ `.reliability-card`  
✅ `.project-card`  
✅ `.architecture-content`  
✅ `.architecture-explanation`  
✅ `.expertise-item`  
✅ All section containers (`.capabilities`, `.approach`, `.reliability`, `.projects`, `.architecture`, `.experience`, `.about`)  

### styles_enterprise.css
✅ `.metric-card`  
✅ `.expertise-card`  

### styles_v2.css
✅ Already glossy-optimized (no changes needed)

### styles.css
✅ `.card`  
✅ `.project-card`  

---

## How It Works

### Three-Layer Shadow System

1. **Inner Top (Highlight)**
   ```css
   inset 0 1px 2px rgba(255, 255, 255, 0.8)
   ```
   Creates light reflection from top-left edge → ceramic polish effect

2. **Inner Bottom (Depth)**
   ```css
   inset 0 -2px 6px rgba(0, 0, 0, 0.03) +
   inset 0 -1px 2px rgba(0, 0, 0, 0.02)
   ```
   Adds subtle "bowl" effect, pushes content forward

3. **Outer (Elevation)**
   ```css
   0 4px 20px rgba(0, 0, 0, 0.08)         /* Default */
   0 8px 32px rgba(0, 0, 0, 0.12)         /* Hover */
   ```
   Soft floating shadow, enhances depth perception

---

## Typical Card Implementation

```css
.your-card-class {
    /* 1. Apply gradient background */
    background: var(--card-gradient);
    
    /* 2. Use glossy border */
    border: var(--glossy-border);
    border-radius: 8px;
    
    /* 3. Layer shadows (highlight + depth + elevation) */
    box-shadow: var(--glossy-highlight), 
                var(--glossy-depth), 
                var(--glossy-shadow);
    
    /* 4. Enable smooth transitions */
    transition: all 200ms ease-in-out;
    padding: var(--spacing-xl);
}

.your-card-class:hover {
    /* Slight elevation */
    transform: translateY(-2px);  /* to -4px for larger cards */
    
    /* Enhanced shadow on hover */
    box-shadow: var(--glossy-highlight), 
                var(--glossy-depth), 
                var(--glossy-shadow-hover);
}
```

---

## Customizing the Gloss Effect

### Make Gloss More Visible
Increase opacity of `--glossy-highlight`:
```css
--glossy-highlight: inset 0 1px 2px rgba(255, 255, 255, 1.0);
                                          /* ↑ was 0.8 */
```

### Increase Depth Perception
Strengthen `--glossy-depth`:
```css
--glossy-depth: inset 0 -3px 8px rgba(0, 0, 0, 0.05),
                inset 0 -1px 3px rgba(0, 0, 0, 0.03);
                /* ↑ increased blur and opacity */
```

### Enhance Hover Elevation
Boost `--glossy-shadow-hover`:
```css
--glossy-shadow-hover: 0 12px 48px rgba(0, 0, 0, 0.15);
                       /* ↑ larger blur, higher opacity */
```

### Change Gradient Warmth
Adjust `--card-gradient` colors:
```css
--card-gradient: linear-gradient(135deg, 
    rgba(255, 240, 245, 0.9) 0%,    /* More pink/blush */
    rgba(240, 250, 255, 0.8) 100%   /* More blue */
);
```

---

## Browser Compatibility

✅ Chrome/Chromium  
✅ Firefox  
✅ Safari  
✅ Edge  
✅ All modern browsers (2020+)  

Graceful degradation: Older browsers show flat gradient + border (gloss effect not visible, but layout intact)

---

## Performance Notes

- **No JavaScript:** Pure CSS solution
- **Hardware Accelerated:** Transitions use GPU
- **Zero Layout Impact:** All effects use box-shadow (no reflow)
- **Dark Mode Efficient:** CSS variables adapt, no duplicate rules

---

## Testing Checklist

When modifying the glossy system:

- [ ] Test in light mode (white background)
- [ ] Test in dark mode (verify teal highlights)
- [ ] Verify hover elevation feels subtle (2–4px)
- [ ] Check text contrast remains excellent (WCAG AAA)
- [ ] Test on mobile/tablet/desktop
- [ ] Verify on target browsers (Chrome, Safari, Firefox)

---

## Common Issues & Solutions

### Gloss Effect Too Subtle
- ✅ Increase opacity of `--glossy-highlight`
- ✅ Increase blur on `--glossy-depth`

### Cards Look Too Flat
- ✅ Increase `--glossy-shadow` blur amount
- ✅ Strengthen `--glossy-depth` inset shadows

### Text Not Readable Over Gradient
- ✅ Reduce gradient opacity (change 0.8/0.7 to 0.6/0.5)
- ✅ Ensure text color contrasts enough
- ✅ Use darker text on light mode, lighter on dark mode

### Hover Too Aggressive
- ✅ Reduce `translateY()` value (use -2px instead of -4px)
- ✅ Reduce `--glossy-shadow-hover` blur/opacity
- ✅ Increase transition duration (300ms instead of 200ms)

---

## Migration Notes

If you're adding new card components:

1. **Copy the implementation pattern** (see "Typical Card Implementation" above)
2. **Use CSS variables** (don't hardcode shadow values)
3. **Add hover state** with elevation + shadow enhancement
4. **Test contrast** to ensure text readability
5. **Verify on dark mode** variant

---

## Files to Reference

- [GLOSSY_CARD_REFINEMENT_COMPLETE.md](GLOSSY_CARD_REFINEMENT_COMPLETE.md) — Detailed implementation report
- [styles_senior.css](styles_senior.css) — Primary glossy implementation
- [styles.css](styles.css) — Main stylesheet variant
- [styles_enterprise.css](styles_enterprise.css) — Enterprise version
- [styles_v2.css](styles_v2.css) — V2 variant (pre-glossy)

---

**Last Updated:** January 2026  
**Status:** Production Ready ✅
