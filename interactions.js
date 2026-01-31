/**
 * Enhanced Portfolio Interactions
 * Smooth scrolling, card animations, and improved user experience
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scroll behavior for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Add intersection observer for staggered card animations
    const cards = document.querySelectorAll('.capability-card, .project-card, .skill-metric, .about-item, .ps-card');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => cardObserver.observe(card));
    
    // Enhanced button feedback
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add focus styles for accessibility
    buttons.forEach(button => {
        button.addEventListener('focus', function() {
            this.style.outline = 'none';
            this.style.boxShadow = `0 0 0 3px ${getComputedStyle(document.documentElement).getPropertyValue('--color-accent')}33`;
        });
        button.addEventListener('blur', function() {
            this.style.boxShadow = '';
        });
    });
    
    // Smooth page transitions
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        const parallax = document.querySelector('.hero-visual');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
    
    // Theme toggle handler (if theme toggle exists)
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme-preference', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
        });
    }
    
    // Restore theme preference
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode');
    }
    
    // Keyboard navigation improvement
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close any open dropdowns or modals if needed
            document.activeElement.blur();
        }
    });
    
    console.log('Portfolio interactions enhanced ✓');
});

/**
 * Helper function: scroll to section
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Helper function: open LinkedIn (used in HTML)
 */
function openLinkedin() {
    window.open('https://linkedin.com', '_blank');
}
