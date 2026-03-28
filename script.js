function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
    const isExpanded = menu.classList.contains('active');
    document.getElementById('mobileMenu').setAttribute('aria-hidden', !isExpanded);
}

/* --- FADE IN ON SCROLL --- */
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));