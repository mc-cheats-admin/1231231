/* ============================================
   Testimonials Section - Цифровая Вселенная
   ============================================ */

class TestimonialsSection {
    constructor() {
        this.section = document.querySelector('.testimonials-section');
        if (!this.section) return;
        
        this.carousel = this.section.querySelector('.testimonials-carousel');
        this.slidesContainer = this.section.querySelector('.testimonials-slides');
        this.slides = this.section.querySelectorAll('.testimonial-slide');
        this.dotsContainer = this.section.querySelector('.testimonials-dots');
        this.dots = [];
        this.prevButton = this.section.querySelector('.testimonials-prev');
        this.nextButton = this.section.querySelector('.testimonials-next');
        this.backgroundCanvas = this.section.querySelector('.testimonials-background');
        
        this.currentSlide = 0;
        this.isAnimating = false;
        this.autoplayInterval = null;
        this.autoplayDelay = 5000;
        this.isAutoplayActive = true;
        
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.touchStartY = 0;
        this.touchEndY = 0;
        
        this.testimonials = this.extractTestimonialData();
        
        this.backgroundAnimation = null;
        this.ripples = [];
        
        this.init();
    }
    
    init() {
        if (this.slides.length === 0) return;
        
        this.createDots();
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.initializeSlides();
        this.startAutoplay();
        
        if (this.backgroundCanvas) {
            this.setupBackgroundAnimation();
        }
    }
    
    /* ============================================
       Extract Testimonial Data
       ============================================ */
    
    extractTestimonialData() {
        const data = [];
        
        this.slides.forEach((slide, index) => {
            const quote = slide.querySelector('.testimonial-quote')?.textContent || '';
            const author = slide.querySelector('.testimonial-author')?.textContent || `Автор ${index + 1}`;
            const position = slide.querySelector('.testimonial-position')?.textContent || 'Должность';
            const avatar = slide.querySelector('.testimonial-avatar');
            const gradient = avatar ? window.getComputedStyle(avatar).background : '';
            
            data.push({
                quote,
                author,
                position,
                gradient,
                element: slide
            });
        });
        
        return data;
    }
    
    /* ============================================
       Initialize Slides
       ============================================ */
    
    initializeSlides() {
        this.slides.forEach((slide, index) => {
            if (index === 0) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
            
            // Set initial 3D transform
            slide.style.transform = 'translateX(0) rotateY(0deg) scale(1)';
            slide.style.opacity = index === 0 ? '1' : '0';
            slide.style.zIndex = index === 0 ? '10' : '1';
        });
        
        this.updateDots();
    }
    
    /* ============================================
       Dots Navigation
       ============================================ */
    
    createDots() {
        if (!this.dotsContainer) return;
        
        this.dotsContainer.innerHTML = '';
        this.dots = [];
        
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'testimonial-dot';
            dot.setAttribute('aria-label', `Перейти к отзыву ${index + 1}`);
            
            if (index === 0) {
                dot.classList.add('active');
            }
            
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });
            
            this.dotsContainer.appendChild(dot);
            this.dots.push(dot);
        });
    }
    
    updateDots() {
        this.dots.forEach((dot, index) => {
            if (index === this.currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    /* ============================================
       Event Listeners
       ============================================ */
    
    setupEventListeners() {
        // Navigation buttons
        if (this.prevButton) {
            this.prevButton.addEventListener('click', () => {
                this.previousSlide();
            });
        }
        
        if (this.nextButton) {
            this.nextButton.addEventListener('click', () => {
                this.nextSlide();
            });
        }
        
        // Touch events
        if (this.carousel) {
            this.carousel.addEventListener('touchstart', (e) => {
                this.handleTouchStart(e);
            }, { passive: true });
            
            this.carousel.addEventListener('touchmove', (e) => {
                this.handleTouchMove(e);
            }, { passive: true });
            
            this.carousel.addEventListener('touchend', () => {
                this.handleTouchEnd();
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isInViewport()) return;
            
            if (e.key === 'ArrowLeft') {
                this.previousSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });
        
        // Pause autoplay on hover
        if (this.carousel) {
            this.carousel.addEventListener('mouseenter', () => {
                this.pauseAutoplay();
            });
            
            this.carousel.addEventListener('mouseleave', () => {
                this.resumeAutoplay();
            });
        }
    }
    
    /* ============================================
       Touch Handlers
       ============================================ */
    
    handleTouchStart(e) {
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
    }
    
    handleTouchMove(e) {
        this.touchEndX = e.touches[0].clientX;
        this.touchEndY = e.touches[0].clientY;
    }
    
    handleTouchEnd() {
        const deltaX = this.touchStartX - this.touchEndX;
        const deltaY = this.touchStartY - this.touchEndY;
        
        // Check if horizontal swipe is dominant
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            if (deltaX > 0) {
                // Swipe left - next slide
                this.nextSlide();
            } else {
                // Swipe right - previous slide
                this.previousSlide();
            }
        }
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
                if (entry.isIntersecting) {
                    this.resumeAutoplay();
                    if (this.backgroundAnimation) {
                        this.backgroundAnimation.isActive = true;
                    }
                } else {
                    this.pauseAutoplay();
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
    
    isInViewport() {
        if (!this.section) return false;
        
        const rect = this.section.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
    }
    
    /* ============================================
       Slide Navigation
       ============================================ */
    
    nextSlide() {
        if (this.isAnimating) return;
        
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }
    
    previousSlide() {
        if (this.isAnimating) return;
        
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }
    
    goToSlide(index) {
        if (this.isAnimating || index === this.currentSlide) return;
        
        this.isAnimating = true;
        
        const currentSlideElement = this.slides[this.currentSlide];
        const nextSlideElement = this.slides[index];
        
        // Determine direction
        const direction = index > this.currentSlide ? 1 : -1;
        
        // Animate transition
        this.animate3DTransition(currentSlideElement, nextSlideElement, direction);
        
        // Morph avatars
        this.morphAvatars(this.currentSlide, index);
        
        // Update current slide
        this.currentSlide = index;
        
        // Update dots
        this.updateDots();
        
        // Reset autoplay
        this.resetAutoplay();
        
        // Animation complete
        setTimeout(() => {
            this.isAnimating = false;
        }, 800);
    }
    
    /* ============================================
       3D Card Flip Animation
       ============================================ */
    
    animate3DTransition(currentSlide, nextSlide, direction) {
        // Current slide - flip out
        currentSlide.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        currentSlide.style.transform = `translateX(${-direction * 100}%) rotateY(${direction * 90}deg) scale(0.8)`;
        currentSlide.style.opacity = '0';
        currentSlide.style.zIndex = '1';
        
        // Next slide - prepare
        nextSlide.style.transition = 'none';
        nextSlide.style.transform = `translateX(${direction * 100}%) rotateY(${-direction * 90}deg) scale(0.8)`;
        nextSlide.style.opacity = '0';
        nextSlide.style.zIndex = '10';
        
        // Trigger reflow
        nextSlide.offsetHeight;
        
        // Next slide - flip in
        requestAnimationFrame(() => {
            nextSlide.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            nextSlide.style.transform = 'translateX(0) rotateY(0deg) scale(1)';
            nextSlide.style.opacity = '1';
        });
        
        // Update active class
        setTimeout(() => {
            currentSlide.classList.remove('active');
            nextSlide.classList.add('active');
        }, 400);
    }
    
    /* ============================================
       Avatar Morphing
       ============================================ */
    
    morphAvatars(fromIndex, toIndex) {
        const fromAvatar = this.slides[fromIndex].querySelector('.testimonial-avatar');
        const toAvatar = this.slides[toIndex].querySelector('.testimonial-avatar');
        
        if (!fromAvatar || !toAvatar) return;
        
        // Get gradient colors
        const fromGradient = this.testimonials[fromIndex].gradient;
        const toGradient = this.testimonials[toIndex].gradient;
        
        // Create morphing overlay
        const morphOverlay = document.createElement('div');
        morphOverlay.className = 'avatar-morph-overlay';
        morphOverlay.style.position = 'absolute';
        morphOverlay.style.top = '0';
        morphOverlay.style.left = '0';
        morphOverlay.style.width = '100%';
        morphOverlay.style.height = '100%';
        morphOverlay.style.borderRadius = '50%';
        morphOverlay.style.background = fromGradient;
        morphOverlay.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        morphOverlay.style.zIndex = '100';
        
        this.carousel.appendChild(morphOverlay);
        
        // Position overlay over from avatar
        const fromRect = fromAvatar.getBoundingClientRect();
        const carouselRect = this.carousel.getBoundingClientRect();
        
        morphOverlay.style.width = `${fromRect.width}px`;
        morphOverlay.style.height = `${fromRect.height}px`;
        morphOverlay.style.left = `${fromRect.left - carouselRect.left}px`;
        morphOverlay.style.top = `${fromRect.top - carouselRect.top}px`;
        
        // Trigger morph
        requestAnimationFrame(() => {
            const toRect = toAvatar.getBoundingClientRect();
            
            morphOverlay.style.background = toGradient;
            morphOverlay.style.width = `${toRect.width}px`;
            morphOverlay.style.height = `${toRect.height}px`;
            morphOverlay.style.left = `${toRect.left - carouselRect.left}px`;
            morphOverlay.style.top = `${toRect.top - carouselRect.top}px`;
            morphOverlay.style.opacity = '0';
        });
        
        // Remove overlay after animation
        setTimeout(() => {
            morphOverlay.remove();
        }, 800);
    }
    
    /* ============================================
       Autoplay
       ============================================ */
    
    startAutoplay() {
        if (!this.isAutoplayActive) return;
        
        this.autoplayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoplayDelay);
    }
    
    pauseAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }
    
    resumeAutoplay() {
        if (!this.isAutoplayActive) return;
        
        this.pauseAutoplay();
        this.startAutoplay();
    }
    
    resetAutoplay() {
        this.pauseAutoplay();
        this.startAutoplay();
    }
    
    /* ============================================
       Background Animation - Concentric Circles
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
        
        // Animation state
        this.backgroundAnimation = {
            isActive: true,
            time: 0,
            circles: [],
            maxCircles: 15,
            centerX: this.backgroundCanvas.width / 2,
            centerY: this.backgroundCanvas.height / 2
        };
        
        // Create circles
        for (let i = 0; i < this.backgroundAnimation.maxCircles; i++) {
            this.backgroundAnimation.circles.push({
                radius: (i + 1) * 40,
                speed: 0.5 + i * 0.1,
                opacity: 0.3 - (i * 0.015),
                phase: (i * Math.PI * 2) / this.backgroundAnimation.maxCircles
            });
        }
        
        // Start animation
        this.animateBackground();
    }
    
    animateBackground() {
        if (!this.backgroundCanvas || !this.backgroundAnimation) return;
        
        const ctx = this.backgroundCanvas.getContext('2d');
        const anim = this.backgroundAnimation;
        
        const animate = () => {
            if (!anim.isActive) {
                requestAnimationFrame(animate);
                return;
            }
            
            // Clear canvas
            ctx.clearRect(0, 0, this.backgroundCanvas.width, this.backgroundCanvas.height);
            
            // Update time
            anim.time += 0.01;
            
            // Update center position
            anim.centerX = this.backgroundCanvas.width / 2;
            anim.centerY = this.backgroundCanvas.height / 2;
            
            // Draw circles
            anim.circles.forEach((circle, index) => {
                // Pulsating radius
                const pulse = Math.sin(anim.time * circle.speed + circle.phase) * 10;
                const currentRadius = circle.radius + pulse;
                
                // Gradient
                const gradient = ctx.createRadialGradient(
                    anim.centerX, anim.centerY, currentRadius - 20,
                    anim.centerX, anim.centerY, currentRadius + 20
                );
                
                gradient.addColorStop(0, `rgba(255, 215, 0, 0)`);
                gradient.addColorStop(0.5, `rgba(255, 215, 0, ${circle.opacity})`);
                gradient.addColorStop(1, `rgba(255, 215, 0, 0)`);
                
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(anim.centerX, anim.centerY, currentRadius, 0, Math.PI * 2);
                ctx.stroke();
            });
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    destroy() {
        this.pauseAutoplay();
        
        if (this.backgroundAnimation) {
            this.backgroundAnimation.isActive = false;
        }
    }
    
    reset() {
        this.currentSlide = 0;
        this.initializeSlides();
        this.resetAutoplay();
    }
}

/* ============================================
   Initialize Testimonials Section
   ============================================ */

let testimonialsInstance = null;

function initTestimonials() {
    if (testimonialsInstance) return testimonialsInstance;
    testimonialsInstance = new TestimonialsSection();
    return testimonialsInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTestimonials);
} else {
    initTestimonials();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!testimonialsInstance) {
        initTestimonials();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TestimonialsSection;
}

// Export instance getter
window.getTestimonials = () => testimonialsInstance;