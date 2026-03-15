/* ============================================
   Preloader - Цифровая Вселенная
   ============================================ */

class Preloader {
    constructor() {
        this.preloader = document.querySelector('[data-preloader]');
        this.galaxy = document.querySelector('[data-preloader-galaxy]');
        this.progressBar = document.querySelector('[data-preloader-bar]');
        this.text = document.querySelector('[data-preloader-text]');
        
        this.particles = [];
        this.particleCount = 100;
        this.progress = 0;
        this.targetProgress = 0;
        this.isComplete = false;
        
        this.texts = [
            'Инициализация квантового ядра...',
            'Загрузка нейронных сетей...',
            'Синхронизация измерений...',
            'Вселенная готова'
        ];
        this.currentTextIndex = 0;
        
        this.init();
    }
    
    init() {
        this.createParticles();
        this.startAnimation();
        this.simulateLoading();
    }
    
    createParticles() {
        // Create particle elements for galaxy animation
        for (let i = 0; i < this.particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'preloader-particle';
            
            const angle = (Math.PI * 2 * i) / this.particleCount;
            const radius = Math.random() * 150 + 50;
            const delay = Math.random() * 0.5;
            const duration = Math.random() * 2 + 2;
            
            particle.style.setProperty('--angle', angle);
            particle.style.setProperty('--radius', `${radius}px`);
            particle.style.setProperty('--delay', `${delay}s`);
            particle.style.setProperty('--duration', `${duration}s`);
            
            this.galaxy.appendChild(particle);
            this.particles.push({
                element: particle,
                angle: angle,
                radius: radius,
                speed: Math.random() * 0.02 + 0.01
            });
        }
    }
    
    startAnimation() {
        this.animateParticles();
    }
    
    animateParticles() {
        if (this.isComplete) return;
        
        this.particles.forEach(particle => {
            particle.angle += particle.speed;
            const x = Math.cos(particle.angle) * particle.radius;
            const y = Math.sin(particle.angle) * particle.radius;
            particle.element.style.transform = `translate(${x}px, ${y}px)`;
        });
        
        requestAnimationFrame(() => this.animateParticles());
    }
    
    simulateLoading() {
        // Simulate loading with realistic progress
        const loadingSteps = [
            { progress: 25, delay: 800, textIndex: 0 },
            { progress: 50, delay: 1200, textIndex: 1 },
            { progress: 75, delay: 1000, textIndex: 2 },
            { progress: 100, delay: 800, textIndex: 3 }
        ];
        
        let currentStep = 0;
        
        const executeStep = () => {
            if (currentStep >= loadingSteps.length) {
                this.complete();
                return;
            }
            
            const step = loadingSteps[currentStep];
            this.targetProgress = step.progress;
            
            // Change text with glitch effect
            if (step.textIndex !== this.currentTextIndex) {
                this.changeTextWithGlitch(this.texts[step.textIndex]);
                this.currentTextIndex = step.textIndex;
            }
            
            currentStep++;
            setTimeout(executeStep, step.delay);
        };
        
        executeStep();
        this.updateProgress();
    }
    
    updateProgress() {
        if (this.isComplete) return;
        
        // Smooth progress with cubic-bezier easing
        const diff = this.targetProgress - this.progress;
        this.progress += diff * 0.1;
        
        // Update progress bar
        this.progressBar.style.width = `${this.progress}%`;
        
        requestAnimationFrame(() => this.updateProgress());
    }
    
    changeTextWithGlitch(newText) {
        // Apply glitch effect
        this.text.classList.add('glitch-active');
        
        // Change text after glitch starts
        setTimeout(() => {
            this.text.textContent = newText;
        }, 150);
        
        // Remove glitch effect
        setTimeout(() => {
            this.text.classList.remove('glitch-active');
        }, 300);
    }
    
    complete() {
        this.isComplete = true;
        this.progress = 100;
        this.progressBar.style.width = '100%';
        
        // Wait a moment before collapse animation
        setTimeout(() => {
            this.collapseAnimation();
        }, 500);
    }
    
    collapseAnimation() {
        // Add collapse class to trigger CSS animation
        this.preloader.classList.add('collapsing');
        
        // Create geometric shards
        this.createShards();
        
        // Remove preloader after animation
        setTimeout(() => {
            this.preloader.style.display = 'none';
            document.body.classList.add('loaded');
            
            // Dispatch custom event for other scripts
            window.dispatchEvent(new CustomEvent('preloaderComplete'));
        }, 1500);
    }
    
    createShards() {
        const shardsContainer = document.createElement('div');
        shardsContainer.className = 'preloader-shards';
        this.preloader.appendChild(shardsContainer);
        
        const shardCount = 20;
        const colors = [
            'var(--color-neon-blue)',
            'var(--color-neon-cyan)',
            'var(--color-neon-purple)',
            'var(--color-neon-pink)'
        ];
        
        for (let i = 0; i < shardCount; i++) {
            const shard = document.createElement('div');
            shard.className = 'preloader-shard';
            
            // Random triangle shape
            const size = Math.random() * 100 + 50;
            const angle = (Math.PI * 2 * i) / shardCount;
            const distance = Math.random() * 500 + 300;
            const rotation = Math.random() * 360;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            shard.style.width = `${size}px`;
            shard.style.height = `${size}px`;
            shard.style.borderLeft = `${size / 2}px solid transparent`;
            shard.style.borderRight = `${size / 2}px solid transparent`;
            shard.style.borderBottom = `${size}px solid ${color}`;
            shard.style.setProperty('--angle', angle);
            shard.style.setProperty('--distance', `${distance}px`);
            shard.style.setProperty('--rotation', `${rotation}deg`);
            
            shardsContainer.appendChild(shard);
            
            // Trigger animation
            setTimeout(() => {
                shard.classList.add('exploding');
            }, 50);
        }
    }
}

// Initialize preloader when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Preloader();
    });
} else {
    new Preloader();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Preloader;
}