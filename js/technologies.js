/* ============================================
   Technologies Section - Цифровая Вселенная
   ============================================ */

class TechnologiesSection {
    constructor() {
        this.section = document.querySelector('.technologies-section');
        if (!this.section) return;
        
        this.wrapper = this.section.querySelector('.technologies-wrapper');
        this.panels = this.section.querySelectorAll('.tech-panel');
        this.progressBar = this.section.querySelector('.tech-progress-bar');
        this.dots = this.section.querySelectorAll('.tech-dot');
        
        this.currentPanel = 0;
        this.isScrolling = false;
        this.scrollTimeout = null;
        this.horizontalScrollProgress = 0;
        this.isInSection = false;
        this.sectionScrollStart = 0;
        this.sectionScrollEnd = 0;
        
        this.animations = {
            quantum: null,
            neural: null,
            blockchain: null,
            ar: null,
            space: null
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupHorizontalScroll();
        this.initializeAnimations();
        this.updateProgress();
    }
    
    /* ============================================
       Intersection Observer
       ============================================ */
    
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.isInSection = true;
                    this.startAnimations();
                } else {
                    this.isInSection = false;
                    this.pauseAnimations();
                }
            });
        }, observerOptions);
        
        if (this.section) {
            observer.observe(this.section);
        }
    }
    
    /* ============================================
       Horizontal Scroll System
       ============================================ */
    
    setupHorizontalScroll() {
        // Calculate section scroll range
        this.calculateScrollRange();
        
        // Update on window resize
        window.addEventListener('resize', () => {
            this.calculateScrollRange();
        });
        
        // Handle scroll
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
        
        // Touch support for mobile
        let touchStartX = 0;
        let touchStartY = 0;
        
        this.section.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        });
        
        this.section.addEventListener('touchmove', (e) => {
            if (!this.isInSection) return;
            
            const touchEndX = e.touches[0].clientX;
            const touchEndY = e.touches[0].clientY;
            const deltaX = touchStartX - touchEndX;
            const deltaY = touchStartY - touchEndY;
            
            // If horizontal swipe is dominant
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                e.preventDefault();
                this.handleTouchScroll(deltaX);
            }
        }, { passive: false });
    }
    
    calculateScrollRange() {
        const sectionTop = this.section.offsetTop;
        const sectionHeight = this.section.offsetHeight;
        const viewportHeight = window.innerHeight;
        
        // Section becomes sticky when it enters viewport
        this.sectionScrollStart = sectionTop - viewportHeight * 0.2;
        
        // Calculate how much scroll is needed for all panels
        const totalPanels = this.panels.length;
        const scrollPerPanel = viewportHeight * 0.8;
        this.sectionScrollEnd = this.sectionScrollStart + (scrollPerPanel * (totalPanels - 1));
    }
    
    handleScroll() {
        if (!this.isInSection) return;
        
        const scrollY = window.scrollY;
        
        // Check if we're in the horizontal scroll range
        if (scrollY >= this.sectionScrollStart && scrollY <= this.sectionScrollEnd) {
            // Calculate horizontal scroll progress (0 to 1)
            const scrollRange = this.sectionScrollEnd - this.sectionScrollStart;
            const scrollProgress = (scrollY - this.sectionScrollStart) / scrollRange;
            this.horizontalScrollProgress = Math.max(0, Math.min(1, scrollProgress));
            
            // Update horizontal position
            this.updateHorizontalPosition();
            
            // Update current panel
            const newPanel = Math.floor(this.horizontalScrollProgress * this.panels.length);
            if (newPanel !== this.currentPanel && newPanel < this.panels.length) {
                this.currentPanel = newPanel;
                this.updateProgress();
            }
        }
    }
    
    handleTouchScroll(deltaX) {
        // Simulate scroll for touch devices
        const scrollAmount = deltaX * 2;
        window.scrollBy(0, scrollAmount);
    }
    
    updateHorizontalPosition() {
        if (!this.wrapper) return;
        
        // Calculate total width needed
        const totalWidth = this.panels.length * window.innerWidth;
        const maxScroll = totalWidth - window.innerWidth;
        
        // Apply horizontal transform
        const translateX = -this.horizontalScrollProgress * maxScroll;
        this.wrapper.style.transform = `translateX(${translateX}px)`;
    }
    
    /* ============================================
       Progress Indicators
       ============================================ */
    
    updateProgress() {
        // Update progress bar
        if (this.progressBar) {
            const progress = ((this.currentPanel + 1) / this.panels.length) * 100;
            this.progressBar.style.width = `${progress}%`;
        }
        
        // Update dots
        this.dots.forEach((dot, index) => {
            if (index === this.currentPanel) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
        
        // Update panel visibility classes
        this.panels.forEach((panel, index) => {
            if (index === this.currentPanel) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });
    }
    
    /* ============================================
       Panel Animations
       ============================================ */
    
    initializeAnimations() {
        // Initialize each panel's unique animation
        this.animations.quantum = this.initQuantumAnimation();
        this.animations.neural = this.initNeuralAnimation();
        this.animations.blockchain = this.initBlockchainAnimation();
        this.animations.ar = this.initARAnimation();
        this.animations.space = this.initSpaceAnimation();
    }
    
    startAnimations() {
        Object.values(this.animations).forEach(animation => {
            if (animation && animation.start) {
                animation.start();
            }
        });
    }
    
    pauseAnimations() {
        Object.values(this.animations).forEach(animation => {
            if (animation && animation.pause) {
                animation.pause();
            }
        });
    }
    
    /* ============================================
       Quantum Computing Animation
       ============================================ */
    
    initQuantumAnimation() {
        const panel = document.querySelector('[data-tech-panel="quantum"]');
        if (!panel) return null;
        
        const canvas = panel.querySelector('.quantum-canvas');
        if (!canvas) return null;
        
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const particles = [];
        const particleCount = 3;
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Create orbital particles
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                angle: (Math.PI * 2 * i) / particleCount,
                radius: 80 + i * 40,
                speed: 0.02 - i * 0.005,
                size: 8 - i * 2
            });
        }
        
        let animationId = null;
        let isActive = false;
        
        const animate = () => {
            if (!isActive) return;
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw center nucleus
            const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 20);
            gradient.addColorStop(0, 'rgba(0, 212, 255, 1)');
            gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw orbits and particles
            particles.forEach(particle => {
                // Draw orbit
                ctx.strokeStyle = 'rgba(0, 212, 255, 0.2)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.ellipse(centerX, centerY, particle.radius, particle.radius * 0.6, 0, 0, Math.PI * 2);
                ctx.stroke();
                
                // Update particle position
                particle.angle += particle.speed;
                const x = centerX + Math.cos(particle.angle) * particle.radius;
                const y = centerY + Math.sin(particle.angle) * particle.radius * 0.6;
                
                // Draw particle
                const particleGradient = ctx.createRadialGradient(x, y, 0, x, y, particle.size * 2);
                particleGradient.addColorStop(0, 'rgba(0, 255, 245, 1)');
                particleGradient.addColorStop(1, 'rgba(0, 255, 245, 0)');
                ctx.fillStyle = particleGradient;
                ctx.beginPath();
                ctx.arc(x, y, particle.size * 2, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = 'rgba(255, 255, 255, 1)';
                ctx.beginPath();
                ctx.arc(x, y, particle.size, 0, Math.PI * 2);
                ctx.fill();
            });
            
            animationId = requestAnimationFrame(animate);
        };
        
        return {
            start: () => {
                isActive = true;
                animate();
            },
            pause: () => {
                isActive = false;
                if (animationId) {
                    cancelAnimationFrame(animationId);
                }
            }
        };
    }
    
    /* ============================================
       Neural Network Animation
       ============================================ */
    
    initNeuralAnimation() {
        const panel = document.querySelector('[data-tech-panel="neural"]');
        if (!panel) return null;
        
        const canvas = panel.querySelector('.neural-canvas');
        if (!canvas) return null;
        
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        const layers = [
            { x: 100, nodes: 4 },
            { x: 250, nodes: 6 },
            { x: 400, nodes: 6 },
            { x: 550, nodes: 3 }
        ];
        
        const nodes = [];
        const connections = [];
        const impulses = [];
        
        // Create nodes
        layers.forEach((layer, layerIndex) => {
            const spacing = canvas.height / (layer.nodes + 1);
            for (let i = 0; i < layer.nodes; i++) {
                nodes.push({
                    x: layer.x,
                    y: spacing * (i + 1),
                    layer: layerIndex,
                    index: i,
                    active: false
                });
            }
        });
        
        // Create connections
        for (let i = 0; i < layers.length - 1; i++) {
            const currentLayerNodes = nodes.filter(n => n.layer === i);
            const nextLayerNodes = nodes.filter(n => n.layer === i + 1);
            
            currentLayerNodes.forEach(node1 => {
                nextLayerNodes.forEach(node2 => {
                    connections.push({
                        from: node1,
                        to: node2,
                        weight: Math.random()
                    });
                });
            });
        }
        
        let animationId = null;
        let isActive = false;
        let lastImpulseTime = 0;
        
        const createImpulse = () => {
            const inputNodes = nodes.filter(n => n.layer === 0);
            const startNode = inputNodes[Math.floor(Math.random() * inputNodes.length)];
            
            impulses.push({
                currentNode: startNode,
                progress: 0,
                path: [startNode]
            });
        };
        
        const animate = (timestamp) => {
            if (!isActive) return;
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Create new impulses periodically
            if (timestamp - lastImpulseTime > 1000) {
                createImpulse();
                lastImpulseTime = timestamp;
            }
            
            // Draw connections
            connections.forEach(conn => {
                ctx.strokeStyle = `rgba(181, 55, 255, ${conn.weight * 0.3})`;
                ctx.lineWidth = conn.weight * 2;
                ctx.beginPath();
                ctx.moveTo(conn.from.x, conn.from.y);
                ctx.lineTo(conn.to.x, conn.to.y);
                ctx.stroke();
            });
            
            // Update and draw impulses
            for (let i = impulses.length - 1; i >= 0; i--) {
                const impulse = impulses[i];
                impulse.progress += 0.02;
                
                if (impulse.progress >= 1) {
                    // Move to next layer
                    const nextLayerNodes = nodes.filter(n => n.layer === impulse.currentNode.layer + 1);
                    if (nextLayerNodes.length > 0) {
                        impulse.currentNode = nextLayerNodes[Math.floor(Math.random() * nextLayerNodes.length)];
                        impulse.path.push(impulse.currentNode);
                        impulse.progress = 0;
                    } else {
                        // Reached end
                        impulses.splice(i, 1);
                        continue;
                    }
                }
                
                // Draw impulse
                if (impulse.path.length >= 2) {
                    const fromNode = impulse.path[impulse.path.length - 2];
                    const toNode = impulse.currentNode;
                    const x = fromNode.x + (toNode.x - fromNode.x) * impulse.progress;
                    const y = fromNode.y + (toNode.y - fromNode.y) * impulse.progress;
                    
                    const gradient = ctx.createRadialGradient(x, y, 0, x, y, 10);
                    gradient.addColorStop(0, 'rgba(181, 55, 255, 1)');
                    gradient.addColorStop(1, 'rgba(181, 55, 255, 0)');
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(x, y, 10, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            
            // Draw nodes
            nodes.forEach(node => {
                ctx.fillStyle = 'rgba(181, 55, 255, 0.5)';
                ctx.beginPath();
                ctx.arc(node.x, node.y, 8, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.strokeStyle = 'rgba(181, 55, 255, 1)';
                ctx.lineWidth = 2;
                ctx.stroke();
            });
            
            animationId = requestAnimationFrame(animate);
        };
        
        return {
            start: () => {
                isActive = true;
                animate(0);
            },
            pause: () => {
                isActive = false;
                if (animationId) {
                    cancelAnimationFrame(animationId);
                }
            }
        };
    }
    
    /* ============================================
       Blockchain Animation
       ============================================ */
    
    initBlockchainAnimation() {
        const panel = document.querySelector('[data-tech-panel="blockchain"]');
        if (!panel) return null;
        
        const container = panel.querySelector('.blockchain-container');
        if (!container) return null;
        
        const blocks = [];
        const maxBlocks = 5;
        let blockCounter = 0;
        let intervalId = null;
        let isActive = false;
        
        const createBlock = () => {
            const block = document.createElement('div');
            block.className = 'blockchain-block';
            block.innerHTML = `
                <div class="block-header">Block #${blockCounter}</div>
                <div class="block-hash">${generateHash()}</div>
                <div class="block-data">Data: ${Math.floor(Math.random() * 1000)}</div>
            `;
            
            container.appendChild(block);
            blocks.push(block);
            blockCounter++;
            
            // Animate block appearance
            setTimeout(() => {
                block.classList.add('active');
            }, 50);
            
            // Create chain connection
            if (blocks.length > 1) {
                const chain = document.createElement('div');
                chain.className = 'blockchain-chain';
                container.insertBefore(chain, block);
                
                setTimeout(() => {
                    chain.classList.add('active');
                }, 100);
            }
            
            // Remove old blocks
            if (blocks.length > maxBlocks) {
                const oldBlock = blocks.shift();
                oldBlock.style.opacity = '0';
                oldBlock.style.transform = 'translateX(-100px)';
                setTimeout(() => {
                    oldBlock.remove();
                }, 500);
            }
            
            // Update hash animation
            animateHash(block);
        };
        
        const generateHash = () => {
            const chars = '0123456789abcdef';
            let hash = '';
            for (let i = 0; i < 16; i++) {
                hash += chars[Math.floor(Math.random() * chars.length)];
            }
            return hash;
        };
        
        const animateHash = (block) => {
            const hashElement = block.querySelector('.block-hash');
            let iterations = 0;
            const maxIterations = 20;
            
            const interval = setInterval(() => {
                hashElement.textContent = generateHash();
                iterations++;
                
                if (iterations >= maxIterations) {
                    clearInterval(interval);
                }
            }, 50);
        };
        
        return {
            start: () => {
                isActive = true;
                createBlock();
                intervalId = setInterval(() => {
                    if (isActive) {
                        createBlock();
                    }
                }, 2000);
            },
            pause: () => {
                isActive = false;
                if (intervalId) {
                    clearInterval(intervalId);
                }
            }
        };
    }
    
    /* ============================================
       AR Animation
       ============================================ */
    
    initARAnimation() {
        const panel = document.querySelector('[data-tech-panel="ar"]');
        if (!panel) return null;
        
        const frame = panel.querySelector('.ar-frame');
        const scanLine = panel.querySelector('.ar-scan-line');
        const markers = panel.querySelectorAll('.ar-marker');
        const objects = panel.querySelectorAll('.ar-object');
        
        let animationId = null;
        let isActive = false;
        let scanProgress = 0;
        
        const animate = () => {
            if (!isActive) return;
            
            // Animate scan line
            scanProgress += 0.01;
            if (scanProgress > 1) scanProgress = 0;
            
            if (scanLine) {
                scanLine.style.top = `${scanProgress * 100}%`;
            }
            
            // Pulse markers
            markers.forEach((marker, index) => {
                const pulse = Math.sin(Date.now() * 0.003 + index) * 0.5 + 0.5;
                marker.style.opacity = 0.5 + pulse * 0.5;
            });
            
            // Animate objects appearance
            if (scanProgress > 0.3) {
                objects.forEach((obj, index) => {
                    const delay = index * 0.2;
                    const progress = Math.max(0, Math.min(1, (scanProgress - 0.3 - delay) * 3));
                    obj.style.opacity = progress;
                    obj.style.transform = `scale(${0.5 + progress * 0.5}) translateY(${(1 - progress) * 20}px)`;
                });
            }
            
            animationId = requestAnimationFrame(animate);
        };
        
        return {
            start: () => {
                isActive = true;
                animate();
            },
            pause: () => {
                isActive = false;
                if (animationId) {
                    cancelAnimationFrame(animationId);
                }
            }
        };
    }
    
    /* ============================================
       Space Animation
       ============================================ */
    
    initSpaceAnimation() {
        const panel = document.querySelector('[data-tech-panel="space"]');
        if (!panel) return null;
        
        const planets = panel.querySelectorAll('.space-planet');
        
        let animationId = null;
        let isActive = false;
        
        const animate = () => {
            if (!isActive) return;
            
            const time = Date.now() * 0.001;
            
            planets.forEach((planet, index) => {
                const speed = 0.2 + index * 0.1;
                const radius = 80 + index * 40;
                const angle = time * speed;
                
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius * 0.6;
                
                planet.style.transform = `translate(${x}px, ${y}px)`;
            });
            
            animationId = requestAnimationFrame(animate);
        };
        
        return {
            start: () => {
                isActive = true;
                animate();
            },
            pause: () => {
                isActive = false;
                if (animationId) {
                    cancelAnimationFrame(animationId);
                }
            }
        };
    }
}

/* ============================================
   Initialize Technologies Section
   ============================================ */

let technologiesInstance = null;

function initTechnologies() {
    if (technologiesInstance) return technologiesInstance;
    technologiesInstance = new TechnologiesSection();
    return technologiesInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTechnologies);
} else {
    initTechnologies();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!technologiesInstance) {
        initTechnologies();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TechnologiesSection;
}