/* ============================================
   Scroll Animations System - Цифровая Вселенная
   ============================================ */

class ScrollAnimations {
    constructor() {
        this.animatedElements = new Set();
        this.observers = new Map();
        
        this.config = {
            threshold: 0.15,
            rootMargin: '0px 0px -10% 0px',
            once: true // Animate only once
        };
        
        this.animationTypes = {
            'fade-in': { opacity: 0, transform: 'none' },
            'slide-up': { opacity: 0, transform: 'translateY(50px)' },
            'slide-down': { opacity: 0, transform: 'translateY(-50px)' },
            'slide-left': { opacity: 0, transform: 'translateX(50px)' },
            'slide-right': { opacity: 0, transform: 'translateX(-50px)' },
            'scale-up': { opacity: 0, transform: 'scale(0.8)' },
            'rotate-in': { opacity: 0, transform: 'rotate(-10deg) scale(0.9)' },
            'flip-x': { opacity: 0, transform: 'rotateX(-90deg)' },
            'flip-y': { opacity: 0, transform: 'rotateY(-90deg)' }
        };
        
        this.init();
    }
    
    init() {
        // Wait for preloader to complete
        if (document.querySelector('[data-preloader]')) {
            window.addEventListener('preloaderComplete', () => {
                this.setupAnimations();
            });
        } else {
            this.setupAnimations();
        }
    }
    
    setupAnimations() {
        // Setup section title animations
        this.setupSectionTitles();
        
        // Setup capability cards
        this.setupCapabilityCards();
        
        // Setup gallery items
        this.setupGalleryItems();
        
        // Setup statistics
        this.setupStatistics();
        
        // Setup timeline items
        this.setupTimelineItems();
        
        // Setup testimonials
        this.setupTestimonials();
        
        // Setup cube section
        this.setupCubeSection();
        
        // Setup contact form
        this.setupContactForm();
        
        // Setup generic animated elements
        this.setupGenericAnimations();
    }
    
    /* ============================================
       Section Titles Animation
       ============================================ */
    
    setupSectionTitles() {
        const titles = document.querySelectorAll('[data-animate-title]');
        
        titles.forEach(title => {
            const line = title.querySelector('.section-title-line');
            const text = title.querySelector('.section-title-text');
            
            if (line && text) {
                this.observeElement(title, () => {
                    // Animate line expansion
                    line.style.animation = 'sectionTitleLine 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                    
                    // Animate text slide up
                    setTimeout(() => {
                        text.style.animation = 'sectionTitleText 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                    }, 400);
                });
            }
        });
    }
    
    /* ============================================
       Capability Cards Staggered Animation
       ============================================ */
    
    setupCapabilityCards() {
        const grid = document.querySelector('[data-capabilities-grid]');
        if (!grid) return;
        
        const cards = grid.querySelectorAll('[data-capability-card]');
        
        this.observeElement(grid, () => {
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(50px) rotate(5deg)';
                    card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    
                    requestAnimationFrame(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) rotate(0deg)';
                    });
                    
                    // Animate icon
                    const icon = card.querySelector('[data-capability-icon]');
                    if (icon) {
                        const paths = icon.querySelectorAll('.icon-path');
                        paths.forEach(path => {
                            setTimeout(() => {
                                path.style.animation = 'iconDraw 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
                            }, 300);
                        });
                    }
                }, index * 100);
            });
        });
    }
    
    /* ============================================
       Gallery Items Animation
       ============================================ */
    
    setupGalleryItems() {
        const gallery = document.querySelector('[data-gallery-grid]');
        if (!gallery) return;
        
        const items = gallery.querySelectorAll('[data-gallery-item]');
        
        items.forEach((item, index) => {
            this.observeElement(item, () => {
                setTimeout(() => {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8) translateY(30px)';
                    item.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    
                    requestAnimationFrame(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    });
                }, (index % 3) * 100);
            });
        });
    }
    
    /* ============================================
       Statistics Counter Animation
       ============================================ */
    
    setupStatistics() {
        const statistics = document.querySelectorAll('[data-statistic-number]');
        
        statistics.forEach(stat => {
            this.observeElement(stat, () => {
                this.animateCounter(stat);
            });
        });
    }
    
    animateCounter(element) {
        const target = element.getAttribute('data-target');
        if (!target) return;
        
        const duration = 2000;
        const start = 0;
        const end = parseFloat(target.replace(/[^0-9.]/g, ''));
        const suffix = target.replace(/[0-9.]/g, '');
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = start + (end - start) * easeOut;
            
            element.textContent = Math.floor(current) + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = target;
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    /* ============================================
       Timeline Items Animation
       ============================================ */
    
    setupTimelineItems() {
        const timeline = document.querySelector('.timeline-wrapper');
        if (!timeline) return;
        
        const line = timeline.querySelector('.timeline-line');
        const items = timeline.querySelectorAll('.timeline-item');
        
        // Animate timeline line growth
        if (line) {
            this.observeElement(timeline, () => {
                line.classList.add('growing');
            });
        }
        
        // Animate timeline items
        items.forEach((item, index) => {
            this.observeElement(item, () => {
                setTimeout(() => {
                    item.classList.add('animate');
                }, index * 200);
            });
        });
    }
    
    /* ============================================
       Testimonials Animation
       ============================================ */
    
    setupTestimonials() {
        const testimonials = document.querySelector('.testimonials-section');
        if (!testimonials) return;
        
        const title = testimonials.querySelector('.testimonials-title');
        const carousel = testimonials.querySelector('.testimonials-carousel');
        
        if (title) {
            this.observeElement(title, () => {
                title.style.opacity = '0';
                title.style.transform = 'translateY(30px)';
                title.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    title.style.opacity = '1';
                    title.style.transform = 'translateY(0)';
                });
            });
        }
        
        if (carousel) {
            this.observeElement(carousel, () => {
                carousel.style.opacity = '0';
                carousel.style.transform = 'scale(0.9)';
                carousel.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s';
                
                requestAnimationFrame(() => {
                    carousel.style.opacity = '1';
                    carousel.style.transform = 'scale(1)';
                });
            });
        }
    }
    
    /* ============================================
       Cube Section Animation
       ============================================ */
    
    setupCubeSection() {
        const cubeSection = document.querySelector('.cube-section');
        if (!cubeSection) return;
        
        const cube = cubeSection.querySelector('[data-cube]');
        const title = cubeSection.querySelector('.cube-title');
        const description = cubeSection.querySelector('.cube-description');
        
        if (title) {
            this.observeElement(title, () => {
                title.style.opacity = '0';
                title.style.transform = 'translateY(30px)';
                title.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    title.style.opacity = '1';
                    title.style.transform = 'translateY(0)';
                });
            });
        }
        
        if (description) {
            this.observeElement(description, () => {
                description.style.opacity = '0';
                description.style.transform = 'translateY(20px)';
                description.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s';
                
                requestAnimationFrame(() => {
                    description.style.opacity = '1';
                    description.style.transform = 'translateY(0)';
                });
            });
        }
        
        if (cube) {
            this.observeElement(cube, () => {
                cube.style.opacity = '0';
                cube.style.transform = 'scale(0.5) rotateX(-45deg) rotateY(-45deg)';
                cube.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s';
                
                requestAnimationFrame(() => {
                    cube.style.opacity = '1';
                    cube.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
                });
            });
        }
    }
    
    /* ============================================
       Contact Form Animation
       ============================================ */
    
    setupContactForm() {
        const contactSection = document.querySelector('.contact-section');
        if (!contactSection) return;
        
        const title = contactSection.querySelector('.contact-title');
        const form = contactSection.querySelector('.contact-form');
        const info = contactSection.querySelector('.contact-info');
        
        if (title) {
            this.observeElement(title, () => {
                this.animateScanLine(title);
            });
        }
        
        if (form) {
            const formGroups = form.querySelectorAll('.form-group');
            formGroups.forEach((group, index) => {
                this.observeElement(group, () => {
                    setTimeout(() => {
                        group.style.opacity = '0';
                        group.style.transform = 'translateX(-30px)';
                        group.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        
                        requestAnimationFrame(() => {
                            group.style.opacity = '1';
                            group.style.transform = 'translateX(0)';
                        });
                    }, index * 100);
                });
            });
        }
        
        if (info) {
            const infoItems = info.querySelectorAll('.contact-info-item');
            infoItems.forEach((item, index) => {
                this.observeElement(item, () => {
                    setTimeout(() => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateX(30px)';
                        item.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        
                        requestAnimationFrame(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateX(0)';
                        });
                    }, index * 100);
                });
            });
        }
    }
    
    animateScanLine(element) {
        const scanLine = document.createElement('div');
        scanLine.style.position = 'absolute';
        scanLine.style.top = '0';
        scanLine.style.left = '0';
        scanLine.style.width = '100%';
        scanLine.style.height = '2px';
        scanLine.style.background = 'var(--color-neon-blue)';
        scanLine.style.boxShadow = '0 0 20px var(--color-neon-blue)';
        scanLine.style.animation = 'scanLine 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(scanLine);
        
        setTimeout(() => {
            scanLine.remove();
        }, 1000);
    }
    
    /* ============================================
       Generic Animations
       ============================================ */
    
    setupGenericAnimations() {
        // Elements with data-animate attribute
        const animatedElements = document.querySelectorAll('[data-animate]');
        
        animatedElements.forEach(element => {
            const animationType = element.getAttribute('data-animate');
            const delay = parseInt(element.getAttribute('data-animate-delay')) || 0;
            
            if (this.animationTypes[animationType]) {
                this.observeElement(element, () => {
                    setTimeout(() => {
                        this.applyAnimation(element, animationType);
                    }, delay);
                });
            }
        });
    }
    
    applyAnimation(element, type) {
        const initial = this.animationTypes[type];
        
        element.style.opacity = initial.opacity;
        element.style.transform = initial.transform;
        element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'none';
        });
    }
    
    /* ============================================
       Intersection Observer
       ============================================ */
    
    observeElement(element, callback) {
        // Skip if already animated and once is true
        if (this.config.once && this.animatedElements.has(element)) {
            return;
        }
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    callback();
                    
                    if (this.config.once) {
                        this.animatedElements.add(element);
                        observer.unobserve(element);
                    }
                }
            });
        }, {
            threshold: this.config.threshold,
            rootMargin: this.config.rootMargin
        });
        
        observer.observe(element);
        this.observers.set(element, observer);
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    reset() {
        // Reset all animations
        this.animatedElements.clear();
        
        // Disconnect all observers
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
        
        // Re-setup animations
        this.setupAnimations();
    }
    
    animateElement(element, type = 'fade-in', delay = 0) {
        setTimeout(() => {
            this.applyAnimation(element, type);
        }, delay);
    }
    
    destroy() {
        // Disconnect all observers
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
        this.animatedElements.clear();
    }
}

/* ============================================
   CSS Animations (Injected Dynamically)
   ============================================ */

function injectAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sectionTitleLine {
            0% {
                width: 0;
                opacity: 0;
            }
            100% {
                width: 100px;
                opacity: 1;
            }
        }
        
        @keyframes sectionTitleText {
            0% {
                opacity: 0;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes iconDraw {
            0% {
                stroke-dashoffset: var(--dash-length, 320);
            }
            100% {
                stroke-dashoffset: 0;
            }
        }
        
        @keyframes scanLine {
            0% {
                top: 0;
                opacity: 1;
            }
            100% {
                top: 100%;
                opacity: 0;
            }
        }
        
        @keyframes mobileMenuItemSlide {
            0% {
                opacity: 0;
                transform: translateX(50px);
            }
            100% {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes logoLetterBounce {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }
    `;
    document.head.appendChild(style);
}

/* ============================================
   Initialize Scroll Animations
   ============================================ */

let scrollAnimationsInstance = null;

function initScrollAnimations() {
    if (scrollAnimationsInstance) return scrollAnimationsInstance;
    
    // Inject animation styles
    injectAnimationStyles();
    
    // Create instance
    scrollAnimationsInstance = new ScrollAnimations();
    return scrollAnimationsInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
    initScrollAnimations();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!scrollAnimationsInstance) {
        initScrollAnimations();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScrollAnimations;
}

// Export instance getter
window.getScrollAnimations = () => scrollAnimationsInstance;