/* ============================================
   Interactive 3D Cube - Цифровая Вселенная
   ============================================ */

class CubeSection {
    constructor() {
        this.section = document.querySelector('.cube-section');
        if (!this.section) return;
        
        this.cubeContainer = this.section.querySelector('.cube-container');
        this.cube = this.section.querySelector('.cube');
        this.faces = this.section.querySelectorAll('.cube-face');
        this.controls = this.section.querySelector('.cube-controls');
        this.controlButtons = this.section.querySelectorAll('.cube-control-btn');
        this.backgroundCanvas = this.section.querySelector('.cube-background-canvas');
        
        this.rotation = {
            x: -20,
            y: 30,
            targetX: -20,
            targetY: 30
        };
        
        this.mouse = {
            isDragging: false,
            startX: 0,
            startY: 0,
            currentX: 0,
            currentY: 0
        };
        
        this.touch = {
            isDragging: false,
            startX: 0,
            startY: 0
        };
        
        this.gyro = {
            isActive: false,
            alpha: 0,
            beta: 0,
            gamma: 0
        };
        
        this.autoRotate = {
            isActive: false,
            speed: 0.3
        };
        
        this.backgroundAnimation = null;
        this.gradientTime = 0;
        
        this.isAnimated = false;
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupMouseControls();
        this.setupTouchControls();
        this.setupGyroscope();
        this.setupControlButtons();
        this.setupKeyboardControls();
        this.startCubeAnimation();
        
        if (this.backgroundCanvas) {
            this.setupBackgroundAnimation();
        }
        
        this.animateFaces();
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
                    this.animateSection();
                    
                    if (this.backgroundAnimation) {
                        this.backgroundAnimation.isActive = true;
                    }
                } else if (!entry.isIntersecting) {
                    if (this.backgroundAnimation) {
                        this.backgroundAnimation.isActive = false;
                    }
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
        // Animate cube container
        if (this.cubeContainer) {
            this.cubeContainer.style.opacity = '0';
            this.cubeContainer.style.transform = 'scale(0.8)';
            this.cubeContainer.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            requestAnimationFrame(() => {
                this.cubeContainer.style.opacity = '1';
                this.cubeContainer.style.transform = 'scale(1)';
            });
        }
        
        // Animate controls
        if (this.controls) {
            setTimeout(() => {
                this.controls.style.opacity = '0';
                this.controls.style.transform = 'translateY(20px)';
                this.controls.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    this.controls.style.opacity = '1';
                    this.controls.style.transform = 'translateY(0)';
                });
            }, 500);
        }
    }
    
    /* ============================================
       Face Content Animation
       ============================================ */
    
    animateFaces() {
        this.faces.forEach((face, index) => {
            const icon = face.querySelector('.cube-face-icon');
            const title = face.querySelector('.cube-face-title');
            const content = face.querySelector('.cube-face-content');
            
            // Stagger animation for each face
            setTimeout(() => {
                if (icon) {
                    icon.style.opacity = '0';
                    icon.style.transform = 'scale(0)';
                    icon.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    
                    requestAnimationFrame(() => {
                        icon.style.opacity = '1';
                        icon.style.transform = 'scale(1)';
                    });
                }
                
                if (title) {
                    setTimeout(() => {
                        title.style.opacity = '0';
                        title.style.transform = 'translateY(10px)';
                        title.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        
                        requestAnimationFrame(() => {
                            title.style.opacity = '1';
                            title.style.transform = 'translateY(0)';
                        });
                    }, 200);
                }
                
                if (content) {
                    setTimeout(() => {
                        content.style.opacity = '0';
                        content.style.transform = 'translateY(10px)';
                        content.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        
                        requestAnimationFrame(() => {
                            content.style.opacity = '1';
                            content.style.transform = 'translateY(0)';
                        });
                    }, 400);
                }
            }, index * 100);
        });
    }
    
    /* ============================================
       Mouse Controls
       ============================================ */
    
    setupMouseControls() {
        if (!this.cubeContainer) return;
        
        // Mouse down
        this.cubeContainer.addEventListener('mousedown', (e) => {
            this.handleMouseDown(e);
        });
        
        // Mouse move
        window.addEventListener('mousemove', (e) => {
            this.handleMouseMove(e);
        });
        
        // Mouse up
        window.addEventListener('mouseup', () => {
            this.handleMouseUp();
        });
        
        // Prevent text selection while dragging
        this.cubeContainer.addEventListener('selectstart', (e) => {
            if (this.mouse.isDragging) {
                e.preventDefault();
            }
        });
    }
    
    handleMouseDown(e) {
        this.mouse.isDragging = true;
        this.mouse.startX = e.clientX;
        this.mouse.startY = e.clientY;
        this.mouse.currentX = this.rotation.y;
        this.mouse.currentY = this.rotation.x;
        
        // Disable auto-rotate when user interacts
        this.autoRotate.isActive = false;
        
        // Change cursor
        this.cubeContainer.style.cursor = 'grabbing';
    }
    
    handleMouseMove(e) {
        if (!this.mouse.isDragging) return;
        
        const deltaX = e.clientX - this.mouse.startX;
        const deltaY = e.clientY - this.mouse.startY;
        
        // Update target rotation
        this.rotation.targetY = this.mouse.currentX + deltaX * 0.5;
        this.rotation.targetX = this.mouse.currentY + deltaY * 0.5;
        
        // Clamp X rotation to prevent flipping
        this.rotation.targetX = Math.max(-90, Math.min(90, this.rotation.targetX));
    }
    
    handleMouseUp() {
        this.mouse.isDragging = false;
        
        // Reset cursor
        if (this.cubeContainer) {
            this.cubeContainer.style.cursor = 'grab';
        }
    }
    
    /* ============================================
       Touch Controls
       ============================================ */
    
    setupTouchControls() {
        if (!this.cubeContainer) return;
        
        // Touch start
        this.cubeContainer.addEventListener('touchstart', (e) => {
            this.handleTouchStart(e);
        }, { passive: false });
        
        // Touch move
        this.cubeContainer.addEventListener('touchmove', (e) => {
            this.handleTouchMove(e);
        }, { passive: false });
        
        // Touch end
        this.cubeContainer.addEventListener('touchend', () => {
            this.handleTouchEnd();
        });
    }
    
    handleTouchStart(e) {
        e.preventDefault();
        
        this.touch.isDragging = true;
        this.touch.startX = e.touches[0].clientX;
        this.touch.startY = e.touches[0].clientY;
        this.touch.currentX = this.rotation.y;
        this.touch.currentY = this.rotation.x;
        
        // Disable auto-rotate
        this.autoRotate.isActive = false;
    }
    
    handleTouchMove(e) {
        if (!this.touch.isDragging) return;
        
        e.preventDefault();
        
        const deltaX = e.touches[0].clientX - this.touch.startX;
        const deltaY = e.touches[0].clientY - this.touch.startY;
        
        // Update target rotation
        this.rotation.targetY = this.touch.currentX + deltaX * 0.5;
        this.rotation.targetX = this.touch.currentY + deltaY * 0.5;
        
        // Clamp X rotation
        this.rotation.targetX = Math.max(-90, Math.min(90, this.rotation.targetX));
    }
    
    handleTouchEnd() {
        this.touch.isDragging = false;
    }
    
    /* ============================================
       Gyroscope Controls
       ============================================ */
    
    setupGyroscope() {
        // Check if device supports gyroscope
        if (window.DeviceOrientationEvent) {
            // Request permission on iOS 13+
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                // Will be activated by control button
            } else {
                // Auto-activate on other devices
                this.activateGyroscope();
            }
        }
    }
    
    activateGyroscope() {
        window.addEventListener('deviceorientation', (e) => {
            this.handleDeviceOrientation(e);
        });
        
        this.gyro.isActive = true;
    }
    
    handleDeviceOrientation(e) {
        if (!this.gyro.isActive) return;
        
        // Get orientation values
        const alpha = e.alpha || 0; // Z-axis (0-360)
        const beta = e.beta || 0;   // X-axis (-180 to 180)
        const gamma = e.gamma || 0; // Y-axis (-90 to 90)
        
        // Map gyroscope values to cube rotation
        this.rotation.targetX = beta * 0.5;
        this.rotation.targetY = gamma * 2;
        
        // Clamp values
        this.rotation.targetX = Math.max(-90, Math.min(90, this.rotation.targetX));
        this.rotation.targetY = Math.max(-180, Math.min(180, this.rotation.targetY));
    }
    
    /* ============================================
       Control Buttons
       ============================================ */
    
    setupControlButtons() {
        this.controlButtons.forEach(button => {
            const action = button.getAttribute('data-cube-control');
            
            button.addEventListener('click', () => {
                this.handleControlAction(action);
            });
        });
    }
    
    handleControlAction(action) {
        switch (action) {
            case 'rotate-left':
                this.rotation.targetY -= 90;
                this.autoRotate.isActive = false;
                break;
                
            case 'rotate-right':
                this.rotation.targetY += 90;
                this.autoRotate.isActive = false;
                break;
                
            case 'rotate-up':
                this.rotation.targetX -= 90;
                this.rotation.targetX = Math.max(-90, this.rotation.targetX);
                this.autoRotate.isActive = false;
                break;
                
            case 'rotate-down':
                this.rotation.targetX += 90;
                this.rotation.targetX = Math.min(90, this.rotation.targetX);
                this.autoRotate.isActive = false;
                break;
                
            case 'auto-rotate':
                this.autoRotate.isActive = !this.autoRotate.isActive;
                this.updateAutoRotateButton();
                break;
                
            case 'reset':
                this.rotation.targetX = -20;
                this.rotation.targetY = 30;
                this.autoRotate.isActive = false;
                this.updateAutoRotateButton();
                break;
                
            case 'gyroscope':
                this.toggleGyroscope();
                break;
        }
        
        // Button feedback
        this.animateButtonClick(action);
    }
    
    updateAutoRotateButton() {
        const button = this.section.querySelector('[data-cube-control="auto-rotate"]');
        if (!button) return;
        
        if (this.autoRotate.isActive) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    }
    
    toggleGyroscope() {
        if (typeof DeviceOrientationEvent.requestPermission === 'function') {
            // iOS 13+ requires permission
            DeviceOrientationEvent.requestPermission()
                .then(permissionState => {
                    if (permissionState === 'granted') {
                        this.activateGyroscope();
                        this.updateGyroscopeButton(true);
                    }
                })
                .catch(console.error);
        } else {
            // Toggle gyroscope
            this.gyro.isActive = !this.gyro.isActive;
            
            if (this.gyro.isActive) {
                this.activateGyroscope();
            }
            
            this.updateGyroscopeButton(this.gyro.isActive);
        }
    }
    
    updateGyroscopeButton(isActive) {
        const button = this.section.querySelector('[data-cube-control="gyroscope"]');
        if (!button) return;
        
        if (isActive) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    }
    
    animateButtonClick(action) {
        const button = this.section.querySelector(`[data-cube-control="${action}"]`);
        if (!button) return;
        
        button.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    }
    
    /* ============================================
       Keyboard Controls
       ============================================ */
    
    setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            if (!this.isInViewport()) return;
            
            switch (e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.handleControlAction('rotate-left');
                    break;
                    
                case 'ArrowRight':
                    e.preventDefault();
                    this.handleControlAction('rotate-right');
                    break;
                    
                case 'ArrowUp':
                    e.preventDefault();
                    this.handleControlAction('rotate-up');
                    break;
                    
                case 'ArrowDown':
                    e.preventDefault();
                    this.handleControlAction('rotate-down');
                    break;
                    
                case ' ':
                    e.preventDefault();
                    this.handleControlAction('auto-rotate');
                    break;
                    
                case 'r':
                case 'R':
                    e.preventDefault();
                    this.handleControlAction('reset');
                    break;
            }
        });
    }
    
    isInViewport() {
        if (!this.section) return false;
        
        const rect = this.section.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    }
    
    /* ============================================
       Cube Animation Loop
       ============================================ */
    
    startCubeAnimation() {
        const animate = () => {
            // Auto-rotate if active
            if (this.autoRotate.isActive) {
                this.rotation.targetY += this.autoRotate.speed;
            }
            
            // Smooth interpolation
            this.rotation.x += (this.rotation.targetX - this.rotation.x) * 0.1;
            this.rotation.y += (this.rotation.targetY - this.rotation.y) * 0.1;
            
            // Apply rotation to cube
            if (this.cube) {
                this.cube.style.transform = `
                    rotateX(${this.rotation.x}deg)
                    rotateY(${this.rotation.y}deg)
                `;
            }
            
            // Update face visibility/brightness
            this.updateFaceVisibility();
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    /* ============================================
       Face Visibility
       ============================================ */
    
    updateFaceVisibility() {
        this.faces.forEach(face => {
            const faceTransform = face.getAttribute('data-face-transform');
            if (!faceTransform) return;
            
            // Calculate if face is facing camera
            const isFacing = this.isFaceFacingCamera(face);
            
            // Update opacity based on visibility
            if (isFacing) {
                face.style.opacity = '1';
                face.style.filter = 'brightness(1)';
            } else {
                face.style.opacity = '0.3';
                face.style.filter = 'brightness(0.5)';
            }
        });
    }
    
    isFaceFacingCamera(face) {
        // Simple heuristic based on face name
        const faceName = face.getAttribute('data-face');
        if (!faceName) return true;
        
        const rotX = this.rotation.x;
        const rotY = this.rotation.y % 360;
        
        // Normalize rotation
        const normalizedY = ((rotY % 360) + 360) % 360;
        
        switch (faceName) {
            case 'front':
                return normalizedY > 315 || normalizedY < 45;
            case 'back':
                return normalizedY > 135 && normalizedY < 225;
            case 'right':
                return normalizedY > 45 && normalizedY < 135;
            case 'left':
                return normalizedY > 225 && normalizedY < 315;
            case 'top':
                return rotX < -30;
            case 'bottom':
                return rotX > 30;
            default:
                return true;
        }
    }
    
    /* ============================================
       Background Animation
       ============================================ */
    
    setupBackgroundAnimation() {
        const ctx = this.backgroundCanvas.getContext('2d');
        
        // Set canvas size
        this.backgroundCanvas.width = this.backgroundCanvas.offsetWidth;
        this.backgroundCanvas.height = this.backgroundCanvas.offsetHeight;
        
        // Handle resize
        window.addEventListener('resize', () => {
            this.backgroundCanvas.width = this.backgroundCanvas.offsetWidth;
            this.backgroundCanvas.height = this.backgroundCanvas.offsetHeight;
        });
        
        this.backgroundAnimation = {
            isActive: false
        };
        
        const animate = () => {
            if (!this.backgroundAnimation.isActive) {
                requestAnimationFrame(animate);
                return;
            }
            
            ctx.clearRect(0, 0, this.backgroundCanvas.width, this.backgroundCanvas.height);
            
            this.gradientTime += 0.005;
            
            // Create animated gradient
            const gradient = ctx.createLinearGradient(
                0, 0,
                this.backgroundCanvas.width,
                this.backgroundCanvas.height
            );
            
            const hue1 = (this.gradientTime * 50) % 360;
            const hue2 = (this.gradientTime * 50 + 120) % 360;
            const hue3 = (this.gradientTime * 50 + 240) % 360;
            
            gradient.addColorStop(0, `hsla(${hue1}, 70%, 50%, 0.1)`);
            gradient.addColorStop(0.5, `hsla(${hue2}, 70%, 50%, 0.1)`);
            gradient.addColorStop(1, `hsla(${hue3}, 70%, 50%, 0.1)`);
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, this.backgroundCanvas.width, this.backgroundCanvas.height);
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    reset() {
        this.rotation.x = -20;
        this.rotation.y = 30;
        this.rotation.targetX = -20;
        this.rotation.targetY = 30;
        this.autoRotate.isActive = false;
        this.gyro.isActive = false;
        
        this.updateAutoRotateButton();
        this.updateGyroscopeButton(false);
    }
    
    rotateTo(x, y) {
        this.rotation.targetX = x;
        this.rotation.targetY = y;
        this.autoRotate.isActive = false;
    }
    
    enableAutoRotate() {
        this.autoRotate.isActive = true;
        this.updateAutoRotateButton();
    }
    
    disableAutoRotate() {
        this.autoRotate.isActive = false;
        this.updateAutoRotateButton();
    }
}

/* ============================================
   Initialize Cube Section
   ============================================ */

let cubeInstance = null;

function initCubeSection() {
    if (cubeInstance) return cubeInstance;
    cubeInstance = new CubeSection();
    return cubeInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCubeSection);
} else {
    initCubeSection();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!cubeInstance) {
        initCubeSection();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CubeSection;
}

// Export instance getter
window.getCubeSection = () => cubeInstance;