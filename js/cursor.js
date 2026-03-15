/* ============================================
   Custom Cursor - Цифровая Вселенная
   ============================================ */

class CustomCursor {
    constructor() {
        this.isDesktop = window.innerWidth > 1024 && !this.isTouchDevice();
        if (!this.isDesktop) return;
        
        this.cursorSmall = null;
        this.cursorLarge = null;
        
        this.mouse = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        };
        
        this.cursorSmallPos = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        };
        
        this.cursorLargePos = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            targetX: window.innerWidth / 2,
            targetY: window.innerHeight / 2
        };
        
        this.config = {
            smallSize: 8,
            largeSize: 40,
            largeDelay: 0.15,
            hoverScale: 1.5,
            clickScale: 0.5,
            textCursorWidth: 2,
            textCursorHeight: 24
        };
        
        this.state = {
            isHovering: false,
            isClicking: false,
            isTextHover: false,
            currentElement: null
        };
        
        this.interactiveSelectors = [
            'a',
            'button',
            '[data-nav-link]',
            '[data-mobile-link]',
            '[data-hero-cta]',
            '[data-scroll-indicator]',
            '[data-gallery-filter]',
            '[data-gallery-item]',
            '[data-statistic-number]',
            '[data-cube-control]',
            '.testimonials-prev',
            '.testimonials-next',
            '.testimonial-dot',
            '.gallery-modal-close',
            '.contact-submit',
            '.scroll-to-top',
            'input',
            'textarea',
            'select'
        ];
        
        this.textSelectors = [
            'p',
            'h1',
            'h2',
            'h3',
            'h4',
            'h5',
            'h6',
            'span',
            'li',
            'input',
            'textarea'
        ];
        
        this.init();
    }
    
    init() {
        this.createCursors();
        this.setupEventListeners();
        this.animate();
        this.hideDefaultCursor();
    }
    
    /* ============================================
       Device Detection
       ============================================ */
    
    isTouchDevice() {
        return (
            'ontouchstart' in window ||
            navigator.maxTouchPoints > 0 ||
            navigator.msMaxTouchPoints > 0
        );
    }
    
    /* ============================================
       Create Cursor Elements
       ============================================ */
    
    createCursors() {
        // Small cursor (precise dot)
        this.cursorSmall = document.createElement('div');
        this.cursorSmall.className = 'cursor-small';
        this.cursorSmall.style.cssText = `
            position: fixed;
            width: ${this.config.smallSize}px;
            height: ${this.config.smallSize}px;
            border-radius: 50%;
            background: var(--color-neon-cyan);
            pointer-events: none;
            z-index: 10000;
            mix-blend-mode: difference;
            transition: opacity 0.3s ease, transform 0.1s ease;
        `;
        
        // Large cursor (delayed ring)
        this.cursorLarge = document.createElement('div');
        this.cursorLarge.className = 'cursor-large';
        this.cursorLarge.style.cssText = `
            position: fixed;
            width: ${this.config.largeSize}px;
            height: ${this.config.largeSize}px;
            border: 2px solid var(--color-neon-cyan);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: width 0.3s ease, height 0.3s ease, border-color 0.3s ease, border-radius 0.3s ease, opacity 0.3s ease;
        `;
        
        // Append to body
        document.body.appendChild(this.cursorSmall);
        document.body.appendChild(this.cursorLarge);
        
        // Initial position (centered, invisible)
        this.updateCursorPosition(this.cursorSmall, this.cursorSmallPos.x, this.cursorSmallPos.y);
        this.updateCursorPosition(this.cursorLarge, this.cursorLargePos.x, this.cursorLargePos.y);
        
        // Hide initially
        this.cursorSmall.style.opacity = '0';
        this.cursorLarge.style.opacity = '0';
    }
    
    /* ============================================
       Hide Default Cursor
       ============================================ */
    
    hideDefaultCursor() {
        // Add global style to hide default cursor
        const style = document.createElement('style');
        style.textContent = `
            * {
                cursor: none !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    /* ============================================
       Event Listeners
       ============================================ */
    
    setupEventListeners() {
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
        });
        
        // Mouse enter document
        document.addEventListener('mouseenter', () => {
            this.showCursors();
        });
        
        // Mouse leave document
        document.addEventListener('mouseleave', () => {
            this.hideCursors();
        });
        
        // Mouse down
        document.addEventListener('mousedown', () => {
            this.handleMouseDown();
        });
        
        // Mouse up
        document.addEventListener('mouseup', () => {
            this.handleMouseUp();
        });
        
        // Detect interactive elements
        this.setupInteractiveDetection();
        
        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    handleMouseMove(e) {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
        
        // Update small cursor immediately
        this.cursorSmallPos.x = this.mouse.x;
        this.cursorSmallPos.y = this.mouse.y;
        
        // Update large cursor target (with delay)
        this.cursorLargePos.targetX = this.mouse.x;
        this.cursorLargePos.targetY = this.mouse.y;
        
        // Check element under cursor
        this.checkElementUnderCursor(e);
    }
    
    handleMouseDown() {
        this.state.isClicking = true;
        
        // Scale down large cursor
        this.cursorLarge.style.transform = `translate(-50%, -50%) scale(${this.config.clickScale})`;
    }
    
    handleMouseUp() {
        this.state.isClicking = false;
        
        // Reset large cursor scale
        if (this.state.isHovering) {
            this.cursorLarge.style.transform = `translate(-50%, -50%) scale(${this.config.hoverScale})`;
        } else if (this.state.isTextHover) {
            // Keep text cursor state
        } else {
            this.cursorLarge.style.transform = 'translate(-50%, -50%) scale(1)';
        }
    }
    
    handleResize() {
        // Check if still desktop
        const wasDesktop = this.isDesktop;
        this.isDesktop = window.innerWidth > 1024 && !this.isTouchDevice();
        
        if (wasDesktop && !this.isDesktop) {
            // Switched to mobile - remove cursors
            this.destroy();
        } else if (!wasDesktop && this.isDesktop) {
            // Switched to desktop - reinitialize
            this.init();
        }
    }
    
    /* ============================================
       Interactive Element Detection
       ============================================ */
    
    setupInteractiveDetection() {
        // Use event delegation for better performance
        document.addEventListener('mouseover', (e) => {
            this.handleElementHover(e.target, true);
        }, true);
        
        document.addEventListener('mouseout', (e) => {
            this.handleElementHover(e.target, false);
        }, true);
    }
    
    checkElementUnderCursor(e) {
        const element = document.elementFromPoint(e.clientX, e.clientY);
        if (!element) return;
        
        // Check if element or parent is interactive
        const isInteractive = this.isInteractiveElement(element);
        const isText = this.isTextElement(element);
        
        if (isInteractive && !this.state.isHovering) {
            this.handleElementHover(element, true);
        } else if (!isInteractive && this.state.isHovering) {
            this.handleElementHover(element, false);
        }
        
        if (isText && !isInteractive && !this.state.isTextHover) {
            this.handleTextHover(true);
        } else if (!isText && this.state.isTextHover) {
            this.handleTextHover(false);
        }
    }
    
    isInteractiveElement(element) {
        if (!element) return false;
        
        // Check element and parents
        let current = element;
        let depth = 0;
        const maxDepth = 5;
        
        while (current && depth < maxDepth) {
            // Check if matches any interactive selector
            for (const selector of this.interactiveSelectors) {
                if (current.matches && current.matches(selector)) {
                    return true;
                }
            }
            
            current = current.parentElement;
            depth++;
        }
        
        return false;
    }
    
    isTextElement(element) {
        if (!element) return false;
        
        // Check if element is text-selectable
        for (const selector of this.textSelectors) {
            if (element.matches && element.matches(selector)) {
                return true;
            }
        }
        
        return false;
    }
    
    handleElementHover(element, isEntering) {
        if (isEntering) {
            this.state.isHovering = true;
            this.state.currentElement = element;
            
            // Hide small cursor
            this.cursorSmall.style.opacity = '0';
            this.cursorSmall.style.transform = 'translate(-50%, -50%) scale(0)';
            
            // Enlarge large cursor
            this.cursorLarge.style.transform = `translate(-50%, -50%) scale(${this.config.hoverScale})`;
            this.cursorLarge.style.borderColor = 'var(--color-neon-pink)';
            
        } else {
            this.state.isHovering = false;
            this.state.currentElement = null;
            
            // Show small cursor
            this.cursorSmall.style.opacity = '1';
            this.cursorSmall.style.transform = 'translate(-50%, -50%) scale(1)';
            
            // Reset large cursor
            this.cursorLarge.style.transform = 'translate(-50%, -50%) scale(1)';
            this.cursorLarge.style.borderColor = 'var(--color-neon-cyan)';
        }
    }
    
    handleTextHover(isEntering) {
        if (isEntering && !this.state.isHovering) {
            this.state.isTextHover = true;
            
            // Transform large cursor to text cursor (vertical line)
            this.cursorLarge.style.width = `${this.config.textCursorWidth}px`;
            this.cursorLarge.style.height = `${this.config.textCursorHeight}px`;
            this.cursorLarge.style.borderRadius = '2px';
            this.cursorLarge.style.border = 'none';
            this.cursorLarge.style.background = 'var(--color-neon-cyan)';
            
        } else {
            this.state.isTextHover = false;
            
            // Reset large cursor to circle
            this.cursorLarge.style.width = `${this.config.largeSize}px`;
            this.cursorLarge.style.height = `${this.config.largeSize}px`;
            this.cursorLarge.style.borderRadius = '50%';
            this.cursorLarge.style.border = '2px solid var(--color-neon-cyan)';
            this.cursorLarge.style.background = 'transparent';
        }
    }
    
    /* ============================================
       Cursor Animation Loop
       ============================================ */
    
    animate() {
        if (!this.isDesktop) return;
        
        // Update small cursor position (no delay)
        this.updateCursorPosition(
            this.cursorSmall,
            this.cursorSmallPos.x,
            this.cursorSmallPos.y
        );
        
        // Update large cursor position (with delay/inertia)
        this.cursorLargePos.x += (this.cursorLargePos.targetX - this.cursorLargePos.x) * this.config.largeDelay;
        this.cursorLargePos.y += (this.cursorLargePos.targetY - this.cursorLargePos.y) * this.config.largeDelay;
        
        this.updateCursorPosition(
            this.cursorLarge,
            this.cursorLargePos.x,
            this.cursorLargePos.y
        );
        
        requestAnimationFrame(() => this.animate());
    }
    
    updateCursorPosition(element, x, y) {
        if (!element) return;
        
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
        element.style.transform = element.style.transform || 'translate(-50%, -50%)';
    }
    
    /* ============================================
       Show/Hide Cursors
       ============================================ */
    
    showCursors() {
        if (!this.cursorSmall || !this.cursorLarge) return;
        
        this.cursorSmall.style.opacity = '1';
        this.cursorLarge.style.opacity = '1';
    }
    
    hideCursors() {
        if (!this.cursorSmall || !this.cursorLarge) return;
        
        this.cursorSmall.style.opacity = '0';
        this.cursorLarge.style.opacity = '0';
    }
    
    /* ============================================
       Destroy
       ============================================ */
    
    destroy() {
        if (this.cursorSmall) {
            this.cursorSmall.remove();
            this.cursorSmall = null;
        }
        
        if (this.cursorLarge) {
            this.cursorLarge.remove();
            this.cursorLarge = null;
        }
        
        // Remove cursor hiding style
        const styles = document.querySelectorAll('style');
        styles.forEach(style => {
            if (style.textContent.includes('cursor: none')) {
                style.remove();
            }
        });
    }
}

/* ============================================
   Initialize Custom Cursor
   ============================================ */

let cursorInstance = null;

function initCustomCursor() {
    // Only initialize on desktop devices
    if (window.innerWidth > 1024 && !('ontouchstart' in window)) {
        if (!cursorInstance) {
            cursorInstance = new CustomCursor();
        }
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomCursor);
} else {
    initCustomCursor();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!cursorInstance) {
        initCustomCursor();
    }
});

// Reinitialize on window resize (desktop/mobile switch)
window.addEventListener('resize', () => {
    const isDesktop = window.innerWidth > 1024 && !('ontouchstart' in window);
    
    if (isDesktop && !cursorInstance) {
        initCustomCursor();
    } else if (!isDesktop && cursorInstance) {
        cursorInstance.destroy();
        cursorInstance = null;
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CustomCursor;
}

// Export instance getter
window.getCustomCursor = () => cursorInstance;