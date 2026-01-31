# Transform portfolio from glassmorphism to enterprise design
$css = Get-Content "styles_senior.css" -Raw

# Update root variables
$css = $css -replace '--bg-primary: #FAFBFC;', '--bg-primary: #FFFFFF;'
$css = $css -replace '--bg-secondary: #F3F4F7;', '--bg-secondary: #F8FAFC;'
$css = $css -replace '--text-primary: #0B1419;', '--text-primary: #0F172A;'
$css = $css -replace '--text-secondary: #52636E;', '--text-secondary: #475569;'
$css = $css -replace '--text-muted: #8B95A5;', '--text-muted: #94A3B8;'
$css = $css -replace '--accent-primary: #D946EF;', '--accent-primary: #3B82F6;'
$css = $css -replace '--accent-support: #7C3AED;', '--accent-support: #60A5FA;'
$css = $css -replace '--border-subtle: #DDE3EC;', '--border-subtle: #E2E8F0;'

# Remove glassmorphism
$css = $css -replace 'backdrop-filter:[^;]+;', ''
$css = $css -replace '-webkit-backdrop-filter:[^;]+;', ''
$css = $css -replace 'background:\s*var\(--glass-bg\);', 'background: var(--bg-elevated);'
$css = $css -replace 'border:\s*var\(--glass-border\);', 'border: 1px solid var(--border-subtle);'
$css = $css -replace 'box-shadow:\s*var\(--glass-shadow-[^)]+\)[^;]*;', 'box-shadow: var(--shadow-sm);'

# Remove transform distances (6px to 2px)
$css = $css -replace 'translateY\(-6px\)', 'translateY(-2px)'
$css = $css -replace 'translateY\(-3px\)', 'translateY(-2px)'

# Save
Set-Content "styles.css" -Value $css -NoNewline

Write-Host "Enterprise transformation complete! Refresh your browser."
