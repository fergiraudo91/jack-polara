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