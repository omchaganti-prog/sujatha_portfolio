/* =====================================================
   SENIOR ENGINEER PORTFOLIO - JAVASCRIPT
   Minimal, functional interactions only
   ===================================================== */

// Mark JS as enabled immediately for CSS fallbacks
document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', function() {
    initializeThemeToggle();
    initializeNavigation();
    initializeMobileMenu();
    initializeScrollBehavior();
    initializeSectionDeepdive();
    initializeCaseStudyDrawer();
    initializeEditorialAnimations();
});

/**
 * Mobile Menu Toggle
 */
function initializeMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!menuToggle || !navMenu) return;
    
    // Toggle menu on button click
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a nav link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/**
 * Editorial Animations - Hero entrance & scroll reveals
 * Calm, refined, professional animations
 */
function initializeEditorialAnimations() {
    // Respect reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Make all elements visible immediately
        document.querySelectorAll('.hero-headline, .hero-subheadline, .hero-proof, .hero-ctas, .hero-profile').forEach(el => {
            el.style.opacity = '1';
        });
        document.querySelectorAll('.reveal-on-scroll').forEach(el => {
            el.classList.add('is-visible');
        });
        return;
    }
    
    // Hero entrance animation - trigger after brief delay
    setTimeout(() => {
        const heroElements = [
            '.hero-headline',
            '.hero-subheadline', 
            '.hero-proof',
            '.hero-ctas',
            '.hero-profile'
        ];
        
        heroElements.forEach(selector => {
            const el = document.querySelector(selector);
            if (el) {
                el.classList.add('animate-in');
            }
        });
    }, 50);
    
    // Scroll reveal for section titles and major content blocks
    const revealElements = Array.from(document.querySelectorAll('.reveal-on-scroll'));
    // Add stagger delay for grouped elements
    revealElements.forEach((el, i) => {
        el.dataset.stagger = (i % 5) * 60; // 60ms stagger for groups of 5
    });
    // IntersectionObserver for scroll reveals
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, Number(entry.target.dataset.stagger) || 0);
                revealObserver.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.1
    });
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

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
        themeToggle.setAttribute('aria-checked', 'true');
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        const isDarkMode = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        themeToggle.setAttribute('aria-checked', isDarkMode ? 'true' : 'false');
    });
}

/**
 * Navigation highlighting on scroll
 */
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        let current = '';
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= sectionTop - 120) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.slice(1) === current) {
                link.classList.add('active');
            }
        });
    }
    
    // Initial check
    updateActiveNav();
    
    // Throttled scroll listener
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveNav();
                ticking = false;
            });
            ticking = true;
        }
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

/**
 * Case Study Drawer
 * Opens detailed case study content in a slide-in drawer overlay
 */
function initializeCaseStudyDrawer() {
    const overlay = document.getElementById('caseStudyOverlay');
    const backdrop = overlay?.querySelector('.drawer-backdrop');
    const panel = overlay?.querySelector('.drawer-panel');
    const closeBtn = overlay?.querySelector('.drawer-close');
    const backBtn = overlay?.querySelector('.drawer-back');
    const drawerTitle = document.getElementById('drawerTitle');
    const drawerContent = document.getElementById('drawerContent');
    const ctaButtons = document.querySelectorAll('.case-study-cta[data-case-study]');
    
    if (!overlay || !panel) return;
    
    let lastFocusedElement = null;
    let focusableElements = [];
    
    // Case study title mapping
    const titles = {
        'churn': 'Reducing Customer Churn Through Early Warning Signals',
        'inventory': 'Optimizing Inventory Allocation Across Distribution Centers',
        'compliance': 'Accelerating Document Review for Compliance Teams'
    };
    
    // Open drawer
    function openDrawer(caseStudyId) {
        const template = document.getElementById(`case-study-${caseStudyId}`);
        if (!template) return;
        
        // Store last focused element for restoration
        lastFocusedElement = document.activeElement;
        
        // Populate content
        drawerTitle.textContent = titles[caseStudyId] || 'Case Study';
        drawerContent.innerHTML = template.innerHTML;
        
        // Show overlay
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('drawer-open');
        
        // Set up focus trap
        focusableElements = panel.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        // Focus close button after animation
        setTimeout(() => {
            closeBtn?.focus();
        }, 100);
    }
    
    // Close drawer
    function closeDrawer() {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('drawer-open');
        
        // Restore focus
        setTimeout(() => {
            lastFocusedElement?.focus();
        }, 350);
    }
    
    // Handle focus trap
    function handleTabKey(e) {
        if (!overlay.classList.contains('is-open')) return;
        
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                e.preventDefault();
                lastFocusable?.focus();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                e.preventDefault();
                firstFocusable?.focus();
            }
        }
    }
    
    // Event listeners
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const caseStudyId = btn.dataset.caseStudy;
            openDrawer(caseStudyId);
        });
    });
    
    closeBtn?.addEventListener('click', closeDrawer);
    backBtn?.addEventListener('click', closeDrawer);
    backdrop?.addEventListener('click', closeDrawer);
    
    // Keyboard handling
    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('is-open')) return;
        
        if (e.key === 'Escape') {
            closeDrawer();
        }
        
        if (e.key === 'Tab') {
            handleTabKey(e);
        }
    });
    
    // Prevent scroll on panel from bubbling
    panel?.addEventListener('wheel', (e) => {
        e.stopPropagation();
    });
}
