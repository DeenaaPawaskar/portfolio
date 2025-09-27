// Dynamic Portfolio Website Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Typing animation texts
    const typingTexts = [
        "Information Technology Student",
        "AI/ML Enthusiast", 
        "Academic Topper",
        "Creative Leader",
        "Problem Solver",
        "Innovation Driver"
    ];
    
    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let isWaiting = false;

    // Initialize all functionality
    initializeTypingAnimation();
    initializeMobileNavigation();
    initializeScrollAnimations();
    initializeCounterAnimations();
    initializeSkillBarsAnimation();
    initializeProjectFilters();
    initializeContactForm();
    initializeBackToTop();
    initializeNavbarScroll();
    initializeSmoothScrolling();
    
    // Typing Animation
    function initializeTypingAnimation() {
        const typingElement = document.getElementById('typing-text');
        if (!typingElement) return;

        function typeText() {
            const currentText = typingTexts[currentTextIndex];
            
            if (isWaiting) {
                setTimeout(typeText, 1500);
                isWaiting = false;
                return;
            }
            
            if (!isDeleting && currentCharIndex < currentText.length) {
                // Typing
                typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
                currentCharIndex++;
                setTimeout(typeText, 100);
            } else if (isDeleting && currentCharIndex > 0) {
                // Deleting
                typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
                currentCharIndex--;
                setTimeout(typeText, 50);
            } else if (!isDeleting && currentCharIndex === currentText.length) {
                // Finished typing, wait then start deleting
                isWaiting = true;
                setTimeout(() => {
                    isDeleting = true;
                    typeText();
                }, 2000);
            } else if (isDeleting && currentCharIndex === 0) {
                // Finished deleting, move to next text
                isDeleting = false;
                currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
                setTimeout(typeText, 500);
            }
        }
        
        // Start typing animation
        setTimeout(typeText, 1000);
    }

    // Mobile Navigation
    function initializeMobileNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger || !navMenu) return;

        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth Scrolling
    function initializeSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Scroll Animations
    function initializeScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    
                    // Trigger counter animation when stats section is visible
                    if (entry.target.classList.contains('hero-stats')) {
                        animateCounters();
                    }
                    
                    // Trigger skills animation when skills section is visible
                    if (entry.target.id === 'skills') {
                        animateSkillBars();
                    }
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll(
            '.about-card, .skill-category, .project-card, .timeline-item, .contact-item'
        );
        
        animatedElements.forEach((el, index) => {
            el.classList.add('fade-in');
            el.style.transitionDelay = `${index * 100}ms`;
            observer.observe(el);
        });

        // Special observation for hero stats and skills section
        const heroStats = document.querySelector('.hero-stats');
        const skillsSection = document.getElementById('skills');
        
        if (heroStats) {
            observer.observe(heroStats);
        }
        
        if (skillsSection) {
            observer.observe(skillsSection);
        }
    }

    // Counter Animations
    function initializeCounterAnimations() {
        const counters = document.querySelectorAll('.stat-item');
        let hasAnimated = false;
        
        window.animateCounters = function() {
            if (hasAnimated) return;
            hasAnimated = true;
            
            counters.forEach(counter => {
                const target = parseFloat(counter.getAttribute('data-count'));
                const numberElement = counter.querySelector('.stat-number');
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    
                    // Format number display
                    if (target === 9.4) {
                        numberElement.textContent = current.toFixed(1);
                    } else if (target >= 7) {
                        numberElement.textContent = Math.ceil(current) + '+';
                    } else {
                        numberElement.textContent = Math.ceil(current);
                    }
                }, 50);
            });
        };
    }

    // Skill Bars Animation
    function initializeSkillBarsAnimation() {
        let hasSkillsAnimated = false;
        
        window.animateSkillBars = function() {
            if (hasSkillsAnimated) return;
            hasSkillsAnimated = true;
            
            const skillItems = document.querySelectorAll('.skill-item');
            
            skillItems.forEach((item, index) => {
                const progressBar = item.querySelector('.skill-progress');
                const level = item.getAttribute('data-level');
                
                if (progressBar && level) {
                    setTimeout(() => {
                        progressBar.style.setProperty('--progress-width', level + '%');
                        progressBar.style.width = level + '%';
                        item.classList.add('animate');
                    }, index * 150);
                }
            });
        };
    }

    // Project Filters
    function initializeProjectFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active filter button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter projects with animation
                projectCards.forEach((card, index) => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            card.style.transition = 'all 0.5s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100);
                    } else {
                        card.style.transition = 'all 0.3s ease';
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(-20px)';
                        
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // Contact Form
    function initializeContactForm() {
        const contactForm = document.getElementById('contact-form');
        
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name').trim();
            const email = formData.get('email').trim();
            const subject = formData.get('subject').trim();
            const message = formData.get('message').trim();

            // Validate form
            if (!validateForm(name, email, subject, message)) {
                return;
            }

            // Create mailto link
            const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
            const mailtoLink = `mailto:deenaapawaskarofficial@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span>';
            submitBtn.disabled = true;
            
            // Open email client
            try {
                window.open(mailtoLink, '_self');
                showNotification('Opening your email client...', 'success');
                
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
                
            } catch (error) {
                showNotification('Please check if you have an email client configured.', 'error');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
        
        // Form validation
        function validateForm(name, email, subject, message) {
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields.', 'error');
                return false;
            }

            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return false;
            }

            return true;
        }
        
        // Email validation
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
    }

    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        
        // Set styles based on type
        let backgroundColor, borderColor, textColor;
        
        switch(type) {
            case 'success':
                backgroundColor = 'rgba(40, 167, 69, 0.1)';
                borderColor = '#28a745';
                textColor = '#28a745';
                break;
            case 'error':
                backgroundColor = 'rgba(220, 53, 69, 0.1)';
                borderColor = '#dc3545';
                textColor = '#dc3545';
                break;
            default:
                backgroundColor = 'rgba(255, 195, 0, 0.1)';
                borderColor = '#FFC300';
                textColor = '#FFC300';
        }
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${backgroundColor};
            border: 2px solid ${borderColor};
            border-radius: 12px;
            padding: 1rem 1.5rem;
            max-width: 350px;
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: 'Inter', sans-serif;
        `;

        notification.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;">
                <span style="color: ${textColor}; font-size: 0.9rem; line-height: 1.4;">${message}</span>
                <button class="notification-close" style="background: none; border: none; color: ${textColor}; cursor: pointer; font-size: 1.5rem; opacity: 0.7; transition: opacity 0.2s;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.7'">&times;</button>
            </div>
        `;

        document.body.appendChild(notification);

        // Add close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            removeNotification(notification);
        });

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            removeNotification(notification);
        }, 5000);
    }

    function removeNotification(notification) {
        if (notification && notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }

    // Back to Top Button
    function initializeBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        
        if (!backToTopBtn) return;

        function toggleBackToTopButton() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Show/hide on scroll
        window.addEventListener('scroll', throttle(toggleBackToTopButton, 100));
    }

    // Navbar Scroll Effect
    function initializeNavbarScroll() {
        const navbar = document.getElementById('navbar');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!navbar) return;

        function updateNavbar() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Update active nav link
            updateActiveNavLink();
        }

        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 150; // Increased offset for better detection

            sections.forEach(section => {
                const top = section.offsetTop - 100;
                const bottom = top + section.offsetHeight;
                const id = section.getAttribute('id');
                const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

                if (scrollPos >= top && scrollPos < bottom) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    if (navLink) {
                        navLink.classList.add('active');
                    }
                }
            });
        }

        window.addEventListener('scroll', throttle(updateNavbar, 16));
        
        // Initialize active link on page load
        setTimeout(updateActiveNavLink, 100);
    }

    // Enhanced Project Card Interactions
    function initializeProjectCardEnhancements() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            // Add hover sound effect (visual feedback)
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
            
            // Add click ripple effect
            card.addEventListener('click', function(e) {
                if (e.target.tagName !== 'A' && !e.target.closest('a')) {
                    createRipple(e, this);
                }
            });
        });
    }

    // Ripple effect for clicks
    function createRipple(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 195, 0, 0.3);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Skill bar interactions with enhanced tooltips
    // function initializeSkillBarEnhancements() {
    //     const skillItems = document.querySelectorAll('.skill-item');
        
    //     skillItems.forEach(item => {
    //         const skillBar = item.querySelector('.skill-bar');
            
    //         skillBar.addEventListener('mouseenter', function() {
    //             const level = item.getAttribute('data-level');
    //             const skillName = item.querySelector('.skill-name').textContent;
    //             if (level) {
    //                 showSkillTooltip(this, `${skillName}: ${level}% Proficiency`);
    //             }
                
    //             // Add glow effect
    //             this.style.boxShadow = '0 0 10px rgba(255, 195, 0, 0.5)';
    //         });
            
    //         skillBar.addEventListener('mouseleave', function() {
    //             removeSkillTooltip();
    //             this.style.boxShadow = '';
    //         });
    //     });
    // }

    // function showSkillTooltip(element, text) {
    //     const tooltip = document.createElement('div');
    //     tooltip.className = 'skill-tooltip';
    //     tooltip.textContent = text;
        
    //     tooltip.style.cssText = `
    //         position: absolute;
    //         background: var(--color-primary);
    //         color: var(--color-btn-primary-text);
    //         padding: 0.5rem 0.8rem;
    //         border-radius: 6px;
    //         font-size: 0.8rem;
    //         font-weight: 600;
    //         white-space: nowrap;
    //         z-index: 1000;
    //         transform: translateX(-50%);
    //         opacity: 0;
    //         transition: opacity 0.2s ease;
    //         pointer-events: none;
    //         box-shadow: 0 4px 12px rgba(255, 195, 0, 0.3);
    //     `;
        
    //     document.body.appendChild(tooltip);
        
    //     const rect = element.getBoundingClientRect();
    //     tooltip.style.left = (rect.left + rect.width / 2) + 'px';
    //     tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + 'px';
        
    //     setTimeout(() => {
    //         tooltip.style.opacity = '1';
    //     }, 50);
    // }

    // function removeSkillTooltip() {
    //     const tooltip = document.querySelector('.skill-tooltip');
    //     if (tooltip) {
    //         tooltip.style.opacity = '0';
    //         setTimeout(() => {
    //             tooltip.remove();
    //         }, 200);
    //     }
    // }

    // Keyboard accessibility
    function initializeKeyboardNavigation() {
        document.addEventListener('keydown', function(e) {
            // Press 'T' to go to top
            if (e.key.toLowerCase() === 't' && !isInputFocused()) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            
            // Press 'C' to focus contact section
            if (e.key.toLowerCase() === 'c' && !isInputFocused()) {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    const offsetTop = contactSection.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            }

            // Press 'P' to go to projects
            if (e.key.toLowerCase() === 'p' && !isInputFocused()) {
                e.preventDefault();
                const projectsSection = document.getElementById('projects');
                if (projectsSection) {
                    const offsetTop = projectsSection.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            }
            
            // Press 'S' to go to skills
            if (e.key.toLowerCase() === 's' && !isInputFocused()) {
                e.preventDefault();
                const skillsSection = document.getElementById('skills');
                if (skillsSection) {
                    const offsetTop = skillsSection.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            }
            
            // Press 'Escape' to close mobile menu
            if (e.key === 'Escape') {
                const hamburger = document.getElementById('hamburger');
                const navMenu = document.getElementById('nav-menu');
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    }

    function isInputFocused() {
        return document.activeElement.matches('input, textarea, select');
    }

    // Performance optimizations
    function initializePerformanceOptimizations() {
        // Preload critical resources
        const criticalLinks = document.querySelectorAll('a[href^="https://github.com"], a[href^="https://deenaapawaskar.github.io"]');
        criticalLinks.forEach(link => {
            const preloadLink = document.createElement('link');
            preloadLink.rel = 'preconnect';
            preloadLink.href = new URL(link.href).origin;
            document.head.appendChild(preloadLink);
        });

        // Lazy load images when available
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            observer.unobserve(img);
                        }
                    }
                });
            });

            const lazyImages = document.querySelectorAll('img.lazy');
            lazyImages.forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    // Utility functions
    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    function debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    }

    // Add CSS for animations
    const dynamicStyles = document.createElement('style');
    dynamicStyles.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        @keyframes skillBarFill {
            from {
                width: 0%;
            }
            to {
                width: var(--progress-width);
            }
        }
        
        .skill-progress.animate {
            animation: skillBarFill 1.5s ease-in-out;
        }
    `;
    document.head.appendChild(dynamicStyles);

    // Initialize all enhancements
    initializeProjectCardEnhancements();
    initializeSkillBarEnhancements();
    initializeKeyboardNavigation();
    initializePerformanceOptimizations();

    // Console welcome message
    console.log(`
    🌟 Welcome to Deena Pawaskar's Portfolio! 🌟
    
    Keyboard shortcuts:
    • Press 'T' to go to top
    • Press 'P' to go to projects  
    • Press 'S' to go to skills
    • Press 'C' to go to contact
    • Press 'Escape' to close mobile menu
    
    Built with ❤️ using modern web technologies
    `);

    // Error handling
    window.addEventListener('error', function(e) {
        console.error('Portfolio error:', e.error);
        showNotification('Something went wrong. Please refresh the page.', 'error');
    });

    // Expose utility functions for debugging
    window.portfolioUtils = {
        showNotification,
        animateCounters: window.animateCounters,
        animateSkillBars: window.animateSkillBars,
        throttle,
        debounce
    };
});