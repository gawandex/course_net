document.addEventListener("DOMContentLoaded", function () {

    // ===============================
    // Smooth Scroll
    // ===============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });


    // ===============================
    // Back To Top Button
    // ===============================
    const backToTopButton = document.getElementById('backToTop');

    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            backToTopButton.classList.toggle('show', window.pageYOffset > 300);
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    // ===============================
    // Navbar Scroll Shadow
    // ===============================
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (!navbar) return;

        navbar.style.boxShadow =
            window.pageYOffset > 100
                ? '0 4px 12px rgba(0,0,0,0.1)'
                : '0 1px 3px rgba(0,0,0,0.05)';
    });


    // ===============================
    // Fade-In On Scroll
    // ===============================
    const faders = document.querySelectorAll(".fade-in");

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    faders.forEach(fader => fadeObserver.observe(fader));

// ===============================
// AUTO ADD ZOOM CLASS
// ===============================

// Select elements you want animated
const autoZoomElements = document.querySelectorAll(
    ".course-card, .pricing-card, .feature-card, .testimonial-card"
);

// Add zoom-scroll class automatically
autoZoomElements.forEach(el => {
    el.classList.add("zoom-scroll");
});

    // ===============================
    // ZOOM ANIMATION ON SCROLL
    // ===============================
    const zoomElements = document.querySelectorAll(".zoom-scroll");

    const zoomObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    zoomElements.forEach(el => zoomObserver.observe(el));


    // ===============================
    // Accordion
    // ===============================
    document.querySelectorAll(".accordion-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            const content = this.nextElementSibling;

            content.style.maxHeight = content.style.maxHeight
                ? null
                : content.scrollHeight + "px";
        });
    });


    // ===============================
    // Pricing Card Hover
    // ===============================
    document.querySelectorAll('.pricing-card').forEach(card => {

        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            if (!this.classList.contains('featured')) {
                this.style.transform = 'translateY(0) scale(1)';
            } else {
                this.style.transform = 'scale(1.05)';
            }
        });

    });


    // ===============================
    // Mobile Navbar Close
    // ===============================
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && navbarCollapse?.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });


    // ===============================
    // Scroll Spy (Legal Page)
    // ===============================
    const sections = document.querySelectorAll(".accordion-item");
    const legalNavLinks = document.querySelectorAll(".legal-nav a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        legalNavLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });


    // ===============================
    // Bootstrap Carousel
    // ===============================
    const carousel = document.querySelector('#testimonialCarousel');
    if (carousel) {
        new bootstrap.Carousel(carousel, {
            interval: 5000,
            ride: 'carousel'
        });
    }


    // ===============================
    // Bootstrap Tooltips
    // ===============================
    const tooltipTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );

    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ===============================
    // FIX: Featured Courses — enforce text visibility
    // Ensures the "Featured Courses" heading always renders
    // in brand green (#00403d) regardless of any cascading
    // rule that might override it (e.g. inherited body white).
    // Also ensures the subtitle and card titles are legible.
    // ===============================
    const featuredSection = document.querySelector('.featured-courses-section');
    if (featuredSection) {
        // Force white background on the section so dark text is readable
        featuredSection.style.backgroundColor = '#ffffff';

        // "Featured Courses" heading → brand green as required
        const sectionTitle = featuredSection.querySelector('.section-title');
        if (sectionTitle) {
            sectionTitle.style.color = '#00403d';
        }

        // Subtitle → dark slate so it reads on the white background
        const sectionSubtitle = featuredSection.querySelector('.section-subtitle');
        if (sectionSubtitle) {
            sectionSubtitle.style.color = '#475569';
        }

        // Course card titles → brand green (already set in CSS but enforce)
        featuredSection.querySelectorAll('.course-title').forEach(function(el) {
            el.style.color = '#00403d';
        });
    }

});