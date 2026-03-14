document.addEventListener('DOMContentLoaded', () => {

    // 1. Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    const hoverElements = document.querySelectorAll('a, button, [data-hover]');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Custom Cursor trailing effect
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline trails slightly slower
        setTimeout(() => {
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
        }, 50);
    });

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover');
        });
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.querySelector('.close-btn');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // 3. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up, .image-reveal-wrapper, .step-card, .g-item');
    const heroHeadline = document.querySelector('.hero-headline');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger only when it crosses 100px into the viewport
        threshold: 0.1 
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // Trigger hero headline immediately
    setTimeout(() => {
        if (heroHeadline) {
            heroHeadline.classList.add('animated');
        }
    }, 100);

    // 6. Simple Parallax Effect
    const parallaxElements = document.querySelectorAll('.parallax-element');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        parallaxElements.forEach(el => {
            const speed = el.getAttribute('data-speed') || 0.5;
            // Calculate position inside viewport
            const rect = el.getBoundingClientRect();
            // Only parallax if in viewport
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                 const yPos = -(scrolled * speed);
                 el.style.transform = `translateY(${yPos}px)`;
            }
        });
    });

    // 7. Dynamic Shimmer Particles Generator
    function createShimmerParticles() {
        const container = document.getElementById('shimmer-container');
        if (!container) return;

        const particleCount = 40; 

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            
            // Random properties
            const size = Math.random() * 3 + 1; 
            const posX = Math.random() * 100; 
            const posY = Math.random() * 100; 
            const duration = Math.random() * 5 + 4; 
            const delay = Math.random() * 5; 

            // Apply styles
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background-color: rgba(201, 160, 80, 0.4);
                border-radius: 50%;
                top: ${posY}%;
                left: ${posX}%;
                opacity: 0;
                box-shadow: 0 0 ${size * 2}px rgba(201, 160, 80, 0.8);
                animation: floatUp ${duration}s ease-in-out ${delay}s infinite;
                z-index: 1;
            `;

            container.appendChild(particle);
        }

        // Add keyframes dynamically
        if (!document.getElementById('particle-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-styles';
            style.textContent = `
                @keyframes floatUp {
                    0% {
                        transform: translateY(0) scale(1);
                        opacity: 0;
                    }
                    30% {
                        opacity: 0.8;
                    }
                    70% {
                        opacity: 0.5;
                        transform: translateY(-40px) scale(1.5);
                    }
                    100% {
                        transform: translateY(-80px) scale(0.5);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createShimmerParticles();
});
