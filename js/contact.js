/* ============================================
   Contact Section - Цифровая Вселенная
   ============================================ */

class ContactSection {
    constructor() {
        this.section = document.querySelector('.contact-section');
        if (!this.section) return;
        
        this.title = this.section.querySelector('.contact-title');
        this.form = this.section.querySelector('.contact-form');
        this.fields = this.section.querySelectorAll('.contact-field');
        this.inputs = this.section.querySelectorAll('.contact-input, .contact-textarea, .contact-select');
        this.submitButton = this.section.querySelector('.contact-submit');
        this.contactInfo = this.section.querySelectorAll('.contact-info-item');
        this.socialLinks = this.section.querySelectorAll('.contact-social-link');
        
        this.isAnimated = false;
        this.isSubmitting = false;
        this.validationRules = {
            name: {
                required: true,
                minLength: 2,
                pattern: /^[а-яА-ЯёЁa-zA-Z\s-]+$/,
                message: 'Введите корректное имя'
            },
            email: {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Введите корректный email'
            },
            subject: {
                required: true,
                message: 'Выберите тему сообщения'
            },
            message: {
                required: true,
                minLength: 10,
                message: 'Сообщение должно содержать минимум 10 символов'
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupFormValidation();
        this.setupFloatingLabels();
        this.setupSubmitHandler();
        this.setupFieldAnimations();
        this.setupContactInfoAnimations();
        this.setupSocialLinksAnimations();
    }
    
    /* ============================================
       Intersection Observer
       ============================================ */
    
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.2
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isAnimated) {
                    this.isAnimated = true;
                    this.animateSection();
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
        // Animate title with scanning line effect
        this.animateTitleWithScan();
        
        // Animate form fields
        setTimeout(() => {
            this.animateFormFields();
        }, 800);
        
        // Animate contact info
        setTimeout(() => {
            this.animateContactInfo();
        }, 1200);
        
        // Animate social links
        setTimeout(() => {
            this.animateSocialLinks();
        }, 1600);
    }
    
    animateTitleWithScan() {
        if (!this.title) return;
        
        // Create scanning line
        const scanLine = document.createElement('div');
        scanLine.className = 'contact-title-scan';
        scanLine.style.position = 'absolute';
        scanLine.style.top = '0';
        scanLine.style.left = '0';
        scanLine.style.width = '100%';
        scanLine.style.height = '2px';
        scanLine.style.background = 'linear-gradient(90deg, transparent, var(--color-neon-cyan), transparent)';
        scanLine.style.boxShadow = '0 0 20px var(--color-neon-cyan)';
        
        this.title.style.position = 'relative';
        this.title.style.overflow = 'hidden';
        this.title.appendChild(scanLine);
        
        // Hide title text initially
        const titleText = this.title.textContent;
        this.title.style.color = 'transparent';
        
        // Animate scan line from top to bottom
        scanLine.style.transition = 'transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        scanLine.style.transform = 'translateY(0)';
        
        requestAnimationFrame(() => {
            scanLine.style.transform = `translateY(${this.title.offsetHeight}px)`;
        });
        
        // Reveal text progressively
        let revealedChars = 0;
        const totalChars = titleText.length;
        const revealInterval = 1000 / totalChars;
        
        const revealText = setInterval(() => {
            revealedChars++;
            const revealed = titleText.substring(0, revealedChars);
            const hidden = titleText.substring(revealedChars);
            
            this.title.innerHTML = `
                <span style="color: var(--color-text-primary)">${revealed}</span>
                <span style="color: transparent">${hidden}</span>
            `;
            
            if (revealedChars >= totalChars) {
                clearInterval(revealText);
                this.title.textContent = titleText;
                this.title.style.color = '';
                
                // Remove scan line
                setTimeout(() => {
                    scanLine.remove();
                }, 200);
            }
        }, revealInterval);
    }
    
    animateFormFields() {
        this.fields.forEach((field, index) => {
            field.style.opacity = '0';
            field.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                field.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    field.style.opacity = '1';
                    field.style.transform = 'translateY(0)';
                });
            }, index * 100);
        });
        
        // Animate submit button
        if (this.submitButton) {
            setTimeout(() => {
                this.submitButton.style.opacity = '0';
                this.submitButton.style.transform = 'scale(0.8)';
                this.submitButton.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                
                requestAnimationFrame(() => {
                    this.submitButton.style.opacity = '1';
                    this.submitButton.style.transform = 'scale(1)';
                });
            }, this.fields.length * 100);
        }
    }
    
    animateContactInfo() {
        this.contactInfo.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                });
            }, index * 150);
        });
    }
    
    animateSocialLinks() {
        this.socialLinks.forEach((link, index) => {
            link.style.opacity = '0';
            link.style.transform = 'scale(0) rotate(-180deg)';
            
            setTimeout(() => {
                link.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                
                requestAnimationFrame(() => {
                    link.style.opacity = '1';
                    link.style.transform = 'scale(1) rotate(0deg)';
                });
            }, index * 100);
        });
    }
    
    /* ============================================
       Floating Labels
       ============================================ */
    
    setupFloatingLabels() {
        this.inputs.forEach(input => {
            const field = input.closest('.contact-field');
            if (!field) return;
            
            const label = field.querySelector('.contact-label');
            if (!label) return;
            
            // Check initial state
            this.updateFloatingLabel(input, label);
            
            // Focus event
            input.addEventListener('focus', () => {
                this.handleInputFocus(input, field, label);
            });
            
            // Blur event
            input.addEventListener('blur', () => {
                this.handleInputBlur(input, field, label);
            });
            
            // Input event
            input.addEventListener('input', () => {
                this.updateFloatingLabel(input, label);
                this.clearFieldError(field);
            });
        });
    }
    
    updateFloatingLabel(input, label) {
        if (input.value.trim() !== '' || input === document.activeElement) {
            label.classList.add('floating');
        } else {
            label.classList.remove('floating');
        }
    }
    
    handleInputFocus(input, field, label) {
        label.classList.add('floating');
        field.classList.add('focused');
        
        // Animate focus line
        const focusLine = field.querySelector('.contact-focus-line');
        if (focusLine) {
            focusLine.style.width = '100%';
        }
    }
    
    handleInputBlur(input, field, label) {
        field.classList.remove('focused');
        
        // Update floating state
        this.updateFloatingLabel(input, label);
        
        // Reset focus line
        const focusLine = field.querySelector('.contact-focus-line');
        if (focusLine) {
            focusLine.style.width = '0';
        }
        
        // Validate field
        this.validateField(input);
    }
    
    /* ============================================
       Form Validation
       ============================================ */
    
    setupFormValidation() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
    }
    
    validateField(input) {
        const fieldName = input.getAttribute('name');
        const rules = this.validationRules[fieldName];
        
        if (!rules) return true;
        
        const value = input.value.trim();
        const field = input.closest('.contact-field');
        
        // Required check
        if (rules.required && value === '') {
            this.showFieldError(field, rules.message || 'Это поле обязательно');
            return false;
        }
        
        // Min length check
        if (rules.minLength && value.length < rules.minLength) {
            this.showFieldError(field, rules.message || `Минимум ${rules.minLength} символов`);
            return false;
        }
        
        // Pattern check
        if (rules.pattern && !rules.pattern.test(value)) {
            this.showFieldError(field, rules.message || 'Некорректный формат');
            return false;
        }
        
        // Clear error if valid
        this.clearFieldError(field);
        return true;
    }
    
    validateForm() {
        let isValid = true;
        
        this.inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    showFieldError(field, message) {
        if (!field) return;
        
        field.classList.add('error');
        
        // Shake animation
        field.style.animation = 'contactFieldShake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)';
        
        setTimeout(() => {
            field.style.animation = '';
        }, 500);
        
        // Show error message
        let errorMessage = field.querySelector('.contact-error-message');
        if (!errorMessage) {
            errorMessage = document.createElement('div');
            errorMessage.className = 'contact-error-message';
            field.appendChild(errorMessage);
        }
        
        errorMessage.textContent = message;
        errorMessage.style.opacity = '1';
        errorMessage.style.transform = 'translateY(0)';
    }
    
    clearFieldError(field) {
        if (!field) return;
        
        field.classList.remove('error');
        
        const errorMessage = field.querySelector('.contact-error-message');
        if (errorMessage) {
            errorMessage.style.opacity = '0';
            errorMessage.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                errorMessage.remove();
            }, 300);
        }
    }
    
    /* ============================================
       Form Submission
       ============================================ */
    
    setupSubmitHandler() {
        if (!this.submitButton) return;
        
        // Hover effect
        this.submitButton.addEventListener('mouseenter', () => {
            this.handleSubmitHover(true);
        });
        
        this.submitButton.addEventListener('mouseleave', () => {
            this.handleSubmitHover(false);
        });
    }
    
    handleSubmitHover(isHovering) {
        const gradient = this.submitButton.querySelector('.contact-submit-gradient');
        if (!gradient) return;
        
        if (isHovering) {
            gradient.style.animationDuration = '1s';
        } else {
            gradient.style.animationDuration = '2s';
        }
    }
    
    async handleFormSubmit() {
        if (this.isSubmitting) return;
        
        // Validate form
        if (!this.validateForm()) {
            return;
        }
        
        this.isSubmitting = true;
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        // Animate button to loading state
        this.animateButtonToLoading();
        
        // Simulate API call
        await this.simulateFormSubmission(data);
        
        // Animate button to success state
        this.animateButtonToSuccess();
        
        // Reset form after delay
        setTimeout(() => {
            this.resetForm();
        }, 3000);
    }
    
    animateButtonToLoading() {
        if (!this.submitButton) return;
        
        const buttonText = this.submitButton.querySelector('.contact-submit-text');
        const buttonLoader = this.submitButton.querySelector('.contact-submit-loader');
        
        // Shrink button to circle
        this.submitButton.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        this.submitButton.style.width = '60px';
        this.submitButton.style.borderRadius = '50%';
        
        // Hide text
        if (buttonText) {
            buttonText.style.opacity = '0';
        }
        
        // Show loader
        if (buttonLoader) {
            setTimeout(() => {
                buttonLoader.style.display = 'block';
                buttonLoader.style.opacity = '1';
            }, 200);
        }
    }
    
    async simulateFormSubmission(data) {
        // Simulate network delay
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 2000);
        });
    }
    
    animateButtonToSuccess() {
        if (!this.submitButton) return;
        
        const buttonLoader = this.submitButton.querySelector('.contact-submit-loader');
        const buttonSuccess = this.submitButton.querySelector('.contact-submit-success');
        
        // Hide loader
        if (buttonLoader) {
            buttonLoader.style.opacity = '0';
            setTimeout(() => {
                buttonLoader.style.display = 'none';
            }, 300);
        }
        
        // Show success checkmark
        if (buttonSuccess) {
            setTimeout(() => {
                buttonSuccess.style.display = 'block';
                buttonSuccess.style.opacity = '1';
                buttonSuccess.style.transform = 'scale(1)';
            }, 300);
        }
        
        // Change button color
        this.submitButton.style.background = 'var(--color-success, #00ff88)';
        
        // Expand button with success text
        setTimeout(() => {
            this.submitButton.style.width = '';
            this.submitButton.style.borderRadius = '';
            
            const buttonText = this.submitButton.querySelector('.contact-submit-text');
            if (buttonText) {
                buttonText.textContent = 'Отправлено!';
                buttonText.style.opacity = '1';
            }
        }, 800);
    }
    
    resetForm() {
        if (!this.form || !this.submitButton) return;
        
        // Reset form fields
        this.form.reset();
        
        // Reset floating labels
        this.inputs.forEach(input => {
            const field = input.closest('.contact-field');
            const label = field?.querySelector('.contact-label');
            if (label) {
                label.classList.remove('floating');
            }
        });
        
        // Reset button
        const buttonText = this.submitButton.querySelector('.contact-submit-text');
        const buttonSuccess = this.submitButton.querySelector('.contact-submit-success');
        
        this.submitButton.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        this.submitButton.style.background = '';
        
        if (buttonSuccess) {
            buttonSuccess.style.opacity = '0';
            buttonSuccess.style.transform = 'scale(0)';
            setTimeout(() => {
                buttonSuccess.style.display = 'none';
            }, 400);
        }
        
        if (buttonText) {
            buttonText.textContent = 'Отправить сообщение';
        }
        
        this.isSubmitting = false;
    }
    
    /* ============================================
       Field Animations
       ============================================ */
    
    setupFieldAnimations() {
        this.fields.forEach(field => {
            const input = field.querySelector('.contact-input, .contact-textarea, .contact-select');
            if (!input) return;
            
            // Create focus line if it doesn't exist
            if (!field.querySelector('.contact-focus-line')) {
                const focusLine = document.createElement('div');
                focusLine.className = 'contact-focus-line';
                field.appendChild(focusLine);
            }
        });
    }
    
    /* ============================================
       Contact Info Animations
       ============================================ */
    
    setupContactInfoAnimations() {
        this.contactInfo.forEach(item => {
            const icon = item.querySelector('.contact-info-icon');
            if (!icon) return;
            
            item.addEventListener('mouseenter', () => {
                this.animateContactInfoIcon(icon, true);
            });
            
            item.addEventListener('mouseleave', () => {
                this.animateContactInfoIcon(icon, false);
            });
        });
    }
    
    animateContactInfoIcon(icon, isHovering) {
        if (isHovering) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.filter = 'drop-shadow(0 0 10px currentColor)';
        } else {
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.filter = '';
        }
    }
    
    /* ============================================
       Social Links Animations
       ============================================ */
    
    setupSocialLinksAnimations() {
        this.socialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.animateSocialLink(link, true);
            });
            
            link.addEventListener('mouseleave', () => {
                this.animateSocialLink(link, false);
            });
        });
    }
    
    animateSocialLink(link, isHovering) {
        if (isHovering) {
            link.style.transform = 'translateY(-5px) scale(1.1)';
            link.style.boxShadow = '0 10px 30px rgba(0, 212, 255, 0.5)';
        } else {
            link.style.transform = 'translateY(0) scale(1)';
            link.style.boxShadow = '';
        }
    }
}

/* ============================================
   Initialize Contact Section
   ============================================ */

let contactSectionInstance = null;

function initContactSection() {
    if (contactSectionInstance) return contactSectionInstance;
    contactSectionInstance = new ContactSection();
    return contactSectionInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactSection);
} else {
    initContactSection();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!contactSectionInstance) {
        initContactSection();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContactSection;
}

// Export instance getter
window.getContactSection = () => contactSectionInstance;