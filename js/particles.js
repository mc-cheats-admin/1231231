/* ============================================
   Particles System - Цифровая Вселенная
   ============================================ */

class ParticlesSystem {
    constructor() {
        this.canvas = document.querySelector('[data-particles-canvas]');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = {
            x: null,
            y: null,
            radius: 150
        };
        
        this.config = {
            particleCount: 200,
            particleSize: { min: 1, max: 3 },
            particleSpeed: 0.5,
            connectionDistance: 150,
            mouseRepelDistance: 150,
            mouseRepelForce: 2,
            colors: {
                hero: { r: 0, g: 212, b: 255 },           // Blue
                capabilities: { r: 181, g: 55, b: 255 },  // Purple
                technologies: { r: 0, g: 255, b: 136 },   // Green
                gallery: { r: 0, g: 255, b: 245 },        // Cyan
                statistics: { r: 255, g: 107, b: 53 },    // Orange
                timeline: { r: 255, g: 0, b: 110 },       // Pink
                testimonials: { r: 255, g: 215, b: 0 },   // Gold
                cube: { r: 0, g: 212, b: 255 },           // Blue
                contact: { r: 181, g: 55, b: 255 }        // Purple
            },
            currentColor: { r: 0, g: 212, b: 255 },
            targetColor: { r: 0, g: 212, b: 255 },
            colorTransitionSpeed: 0.05
        };
        
        this.pulseWaves = [];
        this.isActive = true;
        this.currentSection = 'hero';
        
        this.init();
    }
    
    init() {
        this.setupCanvas();
        this.createParticles();
        this.setupEventListeners();
        this.animate();
        
        // Wait for preloader to complete
        window.addEventListener('preloaderComplete', () => {
            this.isActive = true;
        });
    }
    
    setupCanvas() {
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = document.documentElement.scrollHeight;
        
        // Recreate particles on resize
        if (this.particles.length > 0) {
            this.createParticles();
        }
    }
    
    createParticles() {
        this.particles = [];
        
        for (let i = 0; i < this.config.particleCount; i++) {
            this.particles.push(new Particle(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height,
                this.config.particleSize.min + Math.random() * (this.config.particleSize.max - this.config.particleSize.min),
                (Math.random() - 0.5) * this.config.particleSpeed,
                (Math.random() - 0.5) * this.config.particleSpeed,
                this.config.currentColor
            ));
        }
    }
    
    setupEventListeners() {
        // Mouse move
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY + window.scrollY;
        });
        
        // Mouse leave
        window.addEventListener('mouseout', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
        
        // Click - create pulse wave
        window.addEventListener('click', (e) => {
            this.createPulseWave(e.clientX, e.clientY + window.scrollY);
        });
        
        // Scroll - update section color
        window.addEventListener('scroll', () => {
            this.updateSectionColor();
        });
        
        // Visibility change - pause when tab is inactive
        document.addEventListener('visibilitychange', () => {
            this.isActive = !document.hidden;
        });
    }
    
    updateSectionColor() {
        const sections = document.querySelectorAll('[data-section]');
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        let newSection = 'hero';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                newSection = section.getAttribute('data-section');
            }
        });
        
        if (newSection !== this.currentSection) {
            this.currentSection = newSection;
            this.config.targetColor = this.config.colors[newSection] || this.config.colors.hero;
        }
    }
    
    interpolateColor() {
        const current = this.config.currentColor;
        const target = this.config.targetColor;
        const speed = this.config.colorTransitionSpeed;
        
        current.r += (target.r - current.r) * speed;
        current.g += (target.g - current.g) * speed;
        current.b += (target.b - current.b) * speed;
    }
    
    createPulseWave(x, y) {
        this.pulseWaves.push(new PulseWave(x, y, this.config.currentColor));
    }
    
    animate() {
        if (!this.isActive) {
            requestAnimationFrame(() => this.animate());
            return;
        }
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Interpolate color
        this.interpolateColor();
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.update(
                this.canvas.width,
                this.canvas.height,
                this.mouse,
                this.config.mouseRepelDistance,
                this.config.mouseRepelForce,
                this.config.currentColor
            );
            particle.draw(this.ctx);
        });
        
        // Draw connections
        this.drawConnections();
        
        // Update and draw pulse waves
        this.updatePulseWaves();
        
        requestAnimationFrame(() => this.animate());
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.config.connectionDistance) {
                    const opacity = 1 - (distance / this.config.connectionDistance);
                    const color = this.config.currentColor;
                    
                    this.ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity * 0.3})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    updatePulseWaves() {
        for (let i = this.pulseWaves.length - 1; i >= 0; i--) {
            const wave = this.pulseWaves[i];
            wave.update();
            wave.draw(this.ctx);
            
            // Check particles in wave radius
            this.particles.forEach(particle => {
                const dx = particle.x - wave.x;
                const dy = particle.y - wave.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < wave.radius && distance > wave.radius - wave.thickness) {
                    particle.pulse();
                }
            });
            
            // Remove completed waves
            if (wave.opacity <= 0) {
                this.pulseWaves.splice(i, 1);
            }
        }
    }
}

/* ============================================
   Particle Class
   ============================================ */

class Particle {
    constructor(x, y, size, vx, vy, color) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.baseSize = size;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.pulseSize = 1;
        this.pulsing = false;
    }
    
    update(canvasWidth, canvasHeight, mouse, mouseRepelDistance, mouseRepelForce, currentColor) {
        // Update color
        this.color = currentColor;
        
        // Mouse repel effect
        if (mouse.x !== null && mouse.y !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < mouseRepelDistance) {
                const force = (mouseRepelDistance - distance) / mouseRepelDistance;
                const angle = Math.atan2(dy, dx);
                this.vx += Math.cos(angle) * force * mouseRepelForce;
                this.vy += Math.sin(angle) * force * mouseRepelForce;
            }
        }
        
        // Apply velocity
        this.x += this.vx;
        this.y += this.vy;
        
        // Damping
        this.vx *= 0.98;
        this.vy *= 0.98;
        
        // Boundary check with wrapping
        if (this.x < 0) this.x = canvasWidth;
        if (this.x > canvasWidth) this.x = 0;
        if (this.y < 0) this.y = canvasHeight;
        if (this.y > canvasHeight) this.y = 0;
        
        // Update pulse
        if (this.pulsing) {
            this.pulseSize += 0.1;
            if (this.pulseSize >= 2) {
                this.pulsing = false;
                this.pulseSize = 1;
            }
        } else if (this.pulseSize > 1) {
            this.pulseSize -= 0.05;
            if (this.pulseSize < 1) this.pulseSize = 1;
        }
    }
    
    draw(ctx) {
        const size = this.baseSize * this.pulseSize;
        const color = this.color;
        
        // Outer glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, size * 3);
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, ${this.opacity * 0.8})`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${this.opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, size * 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Core
        ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    pulse() {
        this.pulsing = true;
        this.pulseSize = 1;
    }
}

/* ============================================
   Pulse Wave Class
   ============================================ */

class PulseWave {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.radius = 0;
        this.maxRadius = 300;
        this.thickness = 20;
        this.speed = 5;
        this.opacity = 1;
        this.color = { ...color };
    }
    
    update() {
        this.radius += this.speed;
        this.opacity = 1 - (this.radius / this.maxRadius);
        
        if (this.radius > this.maxRadius) {
            this.opacity = 0;
        }
    }
    
    draw(ctx) {
        if (this.opacity <= 0) return;
        
        const color = this.color;
        
        // Outer ring
        ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${this.opacity * 0.5})`;
        ctx.lineWidth = this.thickness;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.stroke();
        
        // Inner glow
        const gradient = ctx.createRadialGradient(
            this.x, this.y, this.radius - this.thickness,
            this.x, this.y, this.radius + this.thickness
        );
        gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, ${this.opacity * 0.8})`);
        gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
        
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.thickness * 2;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.stroke();
    }
}

/* ============================================
   Konami Code Easter Egg Integration
   ============================================ */

window.addEventListener('konamiActivated', () => {
    const particlesSystem = window.particlesSystem;
    if (!particlesSystem) return;
    
    // Store original config
    const originalConfig = {
        particleCount: particlesSystem.config.particleCount,
        particleSpeed: particlesSystem.config.particleSpeed
    };
    
    // Rainbow mode
    particlesSystem.config.particleCount = 500;
    particlesSystem.config.particleSpeed = 2;
    particlesSystem.createParticles();
    
    // Cycle through rainbow colors rapidly
    const rainbowColors = [
        { r: 0, g: 212, b: 255 },    // Blue
        { r: 181, g: 55, b: 255 },   // Purple
        { r: 255, g: 0, b: 110 },    // Pink
        { r: 255, g: 107, b: 53 },   // Orange
        { r: 255, g: 215, b: 0 },    // Gold
        { r: 0, g: 255, b: 136 },    // Green
        { r: 0, g: 255, b: 245 }     // Cyan
    ];
    
    let colorIndex = 0;
    const rainbowInterval = setInterval(() => {
        particlesSystem.config.targetColor = rainbowColors[colorIndex];
        colorIndex = (colorIndex + 1) % rainbowColors.length;
    }, 200);
    
    // Create multiple pulse waves
    const pulseInterval = setInterval(() => {
        const x = Math.random() * particlesSystem.canvas.width;
        const y = Math.random() * particlesSystem.canvas.height;
        particlesSystem.createPulseWave(x, y);
    }, 300);
    
    // Restore after 5 seconds
    setTimeout(() => {
        clearInterval(rainbowInterval);
        clearInterval(pulseInterval);
        particlesSystem.config.particleCount = originalConfig.particleCount;
        particlesSystem.config.particleSpeed = originalConfig.particleSpeed;
        particlesSystem.createParticles();
        particlesSystem.updateSectionColor();
    }, 5000);
});

/* ============================================
   Idle Detection Integration
   ============================================ */

window.addEventListener('userIdle', () => {
    const particlesSystem = window.particlesSystem;
    if (!particlesSystem) return;
    
    // Increase particle activity
    particlesSystem.particles.forEach(particle => {
        particle.vx *= 2;
        particle.vy *= 2;
    });
    
    // Create "Ты ещё здесь?" text effect with particles
    // This would be implemented in a separate text-particles module
    // For now, just increase activity
});

window.addEventListener('userActive', () => {
    const particlesSystem = window.particlesSystem;
    if (!particlesSystem) return;
    
    // Create explosion effect
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const x = Math.random() * particlesSystem.canvas.width;
            const y = Math.random() * particlesSystem.canvas.height;
            particlesSystem.createPulseWave(x, y);
        }, i * 100);
    }
});

/* ============================================
   Initialize Particles System
   ============================================ */

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.particlesSystem = new ParticlesSystem();
    });
} else {
    window.particlesSystem = new ParticlesSystem();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticlesSystem;
}