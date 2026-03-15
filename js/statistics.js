/* ============================================
   Statistics Section - Цифровая Вселенная
   ============================================ */

class StatisticsSection {
    constructor() {
        this.section = document.querySelector('.statistics-section');
        if (!this.section) return;
        
        this.statistics = this.section.querySelectorAll('[data-statistic-number]');
        this.gridCanvas = this.section.querySelector('.statistics-grid-canvas');
        
        this.isAnimated = false;
        this.counters = [];
        this.gridAnimation = null;
        
        this.gridConfig = {
            rows: 20,
            cols: 20,
            cellSize: 50,
            perspective: 800,
            rotationX: 60,
            pulseSpeed: 0.02,
            pulses: []
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.initializeCounters();
        
        if (this.gridCanvas) {
            this.setupGridCanvas();
            this.startGridAnimation();
        }
        
        this.setupParallax();
    }
    
    /* ============================================
       Intersection Observer
       ============================================ */
    
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.3
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isAnimated) {
                    this.isAnimated = true;
                    this.animateCounters();
                }
            });
        }, observerOptions);
        
        if (this.section) {
            observer.observe(this.section);
        }
    }
    
    /* ============================================
       Counter Initialization
       ============================================ */
    
    initializeCounters() {
        this.statistics.forEach(stat => {
            const target = stat.getAttribute('data-target');
            if (!target) return;
            
            // Parse target value
            const numericValue = parseFloat(target.replace(/[^0-9.]/g, ''));
            const suffix = target.replace(/[0-9.]/g, '');
            const hasDecimal = target.includes('.');
            
            this.counters.push({
                element: stat,
                target: numericValue,
                suffix: suffix,
                current: 0,
                hasDecimal: hasDecimal,
                duration: 2000,
                startTime: null
            });
            
            // Set initial value
            stat.textContent = '0' + suffix;
        });
    }
    
    /* ============================================
       Counter Animation
       ============================================ */
    
    animateCounters() {
        this.counters.forEach((counter, index) => {
            setTimeout(() => {
                this.animateCounter(counter);
            }, index * 100);
        });
    }
    
    animateCounter(counter) {
        counter.startTime = performance.now();
        
        const animate = (currentTime) => {
            if (!counter.startTime) {
                counter.startTime = currentTime;
            }
            
            const elapsed = currentTime - counter.startTime;
            const progress = Math.min(elapsed / counter.duration, 1);
            
            // Easing function (ease-out cubic)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            
            // Calculate current value
            counter.current = counter.target * easeOut;
            
            // Format and display
            let displayValue;
            if (counter.hasDecimal) {
                displayValue = counter.current.toFixed(1);
            } else {
                displayValue = Math.floor(counter.current);
            }
            
            counter.element.textContent = displayValue + counter.suffix;
            
            // Add glow effect during animation
            const glowIntensity = Math.sin(progress * Math.PI);
            counter.element.style.textShadow = `
                0 0 ${20 * glowIntensity}px currentColor,
                0 0 ${40 * glowIntensity}px currentColor
            `;
            
            // Continue animation
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                // Final value
                counter.element.textContent = counter.target + counter.suffix;
                
                // Pulse effect on completion
                this.pulseCounter(counter.element);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    pulseCounter(element) {
        element.style.animation = 'statisticPulse 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        setTimeout(() => {
            element.style.animation = '';
        }, 600);
    }
    
    /* ============================================
       Grid Canvas Setup
       ============================================ */
    
    setupGridCanvas() {
        const ctx = this.gridCanvas.getContext('2d');
        
        // Set canvas size
        this.gridCanvas.width = this.gridCanvas.offsetWidth;
        this.gridCanvas.height = this.gridCanvas.offsetHeight;
        
        // Handle resize
        window.addEventListener('resize', () => {
            this.gridCanvas.width = this.gridCanvas.offsetWidth;
            this.gridCanvas.height = this.gridCanvas.offsetHeight;
        });
        
        // Create initial pulses
        this.createRandomPulse();
        setInterval(() => {
            this.createRandomPulse();
        }, 2000);
    }
    
    /* ============================================
       Grid Animation
       ============================================ */
    
    startGridAnimation() {
        const ctx = this.gridCanvas.getContext('2d');
        let time = 0;
        
        const animate = () => {
            if (!this.gridCanvas) return;
            
            ctx.clearRect(0, 0, this.gridCanvas.width, this.gridCanvas.height);
            
            time += this.gridConfig.pulseSpeed;
            
            // Draw grid with perspective
            this.drawPerspectiveGrid(ctx, time);
            
            // Draw pulses
            this.updateAndDrawPulses(ctx);
            
            this.gridAnimation = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    drawPerspectiveGrid(ctx, time) {
        const { rows, cols, cellSize, perspective, rotationX } = this.gridConfig;
        const centerX = this.gridCanvas.width / 2;
        const centerY = this.gridCanvas.height / 2;
        
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
        ctx.lineWidth = 1;
        
        // Draw horizontal lines
        for (let i = 0; i <= rows; i++) {
            const y = (i - rows / 2) * cellSize;
            const z = 0;
            
            ctx.beginPath();
            
            for (let j = 0; j <= cols; j++) {
                const x = (j - cols / 2) * cellSize;
                
                // Apply 3D perspective transformation
                const point = this.project3D(x, y, z, centerX, centerY, perspective, rotationX, time);
                
                if (j === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }
            }
            
            // Fade lines based on distance
            const alpha = 0.3 - (Math.abs(i - rows / 2) / rows) * 0.2;
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.stroke();
        }
        
        // Draw vertical lines
        for (let j = 0; j <= cols; j++) {
            const x = (j - cols / 2) * cellSize;
            const z = 0;
            
            ctx.beginPath();
            
            for (let i = 0; i <= rows; i++) {
                const y = (i - rows / 2) * cellSize;
                
                // Apply 3D perspective transformation
                const point = this.project3D(x, y, z, centerX, centerY, perspective, rotationX, time);
                
                if (i === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }
            }
            
            // Fade lines based on distance
            const alpha = 0.3 - (Math.abs(j - cols / 2) / cols) * 0.2;
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.stroke();
        }
    }
    
    project3D(x, y, z, centerX, centerY, perspective, rotationX, time) {
        // Apply rotation
        const radX = (rotationX * Math.PI) / 180;
        const cosX = Math.cos(radX);
        const sinX = Math.sin(radX);
        
        const y1 = y * cosX - z * sinX;
        const z1 = y * sinX + z * cosX;
        
        // Add wave effect
        const wave = Math.sin(x * 0.02 + time) * 10;
        const finalY = y1 + wave;
        
        // Apply perspective
        const scale = perspective / (perspective + z1);
        
        return {
            x: centerX + x * scale,
            y: centerY + finalY * scale
        };
    }
    
    /* ============================================
       Pulse System
       ============================================ */
    
    createRandomPulse() {
        const { rows, cols } = this.gridConfig;
        
        // Random starting position
        const startRow = Math.floor(Math.random() * rows);
        const startCol = Math.floor(Math.random() * cols);
        
        // Random direction (horizontal or vertical)
        const isHorizontal = Math.random() > 0.5;
        
        this.gridConfig.pulses.push({
            row: startRow,
            col: startCol,
            isHorizontal: isHorizontal,
            progress: 0,
            speed: 0.02 + Math.random() * 0.03,
            color: this.getRandomNeonColor(),
            intensity: 1
        });
    }
    
    updateAndDrawPulses(ctx) {
        const { rows, cols, cellSize, perspective, rotationX } = this.gridConfig;
        const centerX = this.gridCanvas.width / 2;
        const centerY = this.gridCanvas.height / 2;
        
        // Update and draw each pulse
        for (let i = this.gridConfig.pulses.length - 1; i >= 0; i--) {
            const pulse = this.gridConfig.pulses[i];
            
            // Update progress
            pulse.progress += pulse.speed;
            pulse.intensity = 1 - pulse.progress;
            
            // Remove completed pulses
            if (pulse.progress >= 1) {
                this.gridConfig.pulses.splice(i, 1);
                continue;
            }
            
            // Draw pulse
            ctx.strokeStyle = `rgba(${pulse.color.r}, ${pulse.color.g}, ${pulse.color.b}, ${pulse.intensity})`;
            ctx.lineWidth = 3;
            ctx.shadowBlur = 20;
            ctx.shadowColor = `rgba(${pulse.color.r}, ${pulse.color.g}, ${pulse.color.b}, ${pulse.intensity})`;
            
            ctx.beginPath();
            
            if (pulse.isHorizontal) {
                // Horizontal pulse
                const y = (pulse.row - rows / 2) * cellSize;
                const z = 0;
                
                for (let j = 0; j <= cols; j++) {
                    const x = (j - cols / 2) * cellSize;
                    const point = this.project3D(x, y, z, centerX, centerY, perspective, rotationX, 0);
                    
                    if (j === 0) {
                        ctx.moveTo(point.x, point.y);
                    } else {
                        ctx.lineTo(point.x, point.y);
                    }
                }
            } else {
                // Vertical pulse
                const x = (pulse.col - cols / 2) * cellSize;
                const z = 0;
                
                for (let i = 0; i <= rows; i++) {
                    const y = (i - rows / 2) * cellSize;
                    const point = this.project3D(x, y, z, centerX, centerY, perspective, rotationX, 0);
                    
                    if (i === 0) {
                        ctx.moveTo(point.x, point.y);
                    } else {
                        ctx.lineTo(point.x, point.y);
                    }
                }
            }
            
            ctx.stroke();
            ctx.shadowBlur = 0;
        }
    }
    
    getRandomNeonColor() {
        const colors = [
            { r: 0, g: 212, b: 255 },    // Blue
            { r: 0, g: 255, b: 245 },    // Cyan
            { r: 181, g: 55, b: 255 },   // Purple
            { r: 255, g: 0, b: 110 },    // Pink
            { r: 0, g: 255, b: 136 },    // Green
            { r: 255, g: 215, b: 0 }     // Gold
        ];
        
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    /* ============================================
       Parallax Effect
       ============================================ */
    
    setupParallax() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.handleParallax();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }
    
    handleParallax() {
        if (!this.section || !this.gridCanvas) return;
        
        const rect = this.section.getBoundingClientRect();
        const scrollProgress = -rect.top / (rect.height + window.innerHeight);
        
        // Only apply parallax when section is in view
        if (scrollProgress >= 0 && scrollProgress <= 1) {
            // Move grid slower than scroll (parallax effect)
            const parallaxOffset = scrollProgress * 100;
            this.gridCanvas.style.transform = `translateY(${parallaxOffset}px)`;
            
            // Adjust grid rotation based on scroll
            this.gridConfig.rotationX = 60 + scrollProgress * 10;
        }
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    reset() {
        this.isAnimated = false;
        
        this.counters.forEach(counter => {
            counter.current = 0;
            counter.startTime = null;
            counter.element.textContent = '0' + counter.suffix;
            counter.element.style.textShadow = '';
        });
    }
    
    destroy() {
        if (this.gridAnimation) {
            cancelAnimationFrame(this.gridAnimation);
        }
    }
}

/* ============================================
   Initialize Statistics Section
   ============================================ */

let statisticsInstance = null;

function initStatistics() {
    if (statisticsInstance) return statisticsInstance;
    statisticsInstance = new StatisticsSection();
    return statisticsInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStatistics);
} else {
    initStatistics();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!statisticsInstance) {
        initStatistics();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StatisticsSection;
}

// Export instance getter
window.getStatistics = () => statisticsInstance;