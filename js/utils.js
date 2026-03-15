/* ============================================
   Utility Functions - Цифровая Вселенная
   ============================================ */

/* ============================================
   DOM Utilities
   ============================================ */

const DOMUtils = {
    /**
     * Query selector with error handling
     */
    qs(selector, parent = document) {
        try {
            return parent.querySelector(selector);
        } catch (e) {
            console.warn(`Invalid selector: ${selector}`, e);
            return null;
        }
    },

    /**
     * Query selector all with error handling
     */
    qsa(selector, parent = document) {
        try {
            return Array.from(parent.querySelectorAll(selector));
        } catch (e) {
            console.warn(`Invalid selector: ${selector}`, e);
            return [];
        }
    },

    /**
     * Create element with attributes and children
     */
    createElement(tag, attributes = {}, children = []) {
        const element = document.createElement(tag);

        Object.keys(attributes).forEach(key => {
            if (key === 'className') {
                element.className = attributes[key];
            } else if (key === 'dataset') {
                Object.keys(attributes[key]).forEach(dataKey => {
                    element.dataset[dataKey] = attributes[key][dataKey];
                });
            } else if (key === 'style') {
                Object.assign(element.style, attributes[key]);
            } else if (key.startsWith('on')) {
                const eventName = key.substring(2).toLowerCase();
                element.addEventListener(eventName, attributes[key]);
            } else {
                element.setAttribute(key, attributes[key]);
            }
        });

        children.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else if (child instanceof Node) {
                element.appendChild(child);
            }
        });

        return element;
    },

    /**
     * Check if element is in viewport
     */
    isInViewport(element, offset = 0) {
        if (!element) return false;

        const rect = element.getBoundingClientRect();
        return (
            rect.top >= -offset &&
            rect.left >= -offset &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth) + offset
        );
    },

    /**
     * Get element offset from top of document
     */
    getOffset(element) {
        if (!element) return { top: 0, left: 0 };

        const rect = element.getBoundingClientRect();
        const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        return {
            top: rect.top + scrollTop,
            left: rect.left + scrollLeft
        };
    },

    /**
     * Wait for element to exist in DOM
     */
    waitForElement(selector, timeout = 5000) {
        return new Promise((resolve, reject) => {
            const element = this.qs(selector);
            if (element) {
                resolve(element);
                return;
            }

            const observer = new MutationObserver(() => {
                const element = this.qs(selector);
                if (element) {
                    observer.disconnect();
                    resolve(element);
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });

            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Element ${selector} not found within ${timeout}ms`));
            }, timeout);
        });
    }
};

/* ============================================
   Animation Utilities
   ============================================ */

const AnimationUtils = {
    /**
     * Easing functions
     */
    easing: {
        linear: t => t,
        easeInQuad: t => t * t,
        easeOutQuad: t => t * (2 - t),
        easeInOutQuad: t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
        easeInCubic: t => t * t * t,
        easeOutCubic: t => (--t) * t * t + 1,
        easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
        easeInQuart: t => t * t * t * t,
        easeOutQuart: t => 1 - (--t) * t * t * t,
        easeInOutQuart: t => t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t,
        easeInQuint: t => t * t * t * t * t,
        easeOutQuint: t => 1 + (--t) * t * t * t * t,
        easeInOutQuint: t => t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * (--t) * t * t * t * t
    },

    /**
     * Animate value from start to end
     */
    animate(from, to, duration, callback, easingFunc = 'easeOutCubic') {
        const startTime = performance.now();
        const easing = this.easing[easingFunc] || this.easing.linear;

        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easing(progress);
            const value = from + (to - from) * easedProgress;

            callback(value, progress);

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    },

    /**
     * Smooth scroll to element or position
     */
    smoothScroll(target, duration = 800, offset = 0) {
        const targetY = typeof target === 'number' 
            ? target 
            : DOMUtils.getOffset(target).top - offset;

        const startY = window.pageYOffset;
        const distance = targetY - startY;

        this.animate(startY, targetY, duration, (value) => {
            window.scrollTo(0, value);
        }, 'easeInOutCubic');
    },

    /**
     * Debounce function
     */
    debounce(func, wait = 250) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Throttle function
     */
    throttle(func, limit = 250) {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func(...args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Request animation frame with fallback
     */
    raf(callback) {
        return (window.requestAnimationFrame ||
                window.webkitRequestAnimationFrame ||
                window.mozRequestAnimationFrame ||
                function(callback) { setTimeout(callback, 1000 / 60); })(callback);
    },

    /**
     * Cancel animation frame with fallback
     */
    caf(id) {
        return (window.cancelAnimationFrame ||
                window.webkitCancelAnimationFrame ||
                window.mozCancelAnimationFrame ||
                function(id) { clearTimeout(id); })(id);
    }
};

/* ============================================
   Math Utilities
   ============================================ */

const MathUtils = {
    /**
     * Clamp value between min and max
     */
    clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    },

    /**
     * Linear interpolation
     */
    lerp(start, end, t) {
        return start + (end - start) * t;
    },

    /**
     * Map value from one range to another
     */
    map(value, inMin, inMax, outMin, outMax) {
        return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
    },

    /**
     * Random number between min and max
     */
    random(min, max) {
        return Math.random() * (max - min) + min;
    },

    /**
     * Random integer between min and max (inclusive)
     */
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    /**
     * Distance between two points
     */
    distance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    },

    /**
     * Angle between two points (in radians)
     */
    angle(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    },

    /**
     * Convert degrees to radians
     */
    degToRad(degrees) {
        return degrees * (Math.PI / 180);
    },

    /**
     * Convert radians to degrees
     */
    radToDeg(radians) {
        return radians * (180 / Math.PI);
    },

    /**
     * Normalize angle to 0-360 range
     */
    normalizeAngle(angle) {
        angle = angle % 360;
        if (angle < 0) angle += 360;
        return angle;
    },

    /**
     * Check if number is in range
     */
    inRange(value, min, max) {
        return value >= min && value <= max;
    }
};

/* ============================================
   Color Utilities
   ============================================ */

const ColorUtils = {
    /**
     * Convert hex to RGB
     */
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },

    /**
     * Convert RGB to hex
     */
    rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    },

    /**
     * Interpolate between two colors
     */
    lerpColor(color1, color2, t) {
        const r = Math.round(MathUtils.lerp(color1.r, color2.r, t));
        const g = Math.round(MathUtils.lerp(color1.g, color2.g, t));
        const b = Math.round(MathUtils.lerp(color1.b, color2.b, t));
        return { r, g, b };
    },

    /**
     * Get random neon color
     */
    getRandomNeonColor() {
        const colors = [
            { r: 0, g: 212, b: 255 },    // Blue
            { r: 0, g: 255, b: 245 },    // Cyan
            { r: 181, g: 55, b: 255 },   // Purple
            { r: 255, g: 0, b: 110 },    // Pink
            { r: 0, g: 255, b: 136 },    // Green
            { r: 255, g: 215, b: 0 },    // Gold
            { r: 255, g: 107, b: 53 }    // Orange
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    },

    /**
     * Convert RGB to CSS string
     */
    rgbToString(color, alpha = 1) {
        if (alpha < 1) {
            return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
        }
        return `rgb(${color.r}, ${color.g}, ${color.b})`;
    }
};

/* ============================================
   String Utilities
   ============================================ */

const StringUtils = {
    /**
     * Generate random string
     */
    randomString(length = 10, chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789') {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    },

    /**
     * Truncate string with ellipsis
     */
    truncate(str, length = 100, ending = '...') {
        if (str.length <= length) return str;
        return str.substring(0, length - ending.length) + ending;
    },

    /**
     * Capitalize first letter
     */
    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    /**
     * Convert to kebab-case
     */
    toKebabCase(str) {
        return str
            .replace(/([a-z])([A-Z])/g, '$1-$2')
            .replace(/[\s_]+/g, '-')
            .toLowerCase();
    },

    /**
     * Convert to camelCase
     */
    toCamelCase(str) {
        return str
            .replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '');
    },

    /**
     * Escape HTML
     */
    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    /**
     * Strip HTML tags
     */
    stripHtml(str) {
        const div = document.createElement('div');
        div.innerHTML = str;
        return div.textContent || div.innerText || '';
    }
};

/* ============================================
   Storage Utilities
   ============================================ */

const StorageUtils = {
    /**
     * Set item in localStorage with error handling
     */
    setItem(key, value) {
        try {
            const serialized = JSON.stringify(value);
            localStorage.setItem(key, serialized);
            return true;
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
            return false;
        }
    },

    /**
     * Get item from localStorage with error handling
     */
    getItem(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.warn('Could not read from localStorage:', e);
            return defaultValue;
        }
    },

    /**
     * Remove item from localStorage
     */
    removeItem(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.warn('Could not remove from localStorage:', e);
            return false;
        }
    },

    /**
     * Clear all localStorage
     */
    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.warn('Could not clear localStorage:', e);
            return false;
        }
    },

    /**
     * Check if localStorage is available
     */
    isAvailable() {
        try {
            const test = '__localStorage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    }
};

/* ============================================
   Device Detection Utilities
   ============================================ */

const DeviceUtils = {
    /**
     * Check if mobile device
     */
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },

    /**
     * Check if tablet
     */
    isTablet() {
        return /(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(navigator.userAgent);
    },

    /**
     * Check if desktop
     */
    isDesktop() {
        return !this.isMobile() && !this.isTablet();
    },

    /**
     * Check if touch device
     */
    isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },

    /**
     * Get viewport size
     */
    getViewportSize() {
        return {
            width: window.innerWidth || document.documentElement.clientWidth,
            height: window.innerHeight || document.documentElement.clientHeight
        };
    },

    /**
     * Check if in portrait mode
     */
    isPortrait() {
        const viewport = this.getViewportSize();
        return viewport.height > viewport.width;
    },

    /**
     * Check if in landscape mode
     */
    isLandscape() {
        return !this.isPortrait();
    },

    /**
     * Get device pixel ratio
     */
    getPixelRatio() {
        return window.devicePixelRatio || 1;
    }
};

/* ============================================
   Performance Utilities
   ============================================ */

const PerformanceUtils = {
    /**
     * Measure execution time
     */
    measure(name, func) {
        const start = performance.now();
        const result = func();
        const end = performance.now();
        console.log(`${name} took ${(end - start).toFixed(2)}ms`);
        return result;
    },

    /**
     * Check if reduced motion is preferred
     */
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /**
     * Check if page is visible
     */
    isPageVisible() {
        return !document.hidden;
    },

    /**
     * Wait for idle callback
     */
    whenIdle(callback, options = {}) {
        if ('requestIdleCallback' in window) {
            return requestIdleCallback(callback, options);
        } else {
            return setTimeout(callback, 1);
        }
    },

    /**
     * Cancel idle callback
     */
    cancelIdle(id) {
        if ('cancelIdleCallback' in window) {
            cancelIdleCallback(id);
        } else {
            clearTimeout(id);
        }
    }
};

/* ============================================
   Validation Utilities
   ============================================ */

const ValidationUtils = {
    /**
     * Validate email
     */
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    /**
     * Validate phone number (basic)
     */
    isValidPhone(phone) {
        const re = /^[\d\s\-\+\(\)]+$/;
        return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
    },

    /**
     * Validate URL
     */
    isValidUrl(url) {
        try {
            new URL(url);
            return true;
        } catch (e) {
            return false;
        }
    },

    /**
     * Check if string is empty or whitespace
     */
    isEmpty(str) {
        return !str || str.trim().length === 0;
    },

    /**
     * Check if value is numeric
     */
    isNumeric(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    }
};

/* ============================================
   Export Utilities
   ============================================ */

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        DOMUtils,
        AnimationUtils,
        MathUtils,
        ColorUtils,
        StringUtils,
        StorageUtils,
        DeviceUtils,
        PerformanceUtils,
        ValidationUtils
    };
}

// Export to window for global usage
window.Utils = {
    DOM: DOMUtils,
    Animation: AnimationUtils,
    Math: MathUtils,
    Color: ColorUtils,
    String: StringUtils,
    Storage: StorageUtils,
    Device: DeviceUtils,
    Performance: PerformanceUtils,
    Validation: ValidationUtils
};

/* ============================================
   Initialize Utilities
   ============================================ */

console.log('✓ Utilities loaded');