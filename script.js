const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    if (navMenu.classList.contains('active')) {
        mobileMenuBtn.classList.replace('fa-bars', 'fa-xmark');
    } else {
        mobileMenuBtn.classList.replace('fa-xmark', 'fa-bars');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuBtn.classList.replace('fa-xmark', 'fa-bars');
    });
});

// ===== SCROLL REVEAL ANIMATIONS =====
const revealMap = [
    { selector: '.section-title', cls: '' },
    { selector: '.about-content',  cls: 'from-left' },
    { selector: '.feature-item',   cls: '' },
    { selector: '.service-card',   cls: '' },
    { selector: '.review-card',    cls: '' },
    { selector: '.map-container',  cls: '' },
];

revealMap.forEach(({ selector, cls }) => {
    document.querySelectorAll(selector).forEach(el => {
        el.classList.add('reveal');
        if (cls) el.classList.add(cls);
    });
});

// Stagger delay para elementos dentro de grillas y flex containers
document.querySelectorAll('.services-grid, .reviews-grid, .about-features').forEach(parent => {
    parent.querySelectorAll('.reveal').forEach((child, i) => {
        child.style.transitionDelay = `${i * 0.15}s`;
    });
});

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            scrollObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => scrollObserver.observe(el));