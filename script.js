// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Button click handlers
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add click animation
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link, .footer-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Add smooth scroll behavior if needed
        });
    });

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.btn-get-quote, .btn-schedule, .btn-quote-free, .btn-book-slot, .btn-view-all, .btn-clutch-reviews, .btn-start-project, .btn-lets-discuss');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.opacity = '0.9';
            this.style.transition = 'opacity 0.2s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    });

    // Case study hover effects
    const caseStudyItems = document.querySelectorAll('.case-study-item');
    caseStudyItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const content = this.querySelector('.case-study-content');
            if (content) {
                content.style.opacity = '1';
                content.style.transition = 'opacity 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const content = this.querySelector('.case-study-content');
            if (content) {
                content.style.opacity = '0.8';
            }
        });
    });

    // Service accordion functionality - only one section open at a time
    const serviceListItems = document.querySelectorAll('.service-list-item');
    
    serviceListItems.forEach((item, index) => {
        const header = item.querySelector('.service-item-header');
        const body = item.querySelector('.service-item-body');
        
        if (header) {
            header.addEventListener('click', function(e) {
                e.preventDefault();
                const isActive = item.classList.contains('active');
                
                // Close all other items
                serviceListItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item with animation trigger
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    // Force reflow to ensure animation triggers
                    void item.offsetHeight;
                    item.classList.add('active');
                }
            });
        }
    });

    // Testimonials Carousel Functionality
    const testimonialsCarousel = document.querySelector('.testimonials-carousel');
    const testimonialsTrack = document.querySelector('.testimonials-track');
    const navArrowButtons = document.querySelectorAll('.nav-arrow-btn');
    
    if (testimonialsCarousel && testimonialsTrack) {
        // Calculate scroll distance (one card width + gap)
        const cardWidth = 380; // Base card width
        const gap = 24;
        const scrollDistance = cardWidth + gap;
        
        // Arrow button navigation - scroll forward
        navArrowButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                testimonialsCarousel.scrollBy({
                    left: scrollDistance,
                    behavior: 'smooth'
                });
            });
        });
        
        // Touch/swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        testimonialsCarousel.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        testimonialsCarousel.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - scroll right
                    testimonialsCarousel.scrollBy({
                        left: scrollDistance,
                        behavior: 'smooth'
                    });
                } else {
                    // Swipe right - scroll left
                    testimonialsCarousel.scrollBy({
                        left: -scrollDistance,
                        behavior: 'smooth'
                    });
                }
            }
        }
        
        // Mouse wheel horizontal scrolling
        testimonialsCarousel.addEventListener('wheel', function(e) {
            if (e.deltaY !== 0) {
                e.preventDefault();
                testimonialsCarousel.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }
});
