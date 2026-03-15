/* ============================================
   Navigation System - Цифровая Вселенная
   ============================================ */

class Navigation {
    constructor() {
        this.navigation = document.querySelector('[data-navigation]');
        this.logo = document.querySelector('[data-logo]');
        this.navLinks = document.querySelectorAll('[data-nav-link]');
        this.burgerMenu = document.querySelector('[data-burger-menu]');
        this.mobileMenu = document.querySelector('[data-mobile-menu]');
        this.mobileOverlay = document.querySelector('[data-mobile-overlay]');
        this.mobileLinks = document.querySelectorAll('[data-mobile-link]');
        
        this.sections = document.querySelectorAll('[data-section]');
        this.isScrolling = false;
        this.isMobileMenuOpen = false;
        this.lastScrollY = window.scrollY;
        this.scrollThreshold = 100;
        
        this.init();
    }
    
    init() {
        this.setupScrollEffects();
        this.setupSmoothScroll();
        this.setupMobileMenu();
        this.setupLogoAnimation();
        this.setupActiveSection();
        this.updateNavigationState();
    }
    
    /* ============================================
       Scroll Effects
       ============================================ */
    
    setupScrollEffects() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Initial state
        this.handleScroll();
    }
    
    handleScroll() {
        const scrollY = window.scrollY;
        
        // Add/remove scrolled class
        if (scrollY > this.scrollThreshold) {
            this.navigation.classList.add('scrolled');
        } else {
            this.navigation.classList.remove('scrolled');
        }
        
        // Update active section
        this.updateActiveSection();
        
        // Hide scroll indicator on hero section
        const scrollIndicator = document.querySelector('[data-scroll-indicator]');
        if (scrollIndicator) {
            if (scrollY > 100) {
                scrollIndicator.style.opacity = '0';
                scrollIndicator.style.pointerEvents = 'none';
            } else {
                scrollIndicator.style.opacity = '1';
                scrollIndicator.style.pointerEvents = 'auto';
            }
        }
        
        this.lastScrollY = scrollY;
    }
    
    /* ============================================
       Active Section Detection
       ============================================ */
    
    setupActiveSection() {
        // Intersection Observer for sections
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.getAttribute('data-section');
                    this.setActiveLink(sectionId);
                }
            });
        }, observerOptions);
        
        this.sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    updateActiveSection() {
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        let currentSection = 'hero';
        
        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = section.getAttribute('data-section');
            }
        });
        
        this.setActiveLink(currentSection);
    }
    
    setActiveLink(sectionId) {
        // Update desktop nav links
        this.navLinks.forEach(link => {
            const linkSection = link.getAttribute('data-nav-link');
            if (linkSection === sectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // Update mobile nav links
        this.mobileLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    /* ============================================
       Smooth Scroll
       ============================================ */
    
    setupSmoothScroll() {
        // Desktop navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute('data-nav-link');
                this.scrollToSection(sectionId);
            });
        });
        
        // Mobile navigation links
        this.mobileLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                const sectionId = href.replace('#', '');
                this.scrollToSection(sectionId);
                this.closeMobileMenu();
            });
        });
        
        // Hero CTA button
        const heroCta = document.querySelector('[data-hero-cta]');
        if (heroCta) {
            heroCta.addEventListener('click', () => {
                this.scrollToSection('capabilities');
            });
        }
        
        // Scroll indicator
        const scrollIndicator = document.querySelector('[data-scroll-indicator]');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                this.scrollToSection('capabilities');
            });
        }
    }
    
    scrollToSection(sectionId) {
        const section = document.querySelector(`[data-section="${sectionId}"]`);
        if (!section) return;
        
        const navigationHeight = this.navigation.offsetHeight;
        const sectionTop = section.offsetTop - navigationHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
        
        // Update active link immediately
        this.setActiveLink(sectionId);
    }
    
    /* ============================================
       Mobile Menu
       ============================================ */
    
    setupMobileMenu() {
        // Burger menu toggle
        this.burgerMenu.addEventListener('click', () => {
            this.toggleMobileMenu();
        });
        
        // Overlay click to close
        this.mobileOverlay.addEventListener('click', () => {
            this.closeMobileMenu();
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        });
        
        // Close on window resize to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        });
    }
    
    toggleMobileMenu() {
        if (this.isMobileMenuOpen) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }
    
    openMobileMenu() {
        this.isMobileMenuOpen = true;
        this.burgerMenu.classList.add('active');
        this.mobileMenu.classList.add('active');
        this.mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate menu items
        this.animateMobileMenuItems();
    }
    
    closeMobileMenu() {
        this.isMobileMenuOpen = false;
        this.burgerMenu.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        this.mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset menu items animation
        this.mobileLinks.forEach(link => {
            link.style.animation = '';
        });
    }
    
    animateMobileMenuItems() {
        this.mobileLinks.forEach((link, index) => {
            link.style.animation = 'none';
            setTimeout(() => {
                link.style.animation = `mobileMenuItemSlide 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.1}s forwards`;
            }, 10);
        });
    }
    
    /* ============================================
       Logo Animation
       ============================================ */
    
    setupLogoAnimation() {
        const logoLetters = this.logo.querySelectorAll('span');
        
        // Wave animation on hover
        this.logo.addEventListener('mouseenter', () => {
            logoLetters.forEach((letter, index) => {
                letter.style.animation = `logoLetterBounce 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${index * 0.05}s`;
            });
        });
        
        // Reset animation
        this.logo.addEventListener('animationend', () => {
            logoLetters.forEach(letter => {
                letter.style.animation = '';
            });
        });
        
        // Click to scroll to top
        this.logo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    /* ============================================
       Navigation State Management
       ============================================ */
    
    updateNavigationState() {
        // Check if on hero section
        const heroSection = document.querySelector('[data-section="hero"]');
        if (!heroSection) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.navigation.classList.add('on-hero');
                } else {
                    this.navigation.classList.remove('on-hero');
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(heroSection);
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    scrollTo(sectionId) {
        this.scrollToSection(sectionId);
    }
    
    setActive(sectionId) {
        this.setActiveLink(sectionId);
    }
    
    closeMenu() {
        if (this.isMobileMenuOpen) {
            this.closeMobileMenu();
        }
    }
}

/* ============================================
   Initialize Navigation
   ============================================ */

let navigationInstance = null;

function initNavigation() {
    if (navigationInstance) return navigationInstance;
    navigationInstance = new Navigation();
    return navigationInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
} else {
    initNavigation();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!navigationInstance) {
        initNavigation();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Navigation;
}

// Export instance getter
window.getNavigation = () => navigationInstance;