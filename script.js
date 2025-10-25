// ==========================================
// FLACO PROPERTIES - INTERACTIVE FEATURES
// ==========================================

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // NAVIGATION FUNCTIONALITY
    // ==========================================

    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });

    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');

    function highlightNavigation() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // HERO SLIDER
    // ==========================================

    const slides = document.querySelectorAll('.hero-slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    // Auto-advance slides every 5 seconds
    setInterval(nextSlide, 5000);

    // ==========================================
    // STATS COUNTER ANIMATION
    // ==========================================

    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    function animateStats() {
        if (hasAnimated) return;

        const statsSection = document.querySelector('.stats');
        const statsPosition = statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (statsPosition < screenPosition) {
            hasAnimated = true;

            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target;
                    }
                };

                updateCounter();
            });
        }
    }

    window.addEventListener('scroll', animateStats);

    // ==========================================
    // SCROLL ANIMATIONS (AOS-like effect)
    // ==========================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(element => {
        observer.observe(element);
    });

    // ==========================================
    // CONTACT FORM HANDLING
    // ==========================================

    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Show success message (in a real scenario, this would send to a server)
        showNotification('Thank you for your message! We will get back to you soon.', 'success');

        // Reset form
        this.reset();
    });

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');

    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;

        if (email) {
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            this.reset();
        }
    });

    // ==========================================
    // NOTIFICATION SYSTEM
    // ==========================================

    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '30px',
            padding: '1.5rem 2rem',
            background: type === 'success' ? '#FFD700' : '#000',
            color: type === 'success' ? '#000' : '#FFD700',
            fontWeight: '600',
            borderRadius: '0',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.16)',
            zIndex: '10000',
            maxWidth: '400px',
            animation: 'slideInRight 0.5s ease-out',
            fontSize: '0.95rem',
            letterSpacing: '0.05em'
        });

        // Add to document
        document.body.appendChild(notification);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 5000);
    }

    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ==========================================
    // PROPERTY CARD INTERACTIONS
    // ==========================================

    const viewBtns = document.querySelectorAll('.view-btn');

    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const propertyCard = this.closest('.property-card');
            const propertyName = propertyCard.querySelector('.property-name').textContent;
            const propertyLocation = propertyCard.querySelector('.property-location').textContent;

            // Create modal (simplified version)
            showPropertyModal(propertyName, propertyLocation);
        });
    });

    function showPropertyModal(name, location) {
        const modal = document.createElement('div');
        modal.className = 'property-modal';

        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <h2>${name}</h2>
                <p>${location}</p>
                <p style="margin-top: 1rem; color: #666;">For more information about this property, please contact us.</p>
                <a href="#contact" class="btn btn-primary" style="display: inline-block; margin-top: 2rem;">Get in Touch</a>
            </div>
        `;

        // Add styles
        const modalStyles = `
            .property-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10001;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                animation: fadeIn 0.3s ease-out;
            }

            .modal-content {
                position: relative;
                background: white;
                padding: 3rem;
                max-width: 600px;
                width: 90%;
                z-index: 1;
                animation: scaleIn 0.3s ease-out;
            }

            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                font-size: 2rem;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #000;
                transition: all 0.2s ease;
            }

            .modal-close:hover {
                color: #FFD700;
                transform: rotate(90deg);
            }

            .modal-content h2 {
                font-family: 'Playfair Display', serif;
                font-size: 2rem;
                margin-bottom: 0.5rem;
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes scaleIn {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Close modal handlers
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
            }, 300);
        };

        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
        modal.querySelector('.btn').addEventListener('click', closeModal);
    }

    // ==========================================
    // PARALLAX EFFECT ON SCROLL
    // ==========================================

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-slide.active');

        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // ==========================================
    // PAGE LOAD ANIMATIONS
    // ==========================================

    window.addEventListener('load', function() {
        document.body.classList.add('loaded');

        // Trigger initial animations
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
            heroElements.forEach((element, index) => {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }, 100);
    });

    // ==========================================
    // LAZY LOADING IMAGES
    // ==========================================

    const images = document.querySelectorAll('img[src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });


    // ==========================================
    // PERFORMANCE OPTIMIZATION
    // ==========================================

    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Apply debounce to scroll-heavy functions
    const debouncedHighlight = debounce(highlightNavigation, 100);
    const debouncedStats = debounce(animateStats, 100);

    window.removeEventListener('scroll', highlightNavigation);
    window.removeEventListener('scroll', animateStats);
    window.addEventListener('scroll', debouncedHighlight);
    window.addEventListener('scroll', debouncedStats);

    // ==========================================
    // CONSOLE BRANDING
    // ==========================================

    console.log('%c🏠 FLACO PROPERTIES', 'color: #FFD700; font-size: 24px; font-weight: bold;');
    console.log('%cElevating Real Estate Excellence in Nairobi', 'color: #000; font-size: 14px;');
    console.log('%cWebsite crafted with precision and care', 'color: #666; font-size: 12px;');

});
