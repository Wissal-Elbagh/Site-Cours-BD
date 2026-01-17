/**
 * Cours BD - Interaction Engine
 * Handles premium scroll-reveal animations and micro-interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Logic
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once it has revealed
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Slightly offset trigger for better feel
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 2. Parallax-like effect for hero images (Optional subtle movement)
    const floatImages = document.querySelectorAll('.abstraction-img, .mcd-illus-img, .security-img');
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        
        floatImages.forEach(img => {
            img.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
        });
    });
});
