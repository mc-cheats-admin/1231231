/* ============================================
   Timeline Section - Цифровая Вселенная
   ============================================ */

class TimelineSection {
    constructor() {
        this.section = document.querySelector('.timeline-section');
        if (!this.section) return;
        
        this.wrapper = this.section.querySelector('.timeline-wrapper');
        this.line = this.section.querySelector('.timeline-line');
        this.lineFill = this.section.querySelector('.timeline-line-fill');
        this.items = this.section.querySelectorAll('.timeline-item');
        this.nodes = this.section.querySelectorAll('.timeline-node');
        
        this.isAnimated = false;
        this.lineProgress = 0;
        this.animatedItems = new Set();
        
        this.config = {
            lineGrowthSpeed: 0.02,
            itemAnimationDelay: 200,
            nodeActivationDistance: 100
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimation();
        this.setupItemObservers();
        this.initializeYearGlitch();
    }
    
    /* ============================================
       Intersection Observer for Section
       ============================================ */
    
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isAnimated) {
                    this.isAnimated = true;
                    this.startLineAnimation();
                }
            });
        }, observerOptions);
        
        if (this.section) {
            observer.observe(this.section);
        }
    }
    
    /* ============================================
       Timeline Line Animation
       ============================================ */
    
    startLineAnimation() {
        if (!this.line || !this.lineFill) return;
        
        this.line.classList.add('growing');
        
        // Animate line fill on scroll
        this.animateLineOnScroll();
    }
    
    animateLineOnScroll() {
        let ticking = false;
        
        const updateLine = () => {
            if (!this.wrapper || !this.lineFill) return;
            
            const wrapperRect = this.wrapper.getBoundingClientRect();
            const wrapperTop = wrapperRect.top;
            const wrapperHeight = wrapperRect.height;
            const viewportHeight = window.innerHeight;
            
            // Calculate how much of the timeline is visible
            let visibleProgress = 0;
            
            if (wrapperTop < viewportHeight && wrapperTop + wrapperHeight > 0) {
                // Timeline is in viewport
                const visibleTop = Math.max(0, -wrapperTop);
                const visibleBottom = Math.min(wrapperHeight, viewportHeight - wrapperTop);
                const visibleHeight = visibleBottom - visibleTop;
                
                visibleProgress = (visibleTop + visibleHeight / 2) / wrapperHeight;
                visibleProgress = Math.max(0, Math.min(1, visibleProgress));
            }
            
            // Update line fill
            this.lineFill.style.height = `${visibleProgress * 100}%`;
            this.lineProgress = visibleProgress;
            
            // Update nodes based on line progress
            this.updateNodes();
            
            ticking = false;
        };
        
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateLine);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', onScroll);
        
        // Initial update
        updateLine();
    }
    
    /* ============================================
       Node Activation
       ============================================ */
    
    updateNodes() {
        if (!this.wrapper) return;
        
        this.nodes.forEach((node, index) => {
            const nodeRect = node.getBoundingClientRect();
            const nodeCenter = nodeRect.top + nodeRect.height / 2;
            const viewportCenter = window.innerHeight / 2;
            const distance = Math.abs(nodeCenter - viewportCenter);
            
            // Activate node when line reaches it
            const item = this.items[index];
            if (!item) return;
            
            const itemRect = item.getBoundingClientRect();
            const itemTop = itemRect.top;
            
            if (itemTop < window.innerHeight * 0.8) {
                node.classList.add('active');
                
                // Pulse effect
                if (!node.classList.contains('pulsed')) {
                    node.classList.add('pulsed');
                    this.pulseNode(node);
                }
            }
        });
    }
    
    pulseNode(node) {
        // Create pulse rings
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const pulse = document.createElement('div');
                pulse.className = 'timeline-node-pulse';
                node.appendChild(pulse);
                
                // Trigger animation
                requestAnimationFrame(() => {
                    pulse.style.transform = 'scale(3)';
                    pulse.style.opacity = '0';
                });
                
                // Remove after animation
                setTimeout(() => {
                    pulse.remove();
                }, 1000);
            }, i * 200);
        }
    }
    
    /* ============================================
       Timeline Items Animation
       ============================================ */
    
    setupItemObservers() {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -20% 0px',
            threshold: 0.2
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const item = entry.target;
                    const index = Array.from(this.items).indexOf(item);
                    
                    if (!this.animatedItems.has(index)) {
                        this.animatedItems.add(index);
                        this.animateItem(item, index);
                    }
                }
            });
        }, observerOptions);
        
        this.items.forEach(item => {
            observer.observe(item);
        });
    }
    
    animateItem(item, index) {
        // Determine side (left or right)
        const isLeft = item.classList.contains('timeline-item-left');
        
        // Initial state
        item.style.opacity = '0';
        item.style.transform = isLeft 
            ? 'translateX(-50px)' 
            : 'translateX(50px)';
        
        // Animate with delay
        setTimeout(() => {
            item.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            requestAnimationFrame(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            });
            
            // Animate card content
            this.animateItemContent(item);
            
        }, index * this.config.itemAnimationDelay);
    }
    
    animateItemContent(item) {
        const year = item.querySelector('.timeline-year');
        const title = item.querySelector('.timeline-title');
        const description = item.querySelector('.timeline-description');
        
        // Animate year with terminal effect
        if (year) {
            setTimeout(() => {
                this.animateYearTerminal(year);
            }, 200);
        }
        
        // Animate title
        if (title) {
            setTimeout(() => {
                title.style.opacity = '0';
                title.style.transform = 'translateY(10px)';
                title.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    title.style.opacity = '1';
                    title.style.transform = 'translateY(0)';
                });
            }, 400);
        }
        
        // Animate description
        if (description) {
            setTimeout(() => {
                description.style.opacity = '0';
                description.style.transform = 'translateY(10px)';
                description.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    description.style.opacity = '1';
                    description.style.transform = 'translateY(0)';
                });
            }, 600);
        }
    }
    
    /* ============================================
       Year Terminal Effect
       ============================================ */
    
    initializeYearGlitch() {
        // Add terminal styling to all years
        const years = this.section.querySelectorAll('.timeline-year');
        
        years.forEach(year => {
            year.classList.add('terminal-text');
        });
    }
    
    animateYearTerminal(yearElement) {
        const finalText = yearElement.textContent;
        const chars = '0123456789';
        let iterations = 0;
        const maxIterations = 20;
        
        const interval = setInterval(() => {
            yearElement.textContent = finalText
                .split('')
                .map((char, index) => {
                    if (index < iterations) {
                        return finalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');
            
            iterations += 1;
            
            if (iterations > maxIterations) {
                clearInterval(interval);
                yearElement.textContent = finalText;
                
                // Add flicker effect
                this.flickerYear(yearElement);
            }
        }, 50);
    }
    
    flickerYear(yearElement) {
        let flickerCount = 0;
        const maxFlickers = 5;
        
        const flicker = () => {
            if (flickerCount >= maxFlickers) return;
            
            yearElement.style.opacity = Math.random() > 0.5 ? '1' : '0.7';
            flickerCount++;
            
            setTimeout(flicker, Math.random() * 100 + 50);
        };
        
        flicker();
        
        // Reset opacity after flickering
        setTimeout(() => {
            yearElement.style.opacity = '1';
        }, 1000);
    }
    
    /* ============================================
       Item Hover Effects
       ============================================ */
    
    setupItemHoverEffects() {
        this.items.forEach(item => {
            const card = item.querySelector('.timeline-card');
            if (!card) return;
            
            card.addEventListener('mouseenter', () => {
                this.handleItemHover(item, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.handleItemHover(item, false);
            });
        });
    }
    
    handleItemHover(item, isHovering) {
        const card = item.querySelector('.timeline-card');
        const node = item.querySelector('.timeline-node');
        
        if (isHovering) {
            // Enhance card
            if (card) {
                card.style.transform = 'scale(1.05)';
                card.style.boxShadow = '0 20px 60px rgba(0, 212, 255, 0.3)';
            }
            
            // Pulse node
            if (node) {
                node.style.transform = 'scale(1.3)';
                this.pulseNode(node);
            }
            
        } else {
            // Reset card
            if (card) {
                card.style.transform = 'scale(1)';
                card.style.boxShadow = '';
            }
            
            // Reset node
            if (node) {
                node.style.transform = 'scale(1)';
            }
        }
    }
    
    /* ============================================
       Parallax Effect
       ============================================ */
    
    setupParallax() {
        let ticking = false;
        
        const updateParallax = () => {
            if (!this.wrapper) return;
            
            const scrollY = window.scrollY;
            const wrapperTop = this.wrapper.offsetTop;
            const offset = scrollY - wrapperTop;
            
            // Apply parallax to items
            this.items.forEach((item, index) => {
                const isLeft = item.classList.contains('timeline-item-left');
                const parallaxAmount = isLeft ? offset * 0.05 : offset * -0.05;
                
                item.style.transform = `translateY(${parallaxAmount}px)`;
            });
            
            ticking = false;
        };
        
        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', onScroll);
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    reset() {
        this.isAnimated = false;
        this.lineProgress = 0;
        this.animatedItems.clear();
        
        if (this.lineFill) {
            this.lineFill.style.height = '0%';
        }
        
        this.nodes.forEach(node => {
            node.classList.remove('active', 'pulsed');
        });
        
        this.items.forEach(item => {
            item.style.opacity = '0';
        });
    }
    
    scrollToItem(index) {
        if (index < 0 || index >= this.items.length) return;
        
        const item = this.items[index];
        const itemTop = item.offsetTop;
        const navigationHeight = document.querySelector('[data-navigation]')?.offsetHeight || 0;
        
        window.scrollTo({
            top: itemTop - navigationHeight - 100,
            behavior: 'smooth'
        });
    }
}

/* ============================================
   Initialize Timeline Section
   ============================================ */

let timelineInstance = null;

function initTimeline() {
    if (timelineInstance) return timelineInstance;
    timelineInstance = new TimelineSection();
    return timelineInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTimeline);
} else {
    initTimeline();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!timelineInstance) {
        initTimeline();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TimelineSection;
}

// Export instance getter
window.getTimeline = () => timelineInstance;