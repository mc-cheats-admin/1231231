/* ============================================
   Main Entry Point - Цифровая Вселенная
   ============================================ */

/**
 * Main application controller
 * Initializes and coordinates all modules
 */
class DigitalUniverse {
    constructor() {
        this.modules = {
            preloader: null,
            particles: null,
            navigation: null,
            hero: null,
            capabilities: null,
            technologies: null,
            gallery: null,
            statistics: null,
            timeline: null,
            testimonials: null,
            cube: null,
            contact: null,
            cursor: null,
            theme: null,
            easterEggs: null,
            animations: null
        };
        
        this.isInitialized = false;
        this.isPreloaderComplete = false;
        
        this.init();
    }
    
    /* ============================================
       Initialization
       ============================================ */
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.onDOMReady();
            });
        } else {
            this.onDOMReady();
        }
    }
    
    onDOMReady() {
        console.log('🌌 Digital Universe - Initializing...');
        
        // Initialize critical modules first
        this.initializeCriticalModules();
        
        // Wait for preloader to complete
        window.addEventListener('preloaderComplete', () => {
            this.onPreloaderComplete();
        });
        
        // Setup global error handling
        this.setupErrorHandling();
        
        // Setup performance monitoring
        this.setupPerformanceMonitoring();
    }
    
    /* ============================================
       Critical Modules (Load First)
       ============================================ */
    
    initializeCriticalModules() {
        try {
            // Theme must be initialized first (affects all visual elements)
            if (typeof ThemeSwitcher !== 'undefined') {
                this.modules.theme = new ThemeSwitcher();
                console.log('✓ Theme system initialized');
            }
            
            // Preloader (already auto-initialized, just reference it)
            console.log('✓ Preloader active');
            
            // Particles system (background for entire site)
            if (typeof ParticlesSystem !== 'undefined') {
                this.modules.particles = new ParticlesSystem();
                console.log('✓ Particles system initialized');
            }
            
            // Navigation (needed immediately)
            if (typeof Navigation !== 'undefined') {
                this.modules.navigation = new Navigation();
                console.log('✓ Navigation initialized');
            }
            
            // Custom cursor (desktop only)
            if (typeof CustomCursor !== 'undefined' && !this.isMobileDevice()) {
                this.modules.cursor = new CustomCursor();
                console.log('✓ Custom cursor initialized');
            }
            
        } catch (error) {
            console.error('Error initializing critical modules:', error);
        }
    }
    
    /* ============================================
       Post-Preloader Initialization
       ============================================ */
    
    onPreloaderComplete() {
        this.isPreloaderComplete = true;
        console.log('🚀 Preloader complete - Loading main modules...');
        
        // Small delay to ensure smooth transition
        setTimeout(() => {
            this.initializeMainModules();
            this.initializeAnimations();
            this.initializeEasterEggs();
            this.finalizeInitialization();
        }, 300);
    }
    
    /* ============================================
       Main Modules
       ============================================ */
    
    initializeMainModules() {
        try {
            // Hero section
            if (typeof HeroSection !== 'undefined') {
                this.modules.hero = new HeroSection();
                console.log('✓ Hero section initialized');
            }
            
            // Capabilities section
            if (typeof CapabilitiesSection !== 'undefined') {
                this.modules.capabilities = new CapabilitiesSection();
                console.log('✓ Capabilities section initialized');
            }
            
            // Technologies section (horizontal scroll)
            if (typeof TechnologiesSection !== 'undefined') {
                this.modules.technologies = new TechnologiesSection();
                console.log('✓ Technologies section initialized');
            }
            
            // Gallery section
            if (typeof GallerySection !== 'undefined') {
                this.modules.gallery = new GallerySection();
                console.log('✓ Gallery section initialized');
            }
            
            // Statistics section
            if (typeof StatisticsSection !== 'undefined') {
                this.modules.statistics = new StatisticsSection();
                console.log('✓ Statistics section initialized');
            }
            
            // Timeline section
            if (typeof TimelineSection !== 'undefined') {
                this.modules.timeline = new TimelineSection();
                console.log('✓ Timeline section initialized');
            }
            
            // Testimonials section
            if (typeof TestimonialsSection !== 'undefined') {
                this.modules.testimonials = new TestimonialsSection();
                console.log('✓ Testimonials section initialized');
            }
            
            // 3D Cube section
            if (typeof CubeSection !== 'undefined') {
                this.modules.cube = new CubeSection();
                console.log('✓ Cube section initialized');
            }
            
            // Contact form
            if (typeof ContactForm !== 'undefined') {
                this.modules.contact = new ContactForm();
                console.log('✓ Contact form initialized');
            }
            
        } catch (error) {
            console.error('Error initializing main modules:', error);
        }
    }
    
    /* ============================================
       Animations
       ============================================ */
    
    initializeAnimations() {
        try {
            // Global scroll animations
            if (typeof ScrollAnimations !== 'undefined') {
                this.modules.animations = new ScrollAnimations();
                console.log('✓ Scroll animations initialized');
            }
            
            // Setup scroll to top button
            this.setupScrollToTop();
            
            // Setup smooth scroll
            this.setupSmoothScroll();
            
            // Setup ripple effects
            this.setupRippleEffects();
            
        } catch (error) {
            console.error('Error initializing animations:', error);
        }
    }
    
    /* ============================================
       Easter Eggs
       ============================================ */
    
    initializeEasterEggs() {
        try {
            if (typeof EasterEggs !== 'undefined') {
                this.modules.easterEggs = new EasterEggs();
                console.log('✓ Easter eggs initialized');
            }
        } catch (error) {
            console.error('Error initializing easter eggs:', error);
        }
    }
    
    /* ============================================
       Scroll to Top Button
       ============================================ */
    
    setupScrollToTop() {
        const scrollTopButton = document.querySelector('[data-scroll-top]');
        if (!scrollTopButton) return;
        
        // Show/hide button based on scroll position
        let isVisible = false;
        
        const updateVisibility = () => {
            const shouldShow = window.scrollY > window.innerHeight;
            
            if (shouldShow && !isVisible) {
                scrollTopButton.style.display = 'flex';
                requestAnimationFrame(() => {
                    scrollTopButton.style.opacity = '1';
                    scrollTopButton.style.transform = 'scale(1)';
                });
                isVisible = true;
            } else if (!shouldShow && isVisible) {
                scrollTopButton.style.opacity = '0';
                scrollTopButton.style.transform = 'scale(0)';
                setTimeout(() => {
                    scrollTopButton.style.display = 'none';
                }, 300);
                isVisible = false;
            }
        };
        
        // Throttled scroll handler
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateVisibility();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Click handler
        scrollTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Initial check
        updateVisibility();
    }
    
    /* ============================================
       Smooth Scroll
       ============================================ */
    
    setupSmoothScroll() {
        // Enable smooth scrolling for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                // Skip if it's just "#"
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (!target) return;
                
                e.preventDefault();
                
                const navigationHeight = document.querySelector('[data-navigation]')?.offsetHeight || 0;
                const targetY = target.offsetTop - navigationHeight;
                
                window.scrollTo({
                    top: targetY,
                    behavior: 'smooth'
                });
            });
        });
    }
    
    /* ============================================
       Ripple Effects
       ============================================ */
    
    setupRippleEffects() {
        // Add ripple effect to all buttons
        const buttons = document.querySelectorAll('button, .btn, [role="button"]');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRipple(e, button);
            });
        });
    }
    
    createRipple(event, element) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        element.appendChild(ripple);
        
        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    /* ============================================
       Error Handling
       ============================================ */
    
    setupErrorHandling() {
        // Global error handler
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            
            // Don't show error to user in production
            if (this.isDevelopment()) {
                this.showErrorNotification(event.error.message);
            }
        });
        
        // Unhandled promise rejection handler
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            
            if (this.isDevelopment()) {
                this.showErrorNotification('Promise rejection: ' + event.reason);
            }
        });
    }
    
    showErrorNotification(message) {
        // Simple error notification for development
        const notification = document.createElement('div');
        notification.className = 'error-notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(255, 0, 0, 0.9);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            z-index: 999999;
            max-width: 400px;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
    
    /* ============================================
       Performance Monitoring
       ============================================ */
    
    setupPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            if (window.performance && window.performance.timing) {
                const timing = window.performance.timing;
                const loadTime = timing.loadEventEnd - timing.navigationStart;
                
                console.log(`📊 Page load time: ${loadTime}ms`);
                
                // Log performance metrics in development
                if (this.isDevelopment()) {
                    console.log('Performance metrics:', {
                        'DNS lookup': timing.domainLookupEnd - timing.domainLookupStart,
                        'TCP connection': timing.connectEnd - timing.connectStart,
                        'Request time': timing.responseStart - timing.requestStart,
                        'Response time': timing.responseEnd - timing.responseStart,
                        'DOM processing': timing.domComplete - timing.domLoading,
                        'Total load time': loadTime
                    });
                }
            }
        });
        
        // Monitor FPS (development only)
        if (this.isDevelopment()) {
            this.monitorFPS();
        }
    }
    
    monitorFPS() {
        let lastTime = performance.now();
        let frames = 0;
        let fps = 0;
        
        const measureFPS = () => {
            const currentTime = performance.now();
            frames++;
            
            if (currentTime >= lastTime + 1000) {
                fps = Math.round((frames * 1000) / (currentTime - lastTime));
                frames = 0;
                lastTime = currentTime;
                
                // Log FPS if it drops below 30
                if (fps < 30) {
                    console.warn(`⚠️ Low FPS detected: ${fps}`);
                }
            }
            
            requestAnimationFrame(measureFPS);
        };
        
        measureFPS();
    }
    
    /* ============================================
       Utility Methods
       ============================================ */
    
    isDevelopment() {
        return window.location.hostname === 'localhost' || 
               window.location.hostname === '127.0.0.1' ||
               window.location.hostname === '';
    }
    
    isMobileDevice() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               window.innerWidth < 768;
    }
    
    isTabletDevice() {
        return /iPad|Android/i.test(navigator.userAgent) && window.innerWidth >= 768 && window.innerWidth < 1024;
    }
    
    isDesktopDevice() {
        return !this.isMobileDevice() && !this.isTabletDevice();
    }
    
    /* ============================================
       Finalization
       ============================================ */
    
    finalizeInitialization() {
        this.isInitialized = true;
        
        // Dispatch custom event
        window.dispatchEvent(new CustomEvent('digitalUniverseReady', {
            detail: {
                modules: this.modules,
                timestamp: Date.now()
            }
        }));
        
        console.log('✨ Digital Universe - Fully initialized!');
        console.log('🌌 All systems operational');
        
        // Log active modules
        const activeModules = Object.keys(this.modules).filter(key => this.modules[key] !== null);
        console.log(`📦 Active modules (${activeModules.length}):`, activeModules);
    }
    
    /* ============================================
       Public API
       ============================================ */
    
    getModule(name) {
        return this.modules[name] || null;
    }
    
    getAllModules() {
        return { ...this.modules };
    }
    
    isReady() {
        return this.isInitialized;
    }
}

/* ============================================
   Initialize Application
   ============================================ */

// Create global instance
const digitalUniverse = new DigitalUniverse();

// Export for external access
window.DigitalUniverse = digitalUniverse;

// Export module classes for external access
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DigitalUniverse;
}

/* ============================================
   Console Welcome Message
   ============================================ */

console.log('%c🌌 Цифровая Вселенная', 'font-size: 24px; font-weight: bold; color: #00d4ff; text-shadow: 0 0 10px #00d4ff;');
console.log('%cДобро пожаловать в интерактивное путешествие!', 'font-size: 14px; color: #b537ff;');
console.log('%cИщешь секреты? Попробуй Konami Code... ↑↑↓↓←→←→BA', 'font-size: 12px; color: #00ff88;');