/* ==========================================================================
   PORTFOLIO INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elements
    const html = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const mobileToggleBtn = document.getElementById('mobile-toggle');
    const mobileToggleIcon = mobileToggleBtn.querySelector('i');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const typingText = document.getElementById('typing-text');
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    // ==========================================================================
    // 2. THEME SWITCHER (localStorage persistence)
    // ==========================================================================
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Dynamic theme toggle animation
        html.style.transition = 'background-color 0.6s ease, color 0.6s ease';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Remove transitions after animation completes to avoid styling glitches
        setTimeout(() => {
            html.style.transition = '';
        }, 600);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // ==========================================================================
    // 3. MOBILE MENU TOGGLE
    // ==========================================================================
    mobileToggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isOpen = navMenu.classList.contains('active');
        mobileToggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars-staggered';
    });

    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggleIcon.className = 'fa-solid fa-bars-staggered';
        });
    });

    // ==========================================================================
    // 4. NAVBAR SCROLL EFFECT
    // ==========================================================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Trigger on load in case page starts scrolled
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    // ==========================================================================
    // 5. ACTIVE SECTION LINK HIGHLIGHTING
    // ==========================================================================
    const scrollActiveObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.35, // Trigger when 35% of the section is visible
        rootMargin: "-80px 0px 0px 0px" // Offset navbar height
    });

    sections.forEach(section => {
        scrollActiveObserver.observe(section);
    });

    // ==========================================================================
    // 6. SCROLL REVEAL ANIMATION (Intersection Observer)
    // ==========================================================================
    const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If the skills section is revealed, animate skill progress bars
                if (entry.target.id === 'skills') {
                    animateSkills();
                }
                
                // Unobserve after showing
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    const revealSections = document.querySelectorAll('.scroll-reveal');
    revealSections.forEach(section => {
        scrollRevealObserver.observe(section);
    });

    function animateSkills() {
        skillProgressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-progress');
            bar.style.width = targetWidth;
        });
    }

    // ==========================================================================
    // 7. TYPING ANIMATION (Hero Title Subtitle)
    // ==========================================================================
    const roles = ['Web Development', 'Machine Learning', 'Python Development', 'AI Systems'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deleting
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // natural typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at end of word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // brief pause before next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing animation
    setTimeout(type, 1000);

    // ==========================================================================
    // 8. PORTFOLIO FILTERING
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Set scale out transition
                card.style.transform = 'scale(0.85)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // ==========================================================================
    // 9. CONTACT FORM VALIDATION & SUBMISSION
    // ==========================================================================
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('form-submit-btn');
            const originalBtnContent = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            const formData = {
                name: document.getElementById('form-name').value,
                email: document.getElementById('form-email').value,
                message: document.getElementById('form-message').value
            };

            // Formspree Integration
            // To receive actual emails:
            // 1. Register a free account at https://formspree.io/
            // 2. Create a new form and get the Form ID (e.g. 'xpzvqywr')
            // 3. Paste the ID below inside the single quotes (e.g. const formspreeId = 'xpzvqywr')
            const formspreeId = 'your-formspree-id';

            if (formspreeId === 'your-formspree-id') {
                // FALLBACK: Simulates submission for local testing/demo purposes
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    contactForm.reset();
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Demo Mode: Message simulated successfully! Set your Formspree ID in app.js for actual delivery.';
                    
                    setTimeout(() => {
                        formStatus.textContent = '';
                    }, 5000);
                }, 1500);
            } else {
                // ACTUAL SUBMISSION: Sends data via fetch POST request
                fetch(`https://formspree.io/f/${formspreeId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                })
                .then(response => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    if (response.ok) {
                        contactForm.reset();
                        formStatus.className = 'form-status success';
                        formStatus.textContent = 'Thank you! Your message was sent successfully.';
                    } else {
                        throw new Error('Server error');
                    }
                    setTimeout(() => {
                        formStatus.textContent = '';
                    }, 5000);
                })
                .catch(error => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    formStatus.className = 'form-status error';
                    formStatus.textContent = 'Oops! There was a problem submitting your form.';
                });
            }
        });
    }
});
