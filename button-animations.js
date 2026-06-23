// Button Animation Script for All Pages
// This script adds interactive animations to buttons

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all button animations
    initializeButtonAnimations();
    
    // Add click animations to all buttons
    addClickAnimations();
    
    // Add hover animations to specific button types
    addHoverAnimations();
    
    // Add scroll animations for buttons
    addScrollAnimations();
    
    // Add scroll reveal animations for all elements
    addScrollRevealAnimations();
    
    // Add ripple effect to buttons
    addRippleEffect();
});

function initializeButtonAnimations() {
    console.log('Initializing button animations...');
    
    // Add animation classes to specific buttons
    const bookButtons = document.querySelectorAll('.btn-custom, a[href*="book.html"]');
    bookButtons.forEach(button => {
        if (button.textContent.toLowerCase().includes('book') || 
            button.textContent.toLowerCase().includes('appointment') ||
            button.classList.contains('btn-custom')) {
            button.classList.add('btn-animate-pulse-primary');
            button.classList.add('btn-hover-bounce');
        }
    });
    
    // Add animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.btn-lg, .btn-primary, .cta-button');
    ctaButtons.forEach(button => {
        if (!button.classList.contains('btn-custom')) {
            button.classList.add('btn-animate-slide-up');
            button.classList.add('btn-hover-grow');
        }
    });
    
    // Add animation to form submit buttons
    const submitButtons = document.querySelectorAll('button[type="submit"], input[type="submit"]');
    submitButtons.forEach(button => {
        button.classList.add('btn-animate-scale');
        button.classList.add('btn-click');
    });
    
    // Add animation to navigation buttons
    const navButtons = document.querySelectorAll('.nav-button, .nav-link');
    navButtons.forEach(button => {
        button.classList.add('nav-button');
    });
}

function addClickAnimations() {
    // Add click animation to all buttons
    document.addEventListener('click', function(e) {
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' && e.target.classList.contains('btn') ||
            e.target.type === 'submit') {
            
            const button = e.target;
            
            // Add click animation class
            button.classList.add('btn-click');
            
            // Remove animation class after animation completes
            setTimeout(() => {
                button.classList.remove('btn-click');
            }, 200);
            
            // Add loading state for form submissions
            if (button.type === 'submit' || button.getAttribute('type') === 'submit') {
                button.classList.add('btn-loading');
                
                // Simulate loading state for 2 seconds, then remove
                setTimeout(() => {
                    button.classList.remove('btn-loading');
                }, 2000);
            }
        }
    });
}

function addHoverAnimations() {
    // Add specific hover effects based on button content
    document.querySelectorAll('button, a.btn').forEach(button => {
        const text = button.textContent.toLowerCase();
        
        // Different hover effects for different button types
        if (text.includes('help') || text.includes('emergency')) {
            button.classList.add('btn-animate-pulse');
            button.classList.add('btn-hover-shake');
        } else if (text.includes('learn') || text.includes('more') || text.includes('read')) {
            button.classList.add('btn-hover-grow');
        } else if (text.includes('contact') || text.includes('call') || text.includes('email')) {
            button.classList.add('btn-animate-glow');
        }
    });
}

function addScrollAnimations() {
    // Create Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const button = entry.target;
                
                // Add different entrance animations based on position
                const rect = button.getBoundingClientRect();
                
                if (rect.top < window.innerHeight / 2) {
                    button.classList.add('btn-animate-slide-up');
                } else {
                    button.classList.add('btn-animate-scale');
                }
                
                // Stop observing after animation
                observer.unobserve(button);
            }
        });
    }, observerOptions);
    
    // Observe all buttons in the main content area
    document.querySelectorAll('main button, main a.btn, .container button, .container a.btn').forEach(button => {
        observer.observe(button);
    });
}

function addScrollRevealAnimations() {
    // Create Intersection Observer for scroll reveal animations
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Handle data-animate elements
                if (element.hasAttribute('data-animate')) {
                    const animationClass = element.getAttribute('data-animate');
                    
                    // Show the element first
                    element.style.visibility = 'visible';
                    element.style.opacity = '1';
                    
                    // Add animation class
                    element.classList.add('animate__animated', animationClass);
                    
                    // Add visible class for CSS transitions
                    element.classList.add('animate-visible');
                    
                    // Stop observing after animation
                    observer.unobserve(element);
                }
                
                // Handle scroll-reveal elements
                if (element.classList.contains('scroll-reveal') || 
                    element.classList.contains('reveal-card')) {
                    
                    // Add active class for CSS transitions
                    element.classList.add('active');
                    element.classList.add('is-visible');
                    
                    // Stop observing after reveal
                    observer.unobserve(element);
                }
            }
        });
    }, observerOptions);
    
    // Observe all data-animate elements
    document.querySelectorAll('[data-animate]').forEach(element => {
        observer.observe(element);
    });
    
    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal, .reveal-card').forEach(element => {
        observer.observe(element);
    });
    
    // Also handle specific element types with custom animations
    document.querySelectorAll('.bento-card, .feature-box, .pillar-card, .team-card, .direct-card, .direct-row').forEach(element => {
        observer.observe(element);
    });
}

function addRippleEffect() {
    // Add ripple effect to buttons on click
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        // Check if target is a button or button-like element
        if (target.tagName === 'BUTTON' || 
            (target.tagName === 'A' && target.classList.contains('btn')) ||
            target.classList.contains('cta-button') ||
            target.classList.contains('form-button')) {
            
            // Create ripple element
            const ripple = document.createElement('span');
            const rect = target.getBoundingClientRect();
            
            // Calculate ripple position
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // Style the ripple
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            // Add custom ripple animation
            if (!document.querySelector('#ripple-styles')) {
                const style = document.createElement('style');
                style.id = 'ripple-styles';
                style.textContent = `
                    @keyframes ripple-animation {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // Add ripple to button
            target.style.position = 'relative';
            target.style.overflow = 'hidden';
            target.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
}

// Export functions for use in other scripts
window.ButtonAnimations = {
    initialize: initializeButtonAnimations,
    addClick: addClickAnimations,
    addHover: addHoverAnimations,
    addScroll: addScrollAnimations,
    addRipple: addRippleEffect
};