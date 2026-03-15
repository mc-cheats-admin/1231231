/* ============================================
   Capabilities Section - Цифровая Вселенная
   ============================================ */

class CapabilitiesSection {
    constructor() {
        this.section = document.querySelector('.capabilities-section');
        if (!this.section) return;
        
        this.title = this.section.querySelector('[data-animate-title]');
        this.description = this.section.querySelector('[data-typewriter]');
        this.grid = this.section.querySelector('[data-capabilities-grid]');
        this.cards = this.section.querySelectorAll('[data-capability-card]');
        
        this.isAnimated = false;
        this.typewriterText = '';
        this.typewriterIndex = 0;
        this.typewriterSpeed = 50;
        this.typewriterCursor = null;
        
        this.init();
    }
    
    init() {
        if (this.description) {
            this.typewriterText = this.description.textContent;
            this.description.textContent = '';
            this.createTypewriterCursor();
        }
        
        this.setupIntersectionObserver();
        this.setupCardInteractions();
    }
    
    /* ============================================
       Intersection Observer
       ============================================ */
    
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isAnimated) {
                    this.isAnimated = true;
                    this.animateSection();
                }
            });
        }, observerOptions);
        
        if (this.section) {
            observer.observe(this.section);
        }
    }
    
    /* ============================================
       Section Animation
       ============================================ */
    
    animateSection() {
        // Animate title
        this.animateTitle();
        
        // Start typewriter after title animation
        setTimeout(() => {
            this.startTypewriter();
        }, 1000);
        
        // Animate cards with stagger
        setTimeout(() => {
            this.animateCards();
        }, 1500);
    }
    
    animateTitle() {
        if (!this.title) return;
        
        const line = this.title.querySelector('.section-title-line');
        const text = this.title.querySelector('.section-title-text');
        
        if (line && text) {
            // Animate line expansion
            line.style.width = '0';
            line.style.transition = 'width 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            requestAnimationFrame(() => {
                line.style.width = '100%';
            });
            
            // Animate text slide up
            setTimeout(() => {
                text.style.opacity = '0';
                text.style.transform = 'translateY(30px)';
                text.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    text.style.opacity = '1';
                    text.style.transform = 'translateY(0)';
                });
            }, 400);
        }
    }
    
    /* ============================================
       Typewriter Effect
       ============================================ */
    
    createTypewriterCursor() {
        if (!this.description) return;
        
        this.typewriterCursor = document.createElement('span');
        this.typewriterCursor.className = 'typewriter-cursor';
        this.typewriterCursor.textContent = '|';
        this.typewriterCursor.style.animation = 'typewriter-blink 0.75s step-end infinite';
        this.description.appendChild(this.typewriterCursor);
    }
    
    startTypewriter() {
        if (!this.description || !this.typewriterText) return;
        
        this.typewriterIndex = 0;
        this.typeTypewriter();
    }
    
    typeTypewriter() {
        if (this.typewriterIndex < this.typewriterText.length) {
            const currentText = this.typewriterText.substring(0, this.typewriterIndex + 1);
            this.description.textContent = currentText;
            
            // Re-append cursor
            if (this.typewriterCursor) {
                this.description.appendChild(this.typewriterCursor);
            }
            
            this.typewriterIndex++;
            
            // Variable speed for more natural typing
            const speed = this.typewriterSpeed + Math.random() * 30;
            setTimeout(() => this.typeTypewriter(), speed);
        } else {
            // Typing complete - remove cursor after delay
            setTimeout(() => {
                if (this.typewriterCursor) {
                    this.typewriterCursor.style.animation = 'none';
                    this.typewriterCursor.style.opacity = '0';
                }
            }, 1000);
        }
    }
    
    /* ============================================
       Cards Staggered Animation
       ============================================ */
    
    animateCards() {
        if (!this.cards || this.cards.length === 0) return;
        
        this.cards.forEach((card, index) => {
            // Initial state
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) rotate(5deg)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) rotate(0deg)';
                });
                
                // Animate icon after card appears
                setTimeout(() => {
                    this.animateCardIcon(card);
                }, 300);
                
            }, index * 100);
        });
    }
    
    /* ============================================
       Icon SVG Animation
       ============================================ */
    
    animateCardIcon(card) {
        const icon = card.querySelector('[data-capability-icon]');
        if (!icon) return;
        
        const paths = icon.querySelectorAll('.icon-path, path, circle, rect, line');
        
        paths.forEach((path, index) => {
            // Get path length
            const length = path.getTotalLength ? path.getTotalLength() : 0;
            
            if (length > 0) {
                // Set up stroke animation
                path.style.strokeDasharray = length;
                path.style.strokeDashoffset = length;
                path.style.transition = `stroke-dashoffset 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 0.1}s`;
                
                requestAnimationFrame(() => {
                    path.style.strokeDashoffset = '0';
                });
            }
        });
    }
    
    /* ============================================
       Card Interactions
       ============================================ */
    
    setupCardInteractions() {
        this.cards.forEach(card => {
            // Hover effect
            card.addEventListener('mouseenter', () => {
                this.handleCardHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.handleCardHover(card, false);
            });
            
            // Click effect
            card.addEventListener('click', () => {
                this.handleCardClick(card);
            });
        });
    }
    
    handleCardHover(card, isHovering) {
        const gradient = card.querySelector('.capability-gradient');
        
        if (isHovering) {
            // Dim other cards
            this.cards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.style.opacity = '0.5';
                    otherCard.style.transform = 'scale(0.95)';
                }
            });
            
            // Enhance current card
            card.style.opacity = '1';
            card.style.transform = 'translateY(-10px) scale(1.02)';
            
            // Animate gradient
            if (gradient) {
                gradient.style.opacity = '1';
            }
            
            // Pulse icon
            const icon = card.querySelector('[data-capability-icon]');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
            
        } else {
            // Reset all cards
            this.cards.forEach(otherCard => {
                otherCard.style.opacity = '1';
                otherCard.style.transform = 'translateY(0) scale(1)';
            });
            
            // Reset gradient
            if (gradient) {
                gradient.style.opacity = '0';
            }
            
            // Reset icon
            const icon = card.querySelector('[data-capability-icon]');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        }
    }
    
    handleCardClick(card) {
        // Create ripple effect
        this.createCardRipple(card);
        
        // Pulse animation
        card.style.animation = 'cardPulse 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            card.style.animation = '';
        }, 400);
    }
    
    /* ============================================
       Ripple Effect
       ============================================ */
    
    createCardRipple(card) {
        const ripple = document.createElement('div');
        ripple.className = 'capability-ripple';
        
        const rect = card.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.transform = 'translate(-50%, -50%) scale(0)';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        
        // Get card color
        const color = card.getAttribute('data-color') || 'blue';
        const colorMap = {
            'blue': 'var(--color-neon-blue)',
            'purple': 'var(--color-neon-purple)',
            'green': 'var(--color-neon-green)',
            'cyan': 'var(--color-neon-cyan)',
            'orange': 'var(--color-neon-orange)',
            'pink': 'var(--color-neon-pink)'
        };
        
        ripple.style.background = `radial-gradient(circle, ${colorMap[color] || colorMap.blue} 0%, transparent 70%)`;
        ripple.style.opacity = '0.5';
        ripple.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.appendChild(ripple);
        
        // Trigger animation
        requestAnimationFrame(() => {
            ripple.style.transform = 'translate(-50%, -50%) scale(1)';
            ripple.style.opacity = '0';
        });
        
        // Remove after animation
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    reset() {
        this.isAnimated = false;
        this.typewriterIndex = 0;
        
        if (this.description) {
            this.description.textContent = '';
            if (this.typewriterCursor) {
                this.description.appendChild(this.typewriterCursor);
            }
        }
        
        this.cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) rotate(5deg)';
        });
    }
    
    replay() {
        this.reset();
        setTimeout(() => {
            this.animateSection();
        }, 100);
    }
}

/* ============================================
   Initialize Capabilities Section
   ============================================ */

let capabilitiesInstance = null;

function initCapabilities() {
    if (capabilitiesInstance) return capabilitiesInstance;
    capabilitiesInstance = new CapabilitiesSection();
    return capabilitiesInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCapabilities);
} else {
    initCapabilities();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!capabilitiesInstance) {
        initCapabilities();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CapabilitiesSection;
}

// Export instance getter
window.getCapabilities = () => capabilitiesInstance;