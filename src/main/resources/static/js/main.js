/**
 * Ujjwal Bajpai Portfolio - Main Client Script
 * Handles typing animation, active scrollspy, AJAX form submit, and UI interactions
 */
document.addEventListener('DOMContentLoaded', function () {

    // 1. Typewriter Animation
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const roles = [
            "Java Full Stack Developer",
            "Spring Boot Architect",
            "Problem Solver (DSA)",
            "CSE Undergrad @ ITM Gwalior"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                typingSpeed = 1800; // Pause at end of text
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 300;
            }

            setTimeout(type, typingSpeed);
        }

        type();
    }

    // 2. Navbar Scroll Effect & ScrollSpy
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSection = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });

    // 3. Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function () {
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            } else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '1.5rem';
                navMenu.style.right = '1.5rem';
                navMenu.style.background = 'rgba(7, 10, 18, 0.95)';
                navMenu.style.borderRadius = '14px';
                navMenu.style.padding = '1.5rem';
                navMenu.style.boxShadow = '0 10px 30px rgba(0,0,0,0.6)';
            }
        });

        // Close menu on link click
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 992) {
                    navMenu.style.display = 'none';
                }
            });
        });
    }

    // 4. AJAX Contact Form Submission
    const contactForm = document.getElementById('portfolioContactForm');
    const alertContainer = document.getElementById('contactAlertContainer');
    const submitBtn = document.getElementById('contactSubmitBtn');

    if (contactForm && alertContainer && submitBtn) {
        contactForm.addEventListener('submit', function (e) {
            // Check if AJAX submit is preferred
            e.preventDefault();

            const name = document.getElementById('formName').value.trim();
            const email = document.getElementById('formEmail').value.trim();
            const subject = document.getElementById('formSubject').value.trim();
            const message = document.getElementById('formMessage').value.trim();

            if (!name || !email || !subject || !message) {
                showAlert('Please fill in all required fields.', 'danger');
                return;
            }

            // Disable button & show spinner
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Transmitting...';

            const payload = {
                name: name,
                email: email,
                subject: subject,
                message: message
            };

            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            .then(function (response) {
                return response.json();
            })
            .then(function (result) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                if (result.success) {
                    showAlert('🎉 ' + result.message, 'success');
                    contactForm.reset();
                } else {
                    let errMsg = result.message || 'Error occurred.';
                    if (result.data && typeof result.data === 'object') {
                        errMsg = Object.values(result.data).join(', ');
                    }
                    showAlert('⚠️ ' + errMsg, 'danger');
                }
            })
            .catch(function (error) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                showAlert('⚠️ Could not connect to backend server. Please verify Spring Boot is running.', 'danger');
            });
        });
    }

    function showAlert(msg, type) {
        alertContainer.innerHTML = `
            <div class="alert-box alert-${type}">
                <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
                <span>${msg}</span>
            </div>
        `;
        alertContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // 5. Scroll Fade-in Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .project-card, .stat-card, .timeline-card').forEach(function (el) {
        revealObserver.observe(el);
    });
});
