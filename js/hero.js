/* ============================================
   Hero Section - Цифровая Вселенная
   ============================================ */

class HeroSection {
    constructor() {
        this.heroSection = document.querySelector('[data-section="hero"]');
        if (!this.heroSection) return;
        
        this.titleLine1 = document.querySelector('[data-title-line-1]');
        this.titleLine2 = document.querySelector('[data-title-line-2]');
        this.subtitle = document.querySelector('[data-hero-subtitle]');
        this.cta = document.querySelector('[data-hero-cta]');
        this.dodecahedron = document.querySelector('[data-dodecahedron]');
        this.scrollIndicator = document.querySelector('[data-scroll-indicator]');
        
        this.mouse = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        };
        
        this.dodecahedronRotation = {
            x: 0,
            y: 0,
            targetX: 0,
            targetY: 0
        };
        
        this.isAnimating = false;
        this.decodeChars = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ0123456789@#$%&*';
        
        this.init();
    }
    
    init() {
        // Wait for preloader to complete
        window.addEventListener('preloaderComplete', () => {
            this.startAnimations();
        });
        
        this.setupEventListeners();
        this.animateDodecahedron();
    }
    
    /* ============================================
       Title Decode Animation
       ============================================ */
    
    startAnimations() {
        if (this.isAnimating) return;
        this.isAnimating = true;
        
        // Animate first line
        this.decodeText(this.titleLine1, 'ИССЛЕДУЙ', 0);
        
        // Animate second line with delay
        setTimeout(() => {
            this.decodeText(this.titleLine2, 'ЦИФРОВУЮ ВСЕЛЕННУЮ', 0);
        }, 800);
        
        // Animate subtitle
        setTimeout(() => {
            this.animateSubtitle();
        }, 1600);
        
        // Animate CTA button
        setTimeout(() => {
            this.animateCTA();
        }, 2000);
        
        // Animate scroll indicator
        setTimeout(() => {
            this.animateScrollIndicator();
        }, 2400);
    }
    
    decodeText(element, finalText, startIndex) {
        if (!element) return;
        
        const chars = finalText.split('');
        let currentIndex = startIndex;
        
        // Initial state - empty or random chars
        element.textContent = chars.map(() => 
            this.decodeChars[Math.floor(Math.random() * this.decodeChars.length)]
        ).join('');
        
        const decodeInterval = setInterval(() => {
            if (currentIndex >= chars.length) {
                clearInterval(decodeInterval);
                element.textContent = finalText;
                return;
            }
            
            // Build text progressively
            const displayText = chars.map((char, index) => {
                if (index < currentIndex) {
                    // Already decoded
                    return char;
                } else if (index === currentIndex) {
                    // Currently decoding - show random chars briefly
                    return this.decodeChars[Math.floor(Math.random() * this.decodeChars.length)];
                } else {
                    // Not yet decoded
                    return this.decodeChars[Math.floor(Math.random() * this.decodeChars.length)];
                }
            }).join('');
            
            element.textContent = displayText;
            
            // Decode one more character every few frames
            if (Math.random() > 0.7) {
                currentIndex++;
            }
        }, 50);
    }
    
    /* ============================================
       Subtitle Animation
       ============================================ */
    
    animateSubtitle() {
        if (!this.subtitle) return;
        
        this.subtitle.style.opacity = '0';
        this.subtitle.style.transform = 'translateY(20px)';
        this.subtitle.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        requestAnimationFrame(() => {
            this.subtitle.style.opacity = '1';
            this.subtitle.style.transform = 'translateY(0)';
        });
    }
    
    /* ============================================
       CTA Button Animation
       ============================================ */
    
    animateCTA() {
        if (!this.cta) return;
        
        this.cta.style.opacity = '0';
        this.cta.style.transform = 'scale(0.8)';
        this.cta.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        requestAnimationFrame(() => {
            this.cta.style.opacity = '1';
            this.cta.style.transform = 'scale(1)';
        });
        
        // Start border animation
        this.animateCTABorder();
    }
    
    animateCTABorder() {
        const border = this.cta.querySelector('.hero-cta-border');
        if (!border) return;
        
        // Continuous border animation
        border.style.animation = 'ctaBorderRun 2s linear infinite';
    }
    
    /* ============================================
       Scroll Indicator Animation
       ============================================ */
    
    animateScrollIndicator() {
        if (!this.scrollIndicator) return;
        
        this.scrollIndicator.style.opacity = '0';
        this.scrollIndicator.style.transform = 'translateY(-20px)';
        this.scrollIndicator.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        requestAnimationFrame(() => {
            this.scrollIndicator.style.opacity = '1';
            this.scrollIndicator.style.transform = 'translateY(0)';
        });
    }
    
    /* ============================================
       Event Listeners
       ============================================ */
    
    setupEventListeners() {
        // Mouse move for parallax effect
        window.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
        });
        
        // CTA button click
        if (this.cta) {
            this.cta.addEventListener('click', () => {
                this.handleCTAClick();
            });
            
            // Hover effects
            this.cta.addEventListener('mouseenter', () => {
                this.handleCTAHover(true);
            });
            
            this.cta.addEventListener('mouseleave', () => {
                this.handleCTAHover(false);
            });
        }
        
        // Scroll indicator click
        if (this.scrollIndicator) {
            this.scrollIndicator.addEventListener('click', () => {
                this.scrollToNextSection();
            });
        }
        
        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    handleMouseMove(e) {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
        
        // Calculate parallax offset
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        const offsetX = (this.mouse.x - centerX) / centerX;
        const offsetY = (this.mouse.y - centerY) / centerY;
        
        // Update dodecahedron rotation targets
        this.dodecahedronRotation.targetX = offsetY * 20;
        this.dodecahedronRotation.targetY = offsetX * 20;
    }
    
    handleCTAClick() {
        // Create ripple effect
        this.createRipple();
        
        // Scroll to next section
        setTimeout(() => {
            this.scrollToNextSection();
        }, 300);
    }
    
    handleCTAHover(isHovering) {
        const border = this.cta.querySelector('.hero-cta-border');
        if (!border) return;
        
        if (isHovering) {
            // Speed up border animation
            border.style.animationDuration = '1s';
        } else {
            // Normal speed
            border.style.animationDuration = '2s';
        }
    }
    
    handleResize() {
        // Update mouse position to center on resize
        this.mouse.x = window.innerWidth / 2;
        this.mouse.y = window.innerHeight / 2;
    }
    
    /* ============================================
       Dodecahedron 3D Animation
       ============================================ */
    
    animateDodecahedron() {
        if (!this.dodecahedron) return;
        
        const animate = () => {
            // Smooth interpolation
            this.dodecahedronRotation.x += (this.dodecahedronRotation.targetX - this.dodecahedronRotation.x) * 0.1;
            this.dodecahedronRotation.y += (this.dodecahedronRotation.targetY - this.dodecahedronRotation.y) * 0.1;
            
            // Auto-rotation
            const autoRotateX = Date.now() * 0.01;
            const autoRotateY = Date.now() * 0.015;
            const autoRotateZ = Date.now() * 0.008;
            
            // Combine auto-rotation with mouse parallax
            const finalRotateX = autoRotateX + this.dodecahedronRotation.x;
            const finalRotateY = autoRotateY + this.dodecahedronRotation.y;
            const finalRotateZ = autoRotateZ;
            
            // Apply transform
            this.dodecahedron.style.transform = `
                rotateX(${finalRotateX}deg)
                rotateY(${finalRotateY}deg)
                rotateZ(${finalRotateZ}deg)
            `;
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    /* ============================================
       Ripple Effect
       ============================================ */
    
    createRipple() {
        const ripple = document.createElement('div');
        ripple.className = 'hero-ripple';
        
        const rect = this.cta.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${rect.left + rect.width / 2 - size / 2}px`;
        ripple.style.top = `${rect.top + rect.height / 2 - size / 2}px`;
        
        document.body.appendChild(ripple);
        
        // Trigger animation
        requestAnimationFrame(() => {
            ripple.style.transform = 'scale(1)';
            ripple.style.opacity = '0';
        });
        
        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 1000);
        
        // Create screen-wide ripple
        this.createScreenRipple(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    
    createScreenRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'hero-screen-ripple';
        
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        document.body.appendChild(ripple);
        
        // Trigger animation
        requestAnimationFrame(() => {
            ripple.style.transform = 'scale(3)';
            ripple.style.opacity = '0';
        });
        
        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 1500);
    }
    
    /* ============================================
       Scroll to Next Section
       ============================================ */
    
    scrollToNextSection() {
        const capabilitiesSection = document.querySelector('[data-section="capabilities"]');
        if (!capabilitiesSection) return;
        
        const navigationHeight = document.querySelector('[data-navigation]')?.offsetHeight || 0;
        const targetY = capabilitiesSection.offsetTop - navigationHeight;
        
        window.scrollTo({
            top: targetY,
            behavior: 'smooth'
        });
    }
}

/* ============================================
   Initialize Hero Section
   ============================================ */

let heroInstance = null;

function initHero() {
    if (heroInstance) return heroInstance;
    heroInstance = new HeroSection();
    return heroInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHero);
} else {
    initHero();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HeroSection;
}

// Export instance getter
window.getHeroSection = () => heroInstance;