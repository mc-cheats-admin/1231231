/* ============================================
   Theme Switcher - Цифровая Вселенная
   ============================================ */

class ThemeSwitcher {
    constructor() {
        this.themeToggle = document.querySelector('[data-theme-toggle]');
        this.themeIcon = document.querySelector('[data-theme-icon]');
        
        this.currentTheme = 'dark';
        this.isTransitioning = false;
        
        this.themes = {
            dark: {
                '--color-bg-primary': '#0a0a0f',
                '--color-bg-secondary': '#13131a',
                '--color-bg-tertiary': '#1a1a24',
                '--color-text-primary': '#ffffff',
                '--color-text-secondary': '#b8b8c8',
                '--color-text-tertiary': '#8888a0',
                '--color-neon-blue': '#00d4ff',
                '--color-neon-cyan': '#00fff5',
                '--color-neon-purple': '#b537ff',
                '--color-neon-pink': '#ff006e',
                '--color-neon-green': '#00ff88',
                '--color-neon-gold': '#ffd700',
                '--color-neon-orange': '#ff6b35',
                '--color-glass-bg': 'rgba(26, 26, 36, 0.7)',
                '--color-glass-border': 'rgba(255, 255, 255, 0.1)',
                '--color-shadow': 'rgba(0, 0, 0, 0.5)',
                '--color-overlay': 'rgba(0, 0, 0, 0.8)'
            },
            light: {
                '--color-bg-primary': '#f5f5f7',
                '--color-bg-secondary': '#ffffff',
                '--color-bg-tertiary': '#e8e8ed',
                '--color-text-primary': '#1a1a24',
                '--color-text-secondary': '#4a4a5a',
                '--color-text-tertiary': '#6a6a7a',
                '--color-neon-blue': '#0099cc',
                '--color-neon-cyan': '#00ccbb',
                '--color-neon-purple': '#8833cc',
                '--color-neon-pink': '#cc0055',
                '--color-neon-green': '#00cc66',
                '--color-neon-gold': '#cc9900',
                '--color-neon-orange': '#cc5522',
                '--color-glass-bg': 'rgba(255, 255, 255, 0.7)',
                '--color-glass-border': 'rgba(0, 0, 0, 0.1)',
                '--color-shadow': 'rgba(0, 0, 0, 0.1)',
                '--color-overlay': 'rgba(255, 255, 255, 0.9)'
            }
        };
        
        this.init();
    }
    
    init() {
        // Load saved theme
        this.loadTheme();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize icon
        this.updateIcon();
    }
    
    /* ============================================
       Event Listeners
       ============================================ */
    
    setupEventListeners() {
        if (!this.themeToggle) return;
        
        this.themeToggle.addEventListener('click', (e) => {
            this.toggleTheme(e);
        });
        
        // Keyboard support
        this.themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggleTheme(e);
            }
        });
    }
    
    /* ============================================
       Theme Toggle
       ============================================ */
    
    toggleTheme(event) {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        // Get click position
        const rect = this.themeToggle.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Toggle theme
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        
        // Create circular mask transition
        this.createCircularTransition(x, y);
        
        // Update icon
        this.updateIcon();
        
        // Save theme
        this.saveTheme();
        
        // Update particles color scheme
        this.updateParticlesTheme();
        
        // Transition complete
        setTimeout(() => {
            this.isTransitioning = false;
        }, 1500);
    }
    
    /* ============================================
       Circular Mask Transition
       ============================================ */
    
    createCircularTransition(x, y) {
        // Create overlay element
        const overlay = document.createElement('div');
        overlay.className = 'theme-transition-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 99999;
            background: ${this.currentTheme === 'light' ? '#f5f5f7' : '#0a0a0f'};
        `;
        
        // Calculate maximum radius to cover entire screen
        const maxRadius = Math.sqrt(
            Math.pow(Math.max(x, window.innerWidth - x), 2) +
            Math.pow(Math.max(y, window.innerHeight - y), 2)
        );
        
        // Create circular clip path
        overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
        overlay.style.transition = 'clip-path 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        document.body.appendChild(overlay);
        
        // Trigger transition
        requestAnimationFrame(() => {
            // Apply new theme colors immediately
            this.applyTheme();
            
            // Expand circle
            requestAnimationFrame(() => {
                overlay.style.clipPath = `circle(${maxRadius}px at ${x}px ${y}px)`;
            });
        });
        
        // Remove overlay after transition
        setTimeout(() => {
            overlay.remove();
        }, 1500);
    }
    
    /* ============================================
       Apply Theme
       ============================================ */
    
    applyTheme() {
        const theme = this.themes[this.currentTheme];
        const root = document.documentElement;
        
        // Apply CSS variables
        Object.keys(theme).forEach(property => {
            root.style.setProperty(property, theme[property]);
        });
        
        // Update body class
        document.body.classList.remove('theme-dark', 'theme-light');
        document.body.classList.add(`theme-${this.currentTheme}`);
        
        // Update meta theme-color
        this.updateMetaThemeColor();
    }
    
    /* ============================================
       Icon Update
       ============================================ */
    
    updateIcon() {
        if (!this.themeIcon) return;
        
        // SVG morph animation
        const isDark = this.currentTheme === 'dark';
        
        // Moon icon (dark theme)
        const moonPath = 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z';
        
        // Sun icon (light theme)
        const sunPath = 'M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41';
        
        // Get SVG path element
        const path = this.themeIcon.querySelector('path');
        if (!path) return;
        
        // Animate path
        path.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        // Rotate icon during transition
        this.themeIcon.style.transform = 'rotate(180deg)';
        
        setTimeout(() => {
            path.setAttribute('d', isDark ? moonPath : sunPath);
            
            // Reset rotation
            setTimeout(() => {
                this.themeIcon.style.transform = 'rotate(0deg)';
            }, 50);
        }, 150);
        
        // Update aria-label
        this.themeToggle.setAttribute(
            'aria-label',
            isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
        );
    }
    
    /* ============================================
       Particles Theme Update
       ============================================ */
    
    updateParticlesTheme() {
        // Dispatch custom event for particles system
        window.dispatchEvent(new CustomEvent('themeChanged', {
            detail: {
                theme: this.currentTheme,
                colors: this.themes[this.currentTheme]
            }
        }));
    }
    
    /* ============================================
       Meta Theme Color
       ============================================ */
    
    updateMetaThemeColor() {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        const bgColor = this.themes[this.currentTheme]['--color-bg-primary'];
        metaThemeColor.content = bgColor;
    }
    
    /* ============================================
       Local Storage
       ============================================ */
    
    saveTheme() {
        try {
            localStorage.setItem('digitalUniverseTheme', this.currentTheme);
        } catch (e) {
            console.warn('Could not save theme to localStorage:', e);
        }
    }
    
    loadTheme() {
        try {
            const savedTheme = localStorage.getItem('digitalUniverseTheme');
            
            if (savedTheme && (savedTheme === 'dark' || savedTheme === 'light')) {
                this.currentTheme = savedTheme;
            } else {
                // Check system preference
                this.currentTheme = this.getSystemTheme();
            }
            
            // Apply theme immediately
            this.applyTheme();
            
        } catch (e) {
            console.warn('Could not load theme from localStorage:', e);
            this.currentTheme = 'dark';
            this.applyTheme();
        }
    }
    
    /* ============================================
       System Theme Detection
       ============================================ */
    
    getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }
        return 'dark';
    }
    
    /* ============================================
       System Theme Change Listener
       ============================================ */
    
    setupSystemThemeListener() {
        if (!window.matchMedia) return;
        
        const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
        
        mediaQuery.addEventListener('change', (e) => {
            // Only auto-switch if user hasn't manually set a theme
            const savedTheme = localStorage.getItem('digitalUniverseTheme');
            
            if (!savedTheme) {
                this.currentTheme = e.matches ? 'light' : 'dark';
                this.applyTheme();
                this.updateIcon();
                this.updateParticlesTheme();
            }
        });
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    setTheme(theme) {
        if (theme !== 'dark' && theme !== 'light') return;
        if (theme === this.currentTheme) return;
        
        this.currentTheme = theme;
        this.applyTheme();
        this.updateIcon();
        this.saveTheme();
        this.updateParticlesTheme();
    }
    
    getTheme() {
        return this.currentTheme;
    }
    
    isDark() {
        return this.currentTheme === 'dark';
    }
    
    isLight() {
        return this.currentTheme === 'light';
    }
}

/* ============================================
   Initialize Theme Switcher
   ============================================ */

let themeSwitcherInstance = null;

function initThemeSwitcher() {
    if (themeSwitcherInstance) return themeSwitcherInstance;
    themeSwitcherInstance = new ThemeSwitcher();
    return themeSwitcherInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeSwitcher);
} else {
    initThemeSwitcher();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!themeSwitcherInstance) {
        initThemeSwitcher();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeSwitcher;
}

// Export instance getter
window.getThemeSwitcher = () => themeSwitcherInstance;

/* ============================================
   Particles System Theme Integration
   ============================================ */

// Listen for theme changes and update particles
window.addEventListener('themeChanged', (e) => {
    const particlesSystem = window.particlesSystem;
    if (!particlesSystem) return;
    
    const theme = e.detail.theme;
    const colors = e.detail.colors;
    
    // Update particle colors based on theme
    if (theme === 'light') {
        // Light theme - use darker, more saturated colors for visibility
        particlesSystem.config.colors = {
            hero: { r: 0, g: 153, b: 204 },
            capabilities: { r: 136, g: 51, b: 204 },
            technologies: { r: 0, g: 204, b: 102 },
            gallery: { r: 0, g: 204, b: 187 },
            statistics: { r: 204, g: 85, b: 34 },
            timeline: { r: 204, g: 0, b: 85 },
            testimonials: { r: 204, g: 153, b: 0 },
            cube: { r: 0, g: 153, b: 204 },
            contact: { r: 136, g: 51, b: 204 }
        };
    } else {
        // Dark theme - use brighter neon colors
        particlesSystem.config.colors = {
            hero: { r: 0, g: 212, b: 255 },
            capabilities: { r: 181, g: 55, b: 255 },
            technologies: { r: 0, g: 255, b: 136 },
            gallery: { r: 0, g: 255, b: 245 },
            statistics: { r: 255, g: 107, b: 53 },
            timeline: { r: 255, g: 0, b: 110 },
            testimonials: { r: 255, g: 215, b: 0 },
            cube: { r: 0, g: 212, b: 255 },
            contact: { r: 181, g: 55, b: 255 }
        };
    }
    
    // Update current and target colors
    const currentSection = particlesSystem.currentSection || 'hero';
    particlesSystem.config.targetColor = particlesSystem.config.colors[currentSection];
});