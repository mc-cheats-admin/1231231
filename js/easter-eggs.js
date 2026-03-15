/* ============================================
   Easter Eggs System - Цифровая Вселенная
   ============================================ */

class EasterEggsSystem {
    constructor() {
        this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        this.konamiProgress = 0;
        this.isKonamiActive = false;
        this.konamiTimeout = null;
        
        this.idleTimeout = null;
        this.idleDelay = 30000; // 30 seconds
        this.isIdle = false;
        this.idleParticleText = null;
        
        this.secretCombos = {
            'universe': { keys: ['u', 'n', 'i', 'v', 'e', 'r', 's', 'e'], progress: 0, action: 'expandUniverse' },
            'matrix': { keys: ['m', 'a', 't', 'r', 'i', 'x'], progress: 0, action: 'matrixRain' },
            'disco': { keys: ['d', 'i', 's', 'c', 'o'], progress: 0, action: 'discoMode' }
        };
        
        this.matrixRainActive = false;
        this.discoModeActive = false;
        
        this.lastMouseMove = Date.now();
        this.lastScroll = Date.now();
        this.lastKeyPress = Date.now();
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.startIdleDetection();
    }
    
    /* ============================================
       Event Listeners
       ============================================ */
    
    setupEventListeners() {
        // Konami Code detection
        document.addEventListener('keydown', (e) => {
            this.handleKonamiCode(e);
            this.handleSecretCombos(e);
            this.resetIdleTimer();
        });
        
        // Activity detection for idle mode
        document.addEventListener('mousemove', () => {
            this.resetIdleTimer();
            if (this.isIdle) {
                this.deactivateIdleMode();
            }
        });
        
        document.addEventListener('scroll', () => {
            this.resetIdleTimer();
            if (this.isIdle) {
                this.deactivateIdleMode();
            }
        });
        
        document.addEventListener('click', () => {
            this.resetIdleTimer();
            if (this.isIdle) {
                this.deactivateIdleMode();
            }
        });
        
        // Double click easter egg
        document.addEventListener('dblclick', (e) => {
            this.handleDoubleClick(e);
        });
    }
    
    /* ============================================
       Konami Code
       ============================================ */
    
    handleKonamiCode(e) {
        const key = e.key;
        
        // Check if key matches current position in sequence
        if (key === this.konamiCode[this.konamiProgress]) {
            this.konamiProgress++;
            
            // Reset timeout
            clearTimeout(this.konamiTimeout);
            this.konamiTimeout = setTimeout(() => {
                this.konamiProgress = 0;
            }, 1000);
            
            // Check if sequence complete
            if (this.konamiProgress === this.konamiCode.length) {
                this.activateKonamiMode();
                this.konamiProgress = 0;
                clearTimeout(this.konamiTimeout);
            }
        } else {
            // Wrong key - reset
            this.konamiProgress = 0;
        }
    }
    
    activateKonamiMode() {
        if (this.isKonamiActive) return;
        
        this.isKonamiActive = true;
        
        // Show notification
        this.showNotification('Ты нашёл секрет!', 'konami');
        
        // Create confetti
        this.createConfetti();
        
        // Activate rainbow mode
        this.activateRainbowMode();
        
        // Boost particles
        this.boostParticles();
        
        // Deactivate after 5 seconds
        setTimeout(() => {
            this.deactivateKonamiMode();
        }, 5000);
    }
    
    deactivateKonamiMode() {
        this.isKonamiActive = false;
        
        // Restore normal particle behavior
        this.restoreParticles();
        
        // Stop rainbow mode
        this.deactivateRainbowMode();
    }
    
    /* ============================================
       Rainbow Mode
       ============================================ */
    
    activateRainbowMode() {
        document.body.classList.add('rainbow-mode');
        
        // Animate all neon elements through rainbow colors
        const neonElements = document.querySelectorAll('[class*="neon"], .hero-cta-border, .timeline-line-fill, .tech-progress-bar');
        
        neonElements.forEach(element => {
            element.style.animation = 'rainbowCycle 2s linear infinite';
        });
    }
    
    deactivateRainbowMode() {
        document.body.classList.remove('rainbow-mode');
        
        const neonElements = document.querySelectorAll('[class*="neon"], .hero-cta-border, .timeline-line-fill, .tech-progress-bar');
        
        neonElements.forEach(element => {
            element.style.animation = '';
        });
    }
    
    /* ============================================
       Confetti Animation
       ============================================ */
    
    createConfetti() {
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 99999;
            overflow: hidden;
        `;
        
        document.body.appendChild(confettiContainer);
        
        const colors = [
            '#00d4ff', '#00fff5', '#b537ff', '#ff006e', '#00ff88', '#ffd700', '#ff6b35'
        ];
        
        const confettiCount = 100;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                this.createConfettiPiece(confettiContainer, colors);
            }, i * 30);
        }
        
        // Remove container after animation
        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }
    
    createConfettiPiece(container, colors) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 10 + 5;
        const startX = Math.random() * window.innerWidth;
        const endX = startX + (Math.random() - 0.5) * 200;
        const rotation = Math.random() * 360;
        const duration = Math.random() * 2 + 2;
        
        confetti.style.cssText = `
            position: absolute;
            top: -20px;
            left: ${startX}px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            transform: rotate(${rotation}deg);
            animation: confettiFall ${duration}s ease-in forwards;
        `;
        
        container.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
    
    /* ============================================
       Particle Boost
       ============================================ */
    
    boostParticles() {
        window.dispatchEvent(new CustomEvent('particleBoost', {
            detail: {
                multiplier: 3,
                speedMultiplier: 2
            }
        }));
    }
    
    restoreParticles() {
        window.dispatchEvent(new CustomEvent('particleRestore'));
    }
    
    /* ============================================
       Idle Detection
       ============================================ */
    
    startIdleDetection() {
        this.resetIdleTimer();
    }
    
    resetIdleTimer() {
        this.lastMouseMove = Date.now();
        this.lastScroll = Date.now();
        this.lastKeyPress = Date.now();
        
        clearTimeout(this.idleTimeout);
        
        this.idleTimeout = setTimeout(() => {
            this.activateIdleMode();
        }, this.idleDelay);
    }
    
    activateIdleMode() {
        if (this.isIdle) return;
        
        this.isIdle = true;
        
        // Create particle text "Ты ещё здесь?"
        this.createParticleText('Ты ещё здесь?');
    }
    
    deactivateIdleMode() {
        if (!this.isIdle) return;
        
        this.isIdle = false;
        
        // Scatter particle text
        if (this.idleParticleText) {
            this.scatterParticleText();
            this.idleParticleText = null;
        }
    }
    
    /* ============================================
       Particle Text Formation
       ============================================ */
    
    createParticleText(text) {
        window.dispatchEvent(new CustomEvent('formParticleText', {
            detail: {
                text: text,
                duration: 2000
            }
        }));
        
        this.idleParticleText = text;
    }
    
    scatterParticleText() {
        window.dispatchEvent(new CustomEvent('scatterParticleText', {
            detail: {
                duration: 1000
            }
        }));
    }
    
    /* ============================================
       Secret Combinations
       ============================================ */
    
    handleSecretCombos(e) {
        const key = e.key.toLowerCase();
        
        Object.keys(this.secretCombos).forEach(comboName => {
            const combo = this.secretCombos[comboName];
            
            if (key === combo.keys[combo.progress]) {
                combo.progress++;
                
                if (combo.progress === combo.keys.length) {
                    this.activateSecretCombo(comboName, combo.action);
                    combo.progress = 0;
                }
            } else {
                combo.progress = 0;
            }
        });
    }
    
    activateSecretCombo(name, action) {
        switch (action) {
            case 'expandUniverse':
                this.expandUniverse();
                break;
            case 'matrixRain':
                this.toggleMatrixRain();
                break;
            case 'discoMode':
                this.toggleDiscoMode();
                break;
        }
    }
    
    /* ============================================
       Expand Universe Effect
       ============================================ */
    
    expandUniverse() {
        this.showNotification('Вселенная расширяется...', 'universe');
        
        // Create expanding circle effect
        const circle = document.createElement('div');
        circle.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(0, 212, 255, 0.3), transparent);
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: 99998;
            transition: all 3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        `;
        
        document.body.appendChild(circle);
        
        requestAnimationFrame(() => {
            const maxSize = Math.max(window.innerWidth, window.innerHeight) * 3;
            circle.style.width = `${maxSize}px`;
            circle.style.height = `${maxSize}px`;
            circle.style.opacity = '0';
        });
        
        // Boost particles during expansion
        this.boostParticles();
        
        setTimeout(() => {
            circle.remove();
            this.restoreParticles();
        }, 3000);
    }
    
    /* ============================================
       Matrix Rain Effect
       ============================================ */
    
    toggleMatrixRain() {
        if (this.matrixRainActive) {
            this.stopMatrixRain();
        } else {
            this.startMatrixRain();
        }
    }
    
    startMatrixRain() {
        this.matrixRainActive = true;
        
        this.showNotification('Добро пожаловать в Матрицу', 'matrix');
        
        const canvas = document.createElement('canvas');
        canvas.id = 'matrix-rain-canvas';
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 99997;
        `;
        
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const chars = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ0123456789@#$%&*';
        const fontSize = 14;
        const columns = Math.floor(canvas.width / fontSize);
        const drops = Array(columns).fill(1);
        
        const draw = () => {
            if (!this.matrixRainActive) return;
            
            ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#00ff88';
            ctx.font = `${fontSize}px monospace`;
            
            for (let i = 0; i < drops.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;
                
                ctx.fillText(char, x, y);
                
                if (y > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                
                drops[i]++;
            }
            
            requestAnimationFrame(draw);
        };
        
        draw();
        
        // Auto-stop after 10 seconds
        setTimeout(() => {
            if (this.matrixRainActive) {
                this.stopMatrixRain();
            }
        }, 10000);
    }
    
    stopMatrixRain() {
        this.matrixRainActive = false;
        
        const canvas = document.getElementById('matrix-rain-canvas');
        if (canvas) {
            canvas.style.transition = 'opacity 1s';
            canvas.style.opacity = '0';
            setTimeout(() => canvas.remove(), 1000);
        }
    }
    
    /* ============================================
       Disco Mode
       ============================================ */
    
    toggleDiscoMode() {
        if (this.discoModeActive) {
            this.stopDiscoMode();
        } else {
            this.startDiscoMode();
        }
    }
    
    startDiscoMode() {
        this.discoModeActive = true;
        
        this.showNotification('🕺 Disco Mode Activated! 🕺', 'disco');
        
        document.body.classList.add('disco-mode');
        
        // Rapid color changes
        this.discoInterval = setInterval(() => {
            if (!this.discoModeActive) return;
            
            const hue = Math.random() * 360;
            document.documentElement.style.setProperty('--disco-hue', hue);
        }, 200);
        
        // Auto-stop after 10 seconds
        setTimeout(() => {
            if (this.discoModeActive) {
                this.stopDiscoMode();
            }
        }, 10000);
    }
    
    stopDiscoMode() {
        this.discoModeActive = false;
        
        document.body.classList.remove('disco-mode');
        
        if (this.discoInterval) {
            clearInterval(this.discoInterval);
            this.discoInterval = null;
        }
    }
    
    /* ============================================
       Double Click Easter Egg
       ============================================ */
    
    handleDoubleClick(e) {
        // Create ripple burst at click position
        this.createRippleBurst(e.clientX, e.clientY);
    }
    
    createRippleBurst(x, y) {
        const burstCount = 8;
        
        for (let i = 0; i < burstCount; i++) {
            const angle = (Math.PI * 2 * i) / burstCount;
            const ripple = document.createElement('div');
            
            ripple.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 4px;
                height: 4px;
                border-radius: 50%;
                background: var(--color-neon-cyan);
                box-shadow: 0 0 10px var(--color-neon-cyan);
                pointer-events: none;
                z-index: 99999;
                transform: translate(-50%, -50%);
            `;
            
            document.body.appendChild(ripple);
            
            const distance = 200;
            const endX = x + Math.cos(angle) * distance;
            const endY = y + Math.sin(angle) * distance;
            
            ripple.animate([
                { left: `${x}px`, top: `${y}px`, opacity: 1 },
                { left: `${endX}px`, top: `${endY}px`, opacity: 0 }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => ripple.remove();
        }
    }
    
    /* ============================================
       Notification System
       ============================================ */
    
    showNotification(message, type = 'default') {
        const notification = document.createElement('div');
        notification.className = `easter-egg-notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            padding: 2rem 3rem;
            background: var(--color-glass-bg);
            backdrop-filter: blur(20px);
            border: 2px solid var(--color-neon-cyan);
            border-radius: 1rem;
            color: var(--color-text-primary);
            font-size: 2rem;
            font-weight: 700;
            text-align: center;
            z-index: 99999;
            box-shadow: 0 0 40px var(--color-neon-cyan);
            pointer-events: none;
            transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        requestAnimationFrame(() => {
            notification.style.transform = 'translate(-50%, -50%) scale(1)';
        });
        
        // Animate out
        setTimeout(() => {
            notification.style.transform = 'translate(-50%, -50%) scale(0)';
            notification.style.opacity = '0';
            
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 2000);
    }
}

/* ============================================
   CSS Animations (injected dynamically)
   ============================================ */

function injectEasterEggStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbowCycle {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
        
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        .disco-mode {
            animation: discoBackground 0.2s infinite;
        }
        
        @keyframes discoBackground {
            0% { filter: hue-rotate(0deg) brightness(1); }
            50% { filter: hue-rotate(180deg) brightness(1.2); }
            100% { filter: hue-rotate(360deg) brightness(1); }
        }
        
        .easter-egg-notification {
            animation: notificationPulse 0.5s ease-in-out;
        }
        
        @keyframes notificationPulse {
            0%, 100% { transform: translate(-50%, -50%) scale(1); }
            50% { transform: translate(-50%, -50%) scale(1.05); }
        }
    `;
    
    document.head.appendChild(style);
}

/* ============================================
   Initialize Easter Eggs System
   ============================================ */

let easterEggsInstance = null;

function initEasterEggs() {
    if (easterEggsInstance) return easterEggsInstance;
    
    // Inject styles
    injectEasterEggStyles();
    
    // Create instance
    easterEggsInstance = new EasterEggsSystem();
    
    return easterEggsInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEasterEggs);
} else {
    initEasterEggs();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!easterEggsInstance) {
        initEasterEggs();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EasterEggsSystem;
}

// Export instance getter
window.getEasterEggs = () => easterEggsInstance;