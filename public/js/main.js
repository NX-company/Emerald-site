// EMERALD - Premium Furniture JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navMenuRight = document.querySelector('.nav-menu-right');

    function closeMenu() {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function openMenu() {
        navMenu.classList.add('active');
        mobileToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar') && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header Scroll Effect
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.padding = '10px 0';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '20px 0';
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Hero Videos Switching
    const video1 = document.querySelector('.hero-video-1');
    const video2 = document.querySelector('.hero-video-2');
    const video3 = document.querySelector('.hero-video-3');
    const fallback = document.querySelector('.hero-fallback');

    if (video1 && video2 && video3) {
        // Start video 1
        video1.play();

        // Switch to video 2 when video 1 ends
        video1.addEventListener('ended', () => {
            video1.classList.remove('active');
            video2.classList.add('active');
            video2.play();
        });

        // Switch to video 3 when video 2 ends
        video2.addEventListener('ended', () => {
            video2.classList.remove('active');
            video3.classList.add('active');
            video3.play();
        });

        // Switch back to video 1 when video 3 ends
        video3.addEventListener('ended', () => {
            video3.classList.remove('active');
            video1.classList.add('active');
            video1.play();
        });
    }

    // Video Fallback for errors
    const videos = document.querySelectorAll('.hero-video');
    videos.forEach(video => {
        if (video) {
            video.addEventListener('error', () => {
                videos.forEach(v => v.style.display = 'none');
                if (fallback) {
                    fallback.style.display = 'block';
                }
            });
        }
    });

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;

            // TODO: Implement newsletter subscription
            console.log('Newsletter subscription:', email);

            // Show success message
            alert('Спасибо за подписку!');
            newsletterForm.reset();
        });
    }

    // Search Button
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            // TODO: Implement search functionality
            console.log('Search clicked');
        });
    }

    // Contact Button
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            // Scroll to footer contact section
            const footer = document.querySelector('#contact');
            if (footer) {
                footer.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Lazy Loading Images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Parallax Effect for Hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-video-container');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Animation on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe category items
    document.querySelectorAll('.category-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });

    // Gallery Slider with Auto-Rotation
    const slides = document.querySelectorAll('.gallery-slide');
    const prevBtn = document.querySelector('.gallery-btn-prev');
    const nextBtn = document.querySelector('.gallery-btn-next');

    let currentSlide = 0;
    let autoRotateTimer = null;
    const AUTO_ROTATE_INTERVAL = 4000; // 4 seconds per image

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[n].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    function startAutoRotate() {
        autoRotateTimer = setInterval(() => {
            nextSlide();
        }, AUTO_ROTATE_INTERVAL);
    }

    function resetAutoRotate() {
        clearInterval(autoRotateTimer);
        startAutoRotate();
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoRotate();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoRotate();
        });
    }

    // Initialize gallery
    if (slides.length > 0) {
        showSlide(0);
        startAutoRotate();
    }

    console.log('✅ EMERALD website loaded successfully');
});
