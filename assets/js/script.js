document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle Logic ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme in localStorage OR system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        body.classList.add('dark-mode');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');

            // Save preference
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetSection = document.querySelector(this.getAttribute('href'));
            if (targetSection) {
                const targetContent = targetSection.querySelector('.large-tile, .hero-content');
                (targetContent || targetSection).scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    });

    // Intersection Observer for tile and title fade-in effects
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.large-tile:not(.tile-about), .side-title').forEach(el => {
        sectionObserver.observe(el);
    });

    // Auto-hide Header on Scroll
    let lastScroll = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.classList.remove('hidden');
            return;
        }

        if (currentScroll > lastScroll && !header.classList.contains('hidden')) {
            // Scrolling down
            header.classList.add('hidden');
        } else if (currentScroll < lastScroll && header.classList.contains('hidden')) {
            // Scrolling up
            header.classList.remove('hidden');
        }
        lastScroll = currentScroll;
    });

    // Falling Leaves logic
    const createLeaf = (x = null, y = null) => {
        const container = document.querySelector('.leaf-container') || (() => {
            const div = document.createElement('div');
            div.className = 'leaf-container';
            document.body.appendChild(div);
            return div;
        })();

        const leaf = document.createElement('div');
        leaf.className = 'leaf';

        // Randomize leaf properties
        const startX = x !== null ? x : Math.random() * window.innerWidth;
        const startY = y !== null ? y : -20;
        const duration = Math.random() * 5 + 5;
        const size = Math.random() * 10 + 10;
        const opacity = Math.random() * 0.2 + 0.1;

        leaf.style.left = `${startX}px`;
        leaf.style.setProperty('--start-y', `${startY}px`);
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;
        leaf.style.opacity = opacity;
        leaf.style.animation = `fall ${duration}s linear forwards, sway ${duration / 2}s ease-in-out infinite`;

        container.appendChild(leaf);

        setTimeout(() => {
            leaf.remove();
        }, duration * 1000);
    };

    // Spawn leaves periodically
    setInterval(() => createLeaf(), 2000);

    // Generate leaf on click
    document.addEventListener('click', (e) => {
        // Don't generate if clicking a link or button to avoid too much clutter
        // Actually, user said "when i left click", let's just do it.
        createLeaf(e.clientX, e.clientY);
    });
});
