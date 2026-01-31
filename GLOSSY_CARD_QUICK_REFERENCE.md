# Glossy Card System — Quick Reference Guide

## CSS Variables Added

```css
:root {
    /* Gradient Fills */
    --gradient-warm-soft: linear-gradient(135deg, rgba(30, 28, 35, 0.8) 0%, rgba(21, 26, 36, 0.95) 100%);
    --gradient-glossy: linear-gradient(180deg, rgba(245, 247, 250, 0.05) 0%, transparent 50%);
    
    /* Gloss Highlights */
    --gloss-top-light: inset 0 1px 2px rgba(245, 247, 250, 0.08), inset 0 1px 1px rgba(125, 211, 199, 0.04);
    --gloss-bottom-depth: inset 0 -8px 16px rgba(0, 0, 0, 0.3);
    
    /* Shadows (3-layer system) */
    --shadow-glossy-sm: 0 2px 12px rgba(0, 0, 0, 0.2), inset 0 1px 2px rgba(245, 247, 250, 0.06);
    --shadow-glossy-md: 0 6px 20px rgba(0, 0, 0, 0.25), inset 0 1px 2px rgba(245, 247, 250, 0.06);
    --shadow-glossy-lg: 0 12px 32px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(245, 247, 250, 0.06);
}
```

## Standard Card Implementation Pattern

```css
.card {
    /* Gradient Background (warm, subtle) */
    background: var(--gradient-warm-soft);
    
    /* Subtle Teal Border */
    border: 1px solid rgba(125, 211, 199, 0.15);
    border-radius: var(--radius-lg);
    
    /* 3-Layer Shadow System */
    box-shadow: var(--shadow-glossy-sm),      /* Base outer shadow */
                var(--gloss-top-light),       /* Inner top highlight */
                var(--gloss-bottom-depth);    /* Inner bottom depth */
    
    /* Smooth Transitions */
    transition: all var(--transition-normal);
}

.card:hover {
    /* Accent Border on Interact */
    border-color: var(--color-accent);
    
    /* Enhanced Shadow Depth */
    box-shadow: var(--shadow-glossy-md),      /* Deeper outer shadow */
                var(--gloss-top-light),
                var(--gloss-bottom-depth);
    
    /* Premium Elevation Effect */
    transform: translateY(-4px);
}
```

## Applied Components

### Core Cards
| Component | Selector | Status | Shadow System |
|-----------|----------|--------|---|
| Capability Cards | `.capability-card` | ✓ | glossy-sm → glossy-md |
| Project Cards | `.project-card` | ✓ | glossy-sm → glossy-md |
| Problem-Solving | `.ps-card` | ✓ | glossy-sm → glossy-md |
| Why Work | `.why-work-card` | ✓ | glossy-sm → glossy-md |
| Skill Metrics | `.skill-metric` | ✓ | glossy-sm → glossy-md |
| About Items | `.about-item` | ✓ | glossy-sm → glossy-md |

### Secondary Components
| Component | Selector | Status | Notes |
|-----------|----------|--------|---|
| Project Details | `.project-details` | ✓ | Lighter gradient for hierarchy |
| Dashboard Frame | `.dashboard-frame` | ✓ | Full glossy system |

## Visual Effects Breakdown

### 1. Gradient Fill
```
Direction: 135deg (top-left to bottom-right)
Color 1: rgba(30, 28, 35, 0.8)      — Warm dark
Color 2: rgba(21, 26, 36, 0.95)     — Slightly cooler
Effect: Subtle depth + warm warmth
```

### 2. Top Gloss Highlight
```
Inset 0 1px 2px rgba(245, 247, 250, 0.08)
Effect: Simulates light reflection from polished surface
```

### 3. Cool Accent Micro-Shine
```
Inset 0 1px 1px rgba(125, 211, 199, 0.04)
Effect: Subtle teal accent adds sophistication
```

### 4. Bottom Depth Shadow
```
Inset 0 -8px 16px rgba(0, 0, 0, 0.3)
Effect: Creates ceramic/glass-polished depth impression
```

### 5. Outer Floating Shadow
```
Base: 0 2px 12px rgba(0, 0, 0, 0.2)
Hover: 0 6px 20px rgba(0, 0, 0, 0.25)
Effect: Soft elevation, no hard edges
```

## Hover Behavior

```
All cards on hover:
├─ Border: Transition to --color-accent (magenta)
├─ Shadow: Deepen by 4px (sm → md)
└─ Transform: Upward elevation of 4px
    └─ Timing: 0.3s ease (smooth, not snappy)
```

## Color Palette Used

| Element | Color | Opacity | Purpose |
|---------|-------|---------|---------|
| Gradient Base | #1E1C23 | 80% | Warm dark tone |
| Gradient End | #151A24 | 95% | Cool dark tone |
| Border | #7DD3C7 | 15% | Subtle teal |
| Border Hover | #C86AF2 | 100% | Magenta accent |
| Top Light | #F5F7FA | 8% | Gloss highlight |
| Teal Tint | #7DD3C7 | 4% | Micro accent |
| Bottom Shadow | #000000 | 30% | Depth |

## Browser Compatibility

- ✓ Chrome/Edge 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Notes

- **GPU Accelerated**: `transform: translateY()` uses GPU
- **No Animations**: Static shadows only (no animation loops)
- **Efficient**: Single-property transitions (faster than complex repaints)
- **Memory**: CSS variables reduce file size
- **No Blur**: Avoiding `filter: blur()` for performance

## Customization Guide

### To adjust warmth:
```css
--gradient-warm-soft: linear-gradient(135deg, rgba(30, 28, 35, 0.8) 0%, rgba(21, 26, 36, 0.95) 100%);
/* Adjust first color for warmth, second for coolness */
```

### To adjust shadow depth:
```css
--gloss-bottom-depth: inset 0 -8px 16px rgba(0, 0, 0, 0.3);
/* Increase 0.3 to 0.4 for deeper effect, decrease for subtler */
```

### To adjust hover elevation:
```css
transform: translateY(-4px);  /* Change -4px to desired amount */
```

### To adjust border opacity:
```css
border: 1px solid rgba(125, 211, 199, 0.15);  /* Change 0.15 to adjust visibility */
```

## Testing Recommendations

1. **Visual Inspection**: Hover over each card to see elevation
2. **Accessibility**: Verify text remains readable over gradient
3. **Responsiveness**: Check cards on mobile (touch targets unchanged)
4. **Performance**: Check for jank on mid-range devices (should be smooth)
5. **Cross-browser**: Test on Chrome, Firefox, Safari

## Maintenance Notes

- All glossy effects are CSS-based (no dependencies)
- Gradients defined in `:root` for easy updates
- Shadow system is reusable across components
- No hardcoded values (uses CSS variables throughout)

---

**Last Updated**: January 18, 2026  
**File**: `styles_v2.css` (lines 1–1816)

