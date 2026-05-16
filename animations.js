/* Animations - Save as: js/animations.js */

// Observe elements for animation on scroll
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            animationObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    animationObserver.observe(el);
});

// Parallax effect for hero section
function updateParallax() {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const scrollPos = window.scrollY;
        heroSection.style.backgroundPosition = `center ${scrollPos * 0.5}px`;
    }
}

window.addEventListener('scroll', updateParallax);

// Animated counter for statistics
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Trigger counter animation when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.stat-item h3');
            numbers.forEach(number => {
                const target = parseInt(number.textContent.replace(/[^0-9]/g, ''));
                animateCounter(number, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Stagger animation for grid items
function staggerAnimateChildren(parent, animationClass) {
    const children = parent.querySelectorAll(':scope > *');
    children.forEach((child, index) => {
        setTimeout(() => {
            child.classList.add(animationClass);
        }, index * 100);
    });
}

// Apply stagger to feature cards
const featuresGrid = document.querySelector('.features-grid');
if (featuresGrid) {
    staggerAnimateChildren(featuresGrid, 'fade-in-up');
}

// Hover ripple effect
function addRippleEffect(element) {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// Add ripple effect to buttons
document.querySelectorAll('.btn, .feature-card').forEach(addRippleEffect);

// Wave animation on scroll
const waveElements = document.querySelectorAll('.wave-animation');
function animateWave() {
    waveElements.forEach(element => {
        const scrollPos = window.scrollY;
        element.style.backgroundPosition = `${scrollPos * 0.5}px 0`;
    });
}

window.addEventListener('scroll', animateWave);

console.log('Animations loaded - SHAIK LALU BASHA');
