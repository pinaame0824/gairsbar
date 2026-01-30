// Header Scroll Effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal Animations on Scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add reveal classes to elements
document.querySelectorAll('section, .cast-card, .system-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Mobile Menu Toggle (Simplified)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
mobileMenuBtn.addEventListener('click', () => {
    alert('Mobile menu functionality can be added here!');
});

// Smooth Scroll for Nav Links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Schedule Tab Switching
const scheduleButtons = document.querySelectorAll('.schedule-controls .btn');
const scheduleLists = document.querySelectorAll('.schedule-list');

scheduleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        scheduleButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        // Hide all lists
        const targetId = btn.getAttribute('data-tab');
        scheduleLists.forEach(list => {
            list.classList.remove('active');
            if (list.id === targetId) {
                list.classList.add('active');
            }
        });
    });
});
