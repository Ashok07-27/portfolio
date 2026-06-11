/* ==================== MOBILE MENU TOGGLE ==================== */
const navMenu = document.getElementById('nav-menu');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelectorAll('.nav-link');

if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
        // Toggle menu icon
        const icon = menuBtn.querySelector('i');
        if (navMenu.classList.contains('show-menu')) {
            icon.className = 'ri-close-line';
        } else {
            icon.className = 'ri-menu-4-line';
        }
    });
}

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('show-menu');
            const icon = menuBtn.querySelector('i');
            if (icon) icon.className = 'ri-menu-4-line';
        }
    });
});

/* ==================== STICKY HEADER ==================== */
const header = document.getElementById('header');
function scrollHeader() {
    if (header) {
        if (window.scrollY >= 50) {
            header.classList.add('header-active');
        } else {
            header.classList.remove('header-active');
        }
    }
}
window.addEventListener('scroll', scrollHeader);

/* ==================== ACTIVE LINK HIGHLIGHTING ==================== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120; // Offset for sticky navbar
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* ==================== SCROLL UP BUTTON ==================== */
const scrollUpBtn = document.getElementById('scroll-up');
function scrollUp() {
    if (scrollUpBtn) {
        if (window.scrollY >= 350) {
            scrollUpBtn.classList.add('show-scroll');
        } else {
            scrollUpBtn.classList.remove('show-scroll');
        }
    }
}
window.addEventListener('scroll', scrollUp);

/* ==================== DARK/LIGHT THEME TOGGLE ==================== */
const themeButton = document.getElementById('theme-btn');
const lightThemeClass = 'light-theme';
const iconThemeClass = 'ri-sun-line';
const iconDarkClass = 'ri-moon-line';

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// We obtain the current theme that the interface has by validating the light-theme class
const getCurrentTheme = () => document.body.classList.contains(lightThemeClass) ? 'light' : 'dark';
const getCurrentIcon = () => themeButton.querySelector('i').classList.contains(iconThemeClass) ? iconThemeClass : iconDarkClass;

// If the user previously chose a theme
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the light theme
  document.body.classList[selectedTheme === 'light' ? 'add' : 'remove'](lightThemeClass);
  if (themeButton) {
      const icon = themeButton.querySelector('i');
      icon.className = selectedTheme === 'light' ? iconThemeClass : iconDarkClass;
  }
}

// Activate / deactivate the theme manually with the button
if (themeButton) {
    themeButton.addEventListener('click', () => {
        // Toggle theme class on body
        document.body.classList.toggle(lightThemeClass);
        const icon = themeButton.querySelector('i');
        
        // Toggle icon inside button
        if (document.body.classList.contains(lightThemeClass)) {
            icon.className = iconThemeClass;
        } else {
            icon.className = iconDarkClass;
        }
        
        // We save the theme and the current icon that the user chose
        localStorage.setItem('selected-theme', getCurrentTheme());
        localStorage.setItem('selected-icon', getCurrentIcon());
    });
}

/* ==================== DYNAMIC TYPING EFFECT ==================== */
const typingText = document.querySelector('.typing-text');
const roles = ['Computer Science Student', 'Aspiring Developer', 'AI & Data Enthusiast', 'Problem Solver'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingText) return;
    
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        // Remove character
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Add character
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    // Typing speed control
    let typingSpeed = 100;
    if (isDeleting) {
        typingSpeed /= 2; // Delete faster
    }
    
    // Check if word is complete
    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 2000; // Pause at completion
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length; // Move to next word
        typingSpeed = 500; // Pause before typing next word
    }
    
    setTimeout(typeEffect, typingSpeed);
}

// Start typing effect on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1000);
});

/* ==================== INTERSECTION OBSERVER REVEAL ==================== */
const revealElements = document.querySelectorAll('.reveal, .skills-content');

const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Stop observing once it's revealed to keep performance high
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
});

revealElements.forEach(element => {
    revealOnScroll.observe(element);
});

/* ==================== CONTACT FORM SUBMISSION ==================== */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('name').value.trim();
        const emailVal = document.getElementById('email').value.trim();
        const messageVal = document.getElementById('message').value.trim();
        const submitBtn = contactForm.querySelector('.btn-submit');
        const submitBtnText = submitBtn.querySelector('span');
        const submitBtnIcon = submitBtn.querySelector('i');
        
        if (!nameVal || !emailVal || !messageVal) {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Please fill out all fields.';
            return;
        }
        
        // Show loading state
        submitBtn.style.pointerEvents = 'none';
        submitBtn.style.opacity = '0.7';
        submitBtnText.textContent = 'Sending...';
        submitBtnIcon.className = 'ri-loader-4-line ri-spin';
        formStatus.textContent = '';
        
        // Simulate API call
        setTimeout(() => {
            // Reset button state
            submitBtn.style.pointerEvents = 'auto';
            submitBtn.style.opacity = '1';
            submitBtnText.textContent = 'Send Message';
            submitBtnIcon.className = 'ri-send-plane-line';
            
            // Show success status
            formStatus.className = 'form-status success';
            formStatus.innerHTML = `<i class="ri-checkbox-circle-line"></i> Thank you, ${nameVal}! Your message has been sent successfully.`;
            
            // Clear inputs
            contactForm.reset();
            
            // Clear status after 5 seconds
            setTimeout(() => {
                formStatus.style.opacity = '0';
                formStatus.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.style.opacity = '1';
                    formStatus.className = 'form-status';
                }, 500);
            }, 5000);
            
        }, 1500);
    });
}
