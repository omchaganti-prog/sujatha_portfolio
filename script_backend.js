/* =====================================================
   SENIOR ENGINEER PORTFOLIO - JAVASCRIPT
   Minimal, functional interactions only
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    initializeThemeToggle();
    initializeNavigation();
    initializeScrollBehavior();
    initializeSectionDeepdive();
});

/**
 * Section-level detailed views (expand directly below each section)
 */
function initializeSectionDeepdive() {
    const sectionTriggers = document.querySelectorAll('.section-detail-trigger');
    const backButtons = document.querySelectorAll('.detailed-back');
    
    // Handle "View detailed version" button clicks
    sectionTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionKey = trigger.dataset.section;
            const detailedSection = document.getElementById(`${sectionKey}-detailed`);
            const backButton = document.querySelector(`.detailed-back[data-section="${sectionKey}"]`);
            
            if (detailedSection) {
                // Show the detailed version and back button
                detailedSection.hidden = false;
                if (backButton) backButton.style.display = 'inline-flex';
                
                // Hide the trigger button
                trigger.style.display = 'none';
                
                // Smooth scroll to detailed section
                setTimeout(() => {
                    detailedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        });
    });
    
    // Handle "Back to summary" button clicks
    backButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sectionKey = button.dataset.section;
            const detailedSection = document.getElementById(`${sectionKey}-detailed`);
            const mainSection = document.getElementById(sectionKey);
            const trigger = document.querySelector(`.section-detail-trigger[data-section="${sectionKey}"]`);
            
            if (detailedSection) {
                // Hide the detailed version and back button
                detailedSection.hidden = true;
                button.style.display = 'none';
                
                // Show the trigger button
                if (trigger) trigger.style.display = 'inline-flex';
                
                // Scroll back to the main section
                if (mainSection) {
                    setTimeout(() => {
                        mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                }
            }
        });
    });
    
    // Close detailed view on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const visibleDetailed = document.querySelector('.section-detailed:not([hidden])');
            if (visibleDetailed) {
                const sectionKey = visibleDetailed.id.replace('-detailed', '');
                const mainSection = document.getElementById(sectionKey);
                const backButton = document.querySelector(`.detailed-back[data-section="${sectionKey}"]`);
                const trigger = document.querySelector(`.section-detail-trigger[data-section="${sectionKey}"]`);
                
                visibleDetailed.hidden = true;
                if (backButton) backButton.style.display = 'none';
                if (trigger) trigger.style.display = 'inline-flex';
                
                if (mainSection) {
                    setTimeout(() => {
                        mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 100);
                }
            }
        }
    });
}

/**
 * Theme toggle (light/dark mode)
 */
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Load saved theme preference (default is light mode)
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon(true);
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        const isDarkMode = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        updateThemeIcon(isDarkMode);
    });
}

/**
 * Update theme toggle label
 */
function updateThemeIcon(isDarkMode) {
    const themeLabel = document.querySelector('.theme-label');
    if (themeLabel) {
        themeLabel.textContent = isDarkMode ? 'Dark' : 'Light';
    }
}

/**
 * Navigation highlighting on scroll
 */
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href').slice(1) === current) {
                link.style.color = 'var(--color-accent)';
            }
        });
    });
}

/**
 * Smooth scroll for navigation links
 */
function initializeScrollBehavior() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Analytics tracking (optional)
 * Uncomment if you use Google Analytics or similar
 */
/*
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}
*/
