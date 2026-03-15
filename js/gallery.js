/* ============================================
   Gallery Section - Цифровая Вселенная
   ============================================ */

class GallerySection {
    constructor() {
        this.section = document.querySelector('.gallery-section');
        if (!this.section) return;
        
        this.title = this.section.querySelector('.gallery-title');
        this.filters = this.section.querySelectorAll('[data-gallery-filter]');
        this.grid = this.section.querySelector('[data-gallery-grid]');
        this.items = this.section.querySelectorAll('[data-gallery-item]');
        this.modal = null;
        this.modalOverlay = null;
        
        this.currentFilter = 'all';
        this.isAnimating = false;
        this.isModalOpen = false;
        this.currentModalItem = null;
        
        this.itemData = this.extractItemData();
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupFilters();
        this.setupItemClicks();
        this.createModal();
        this.setupKeyboardNavigation();
    }
    
    /* ============================================
       Extract Item Data
       ============================================ */
    
    extractItemData() {
        const data = [];
        
        this.items.forEach((item, index) => {
            const category = item.getAttribute('data-category') || 'design';
            const title = item.querySelector('.gallery-item-title')?.textContent || `Проект ${index + 1}`;
            const description = item.querySelector('.gallery-item-description')?.textContent || 'Описание проекта';
            const tags = item.getAttribute('data-tags')?.split(',') || ['дизайн', 'разработка'];
            const gradient = item.querySelector('.gallery-item-image')?.style.background || 'linear-gradient(135deg, var(--color-neon-blue), var(--color-neon-purple))';
            
            data.push({
                element: item,
                category,
                title,
                description,
                tags,
                gradient,
                index
            });
        });
        
        return data;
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
                if (entry.isIntersecting) {
                    this.animateTitle();
                    this.animateItems();
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        if (this.section) {
            observer.observe(this.section);
        }
    }
    
    /* ============================================
       Title Animation
       ============================================ */
    
    animateTitle() {
        if (!this.title) return;
        
        // Split animation - top and bottom halves
        const titleText = this.title.textContent;
        const midPoint = Math.floor(titleText.length / 2);
        
        const topHalf = document.createElement('span');
        topHalf.className = 'gallery-title-top';
        topHalf.textContent = titleText.substring(0, midPoint);
        topHalf.style.display = 'inline-block';
        topHalf.style.transform = 'translateY(-100%)';
        topHalf.style.opacity = '0';
        
        const bottomHalf = document.createElement('span');
        bottomHalf.className = 'gallery-title-bottom';
        bottomHalf.textContent = titleText.substring(midPoint);
        bottomHalf.style.display = 'inline-block';
        bottomHalf.style.transform = 'translateY(100%)';
        bottomHalf.style.opacity = '0';
        
        this.title.textContent = '';
        this.title.appendChild(topHalf);
        this.title.appendChild(bottomHalf);
        
        // Animate
        setTimeout(() => {
            topHalf.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            bottomHalf.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            requestAnimationFrame(() => {
                topHalf.style.transform = 'translateY(0)';
                topHalf.style.opacity = '1';
                bottomHalf.style.transform = 'translateY(0)';
                bottomHalf.style.opacity = '1';
            });
        }, 100);
    }
    
    /* ============================================
       Items Animation
       ============================================ */
    
    animateItems() {
        this.items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8) translateY(30px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1) translateY(0)';
                });
            }, index * 100);
        });
    }
    
    /* ============================================
       Filter System
       ============================================ */
    
    setupFilters() {
        this.filters.forEach(filter => {
            filter.addEventListener('click', () => {
                this.handleFilterClick(filter);
            });
        });
    }
    
    handleFilterClick(filter) {
        if (this.isAnimating) return;
        
        const filterValue = filter.getAttribute('data-gallery-filter');
        if (filterValue === this.currentFilter) return;
        
        // Update active filter
        this.filters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');
        
        this.currentFilter = filterValue;
        this.filterItems(filterValue);
    }
    
    filterItems(filterValue) {
        this.isAnimating = true;
        
        // Get visible and hidden items
        const visibleItems = [];
        const hiddenItems = [];
        
        this.itemData.forEach(data => {
            if (filterValue === 'all' || data.category === filterValue) {
                visibleItems.push(data);
            } else {
                hiddenItems.push(data);
            }
        });
        
        // Phase 1: Hide items that should be hidden
        hiddenItems.forEach((data, index) => {
            setTimeout(() => {
                data.element.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                data.element.style.opacity = '0';
                data.element.style.transform = 'scale(0)';
            }, index * 30);
        });
        
        // Phase 2: Rearrange and show visible items
        setTimeout(() => {
            // Hide all items temporarily
            this.items.forEach(item => {
                item.style.display = 'none';
            });
            
            // Show only visible items
            visibleItems.forEach(data => {
                data.element.style.display = 'block';
            });
            
            // Trigger reflow
            this.grid.offsetHeight;
            
            // Animate visible items into position
            visibleItems.forEach((data, index) => {
                setTimeout(() => {
                    data.element.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    data.element.style.opacity = '1';
                    data.element.style.transform = 'scale(1)';
                }, index * 80);
            });
            
            // Animation complete
            setTimeout(() => {
                this.isAnimating = false;
            }, visibleItems.length * 80 + 500);
            
        }, hiddenItems.length * 30 + 400);
    }
    
    /* ============================================
       Item Click Handlers
       ============================================ */
    
    setupItemClicks() {
        this.items.forEach(item => {
            item.addEventListener('click', () => {
                this.openModal(item);
            });
            
            // Hover effects
            item.addEventListener('mouseenter', () => {
                this.handleItemHover(item, true);
            });
            
            item.addEventListener('mouseleave', () => {
                this.handleItemHover(item, false);
            });
        });
    }
    
    handleItemHover(item, isHovering) {
        const image = item.querySelector('.gallery-item-image');
        const overlay = item.querySelector('.gallery-item-overlay');
        const content = item.querySelector('.gallery-item-content');
        const icon = item.querySelector('.gallery-item-icon');
        
        if (isHovering) {
            if (image) {
                image.style.transform = 'scale(1.1)';
            }
            if (overlay) {
                overlay.style.opacity = '1';
            }
            if (content) {
                content.style.transform = 'translateY(0)';
                content.style.opacity = '1';
            }
            if (icon) {
                icon.style.opacity = '1';
                icon.style.transform = 'translate(-50%, -50%) scale(1)';
            }
        } else {
            if (image) {
                image.style.transform = 'scale(1)';
            }
            if (overlay) {
                overlay.style.opacity = '0';
            }
            if (content) {
                content.style.transform = 'translateY(20px)';
                content.style.opacity = '0';
            }
            if (icon) {
                icon.style.opacity = '0';
                icon.style.transform = 'translate(-50%, -50%) scale(0.8)';
            }
        }
    }
    
    /* ============================================
       Modal System
       ============================================ */
    
    createModal() {
        // Create modal overlay
        this.modalOverlay = document.createElement('div');
        this.modalOverlay.className = 'gallery-modal-overlay';
        this.modalOverlay.addEventListener('click', () => {
            this.closeModal();
        });
        
        // Create modal
        this.modal = document.createElement('div');
        this.modal.className = 'gallery-modal';
        this.modal.innerHTML = `
            <button class="gallery-modal-close" aria-label="Закрыть">
                <svg viewBox="0 0 24 24" width="24" height="24">
                    <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </button>
            <div class="gallery-modal-image"></div>
            <div class="gallery-modal-content">
                <h3 class="gallery-modal-title"></h3>
                <p class="gallery-modal-description"></p>
                <div class="gallery-modal-tags"></div>
            </div>
        `;
        
        // Prevent modal click from closing
        this.modal.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        // Close button
        const closeButton = this.modal.querySelector('.gallery-modal-close');
        closeButton.addEventListener('click', () => {
            this.closeModal();
        });
        
        // Append to body
        document.body.appendChild(this.modalOverlay);
        document.body.appendChild(this.modal);
    }
    
    openModal(item) {
        if (this.isModalOpen) return;
        
        this.isModalOpen = true;
        this.currentModalItem = item;
        
        // Get item data
        const itemData = this.itemData.find(data => data.element === item);
        if (!itemData) return;
        
        // Get item position for FLIP animation
        const itemRect = item.getBoundingClientRect();
        
        // Populate modal content
        const modalImage = this.modal.querySelector('.gallery-modal-image');
        const modalTitle = this.modal.querySelector('.gallery-modal-title');
        const modalDescription = this.modal.querySelector('.gallery-modal-description');
        const modalTags = this.modal.querySelector('.gallery-modal-tags');
        
        modalImage.style.background = itemData.gradient;
        modalTitle.textContent = itemData.title;
        modalDescription.textContent = itemData.description;
        
        // Create tags
        modalTags.innerHTML = '';
        itemData.tags.forEach(tag => {
            const tagElement = document.createElement('span');
            tagElement.className = 'gallery-modal-tag';
            tagElement.textContent = tag.trim();
            modalTags.appendChild(tagElement);
        });
        
        // FLIP Animation - First
        this.modal.style.position = 'fixed';
        this.modal.style.top = `${itemRect.top}px`;
        this.modal.style.left = `${itemRect.left}px`;
        this.modal.style.width = `${itemRect.width}px`;
        this.modal.style.height = `${itemRect.height}px`;
        this.modal.style.opacity = '0';
        this.modal.style.transform = 'scale(1)';
        
        // Show modal and overlay
        this.modalOverlay.classList.add('active');
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // FLIP Animation - Last
        requestAnimationFrame(() => {
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            const modalWidth = Math.min(900, viewportWidth * 0.9);
            const modalHeight = Math.min(600, viewportHeight * 0.8);
            
            this.modal.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            this.modal.style.top = `${(viewportHeight - modalHeight) / 2}px`;
            this.modal.style.left = `${(viewportWidth - modalWidth) / 2}px`;
            this.modal.style.width = `${modalWidth}px`;
            this.modal.style.height = `${modalHeight}px`;
            this.modal.style.opacity = '1';
            this.modal.style.transform = 'scale(1)';
        });
        
        // Animate modal content
        setTimeout(() => {
            this.animateModalContent();
        }, 300);
    }
    
    closeModal() {
        if (!this.isModalOpen || !this.currentModalItem) return;
        
        // Get original item position for reverse FLIP animation
        const itemRect = this.currentModalItem.getBoundingClientRect();
        
        // FLIP Animation - Invert
        this.modal.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        this.modal.style.top = `${itemRect.top}px`;
        this.modal.style.left = `${itemRect.left}px`;
        this.modal.style.width = `${itemRect.width}px`;
        this.modal.style.height = `${itemRect.height}px`;
        this.modal.style.opacity = '0';
        
        // Hide overlay
        this.modalOverlay.classList.remove('active');
        
        // Clean up after animation
        setTimeout(() => {
            this.modal.classList.remove('active');
            this.isModalOpen = false;
            this.currentModalItem = null;
            document.body.style.overflow = '';
            
            // Reset modal content animations
            const modalContent = this.modal.querySelector('.gallery-modal-content');
            if (modalContent) {
                modalContent.style.opacity = '0';
                modalContent.style.transform = 'translateY(20px)';
            }
        }, 500);
    }
    
    animateModalContent() {
        const modalContent = this.modal.querySelector('.gallery-modal-content');
        const modalTitle = this.modal.querySelector('.gallery-modal-title');
        const modalDescription = this.modal.querySelector('.gallery-modal-description');
        const modalTags = this.modal.querySelectorAll('.gallery-modal-tag');
        
        // Animate content container
        if (modalContent) {
            modalContent.style.opacity = '0';
            modalContent.style.transform = 'translateY(20px)';
            modalContent.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            requestAnimationFrame(() => {
                modalContent.style.opacity = '1';
                modalContent.style.transform = 'translateY(0)';
            });
        }
        
        // Animate title
        if (modalTitle) {
            modalTitle.style.opacity = '0';
            modalTitle.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                modalTitle.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                modalTitle.style.opacity = '1';
                modalTitle.style.transform = 'translateY(0)';
            }, 100);
        }
        
        // Animate description
        if (modalDescription) {
            modalDescription.style.opacity = '0';
            modalDescription.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                modalDescription.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                modalDescription.style.opacity = '1';
                modalDescription.style.transform = 'translateY(0)';
            }, 200);
        }
        
        // Animate tags
        modalTags.forEach((tag, index) => {
            tag.style.opacity = '0';
            tag.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                tag.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                tag.style.opacity = '1';
                tag.style.transform = 'scale(1)';
            }, 300 + index * 50);
        });
    }
    
    /* ============================================
       Keyboard Navigation
       ============================================ */
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (!this.isModalOpen) return;
            
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }
    
    /* ============================================
       Public Methods
       ============================================ */
    
    filterBy(category) {
        const filter = Array.from(this.filters).find(f => 
            f.getAttribute('data-gallery-filter') === category
        );
        
        if (filter) {
            this.handleFilterClick(filter);
        }
    }
    
    reset() {
        this.currentFilter = 'all';
        this.filters.forEach(f => {
            if (f.getAttribute('data-gallery-filter') === 'all') {
                f.classList.add('active');
            } else {
                f.classList.remove('active');
            }
        });
        
        this.items.forEach(item => {
            item.style.display = 'block';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        });
        
        if (this.isModalOpen) {
            this.closeModal();
        }
    }
}

/* ============================================
   Initialize Gallery
   ============================================ */

let galleryInstance = null;

function initGallery() {
    if (galleryInstance) return galleryInstance;
    galleryInstance = new GallerySection();
    return galleryInstance;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
} else {
    initGallery();
}

// Initialize after preloader completes
window.addEventListener('preloaderComplete', () => {
    if (!galleryInstance) {
        initGallery();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GallerySection;
}

// Export instance getter
window.getGallery = () => galleryInstance;