// ==========================================================================
// Lumina Chronicles - Premium Gaming Website JavaScript
// ==========================================================================
// 
// This script handles all interactive functionality for the gaming website:
// - Particle system animation
// - Navigation scroll effects
// - Character slider with touch support
// - Event countdown timer
// - Scroll reveal animations
// - Parallax effects
// - Smooth scrolling navigation
// - Timeline animations
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components in order
    // Each init function sets up its respective feature
    initParticles();
    initNavbar();
    initCharacterSlider();
    initEventTimer();
    initScrollReveal();
    initSmoothScroll();
    initTimelineAnimation();
});

/* ==========================================================================
   Particle System
   ==========================================================================
   Creates animated floating particles that add visual depth to the page.
   Each particle has random position, size, color, and animation timing.
   ========================================================================== */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;  // Number of particles to create
    
    // Create and append each particle
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

/**
 * Creates a single particle element with random properties
 * @param {HTMLElement} container - Container to append particle to
 * @param {number} index - Particle index for potential ID or debugging
 */
function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    // Random positioning and timing calculations
    const randomX = Math.random() * 100;           // Horizontal position (0-100%)
    const randomDelay = Math.random() * 8;         // Animation delay (0-8s)
    const randomDuration = 6 + Math.random() * 4;  // Duration 6-10s for variation
    const randomSize = 2 + Math.random() * 4;      // Size 2-6px
    
    // Color palette for particles
    const colors = ['#ffd700', '#e94560', '#4ecdc4', '#ff6b6b', '#ffe66d'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Apply styles via CSS custom properties
    particle.style.cssText = `
        left: ${randomX}%;
        width: ${randomSize}px;
        height: ${randomSize}px;
        background: ${randomColor};
        box-shadow: 0 0 ${randomSize * 2}px ${randomColor};  /* Glow effect */
        animation-delay: ${randomDelay}s;
        animation-duration: ${randomDuration}s;
    `;
    
    container.appendChild(particle);
}

/* ==========================================================================
   Navigation
   ==========================================================================
   Handles:
   - Scroll-based navbar styling (transparent to glassmorphism)
   - Active link highlighting based on current section
   - Mobile hamburger menu toggle
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const navToggle = document.getElementById('navToggle');
    
    // ---------------------------------------------------------------------
    // Scroll Effect: Transform navbar on scroll
    // ---------------------------------------------------------------------
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ---------------------------------------------------------------------
    // Active Link Tracking
    // Highlights the nav link corresponding to the current viewport section
    // ---------------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';  // Store current section ID
        
        // Find which section is currently visible
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;   // Offset for earlier activation
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Update active class on nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // ---------------------------------------------------------------------
    // Mobile Menu Toggle
    // Opens/closes the hamburger menu on small screens
    // ---------------------------------------------------------------------
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const navLinksEl = document.querySelector('.nav-links');
            navLinksEl.classList.toggle('mobile-open');
        });
    }
}

/* ==========================================================================
   Character Slider
   ==========================================================================
   Interactive carousel for displaying game character cards.
   Features:
   - Previous/Next navigation buttons
   - Touch/swipe support for mobile
   - Responsive card count based on viewport
   - Smooth sliding animation
   ========================================================================== */
function initCharacterSlider() {
    const slider = document.getElementById('characterSlider');
    const prevBtn = document.getElementById('prevChar');
    const nextBtn = document.getElementById('nextChar');
    const cards = document.querySelectorAll('.character-card');
    
    // Exit if slider elements don't exist
    if (!slider || !prevBtn || !nextBtn) return;
    
    let currentIndex = 0;
    const cardWidth = cards[0].offsetWidth + 32;  // Card width + gap (2rem = 32px)
    
    // Determine visible cards based on screen size
    function getVisibleCards() {
        if (window.innerWidth <= 768) return 1;   // Mobile: 1 card
        if (window.innerWidth <= 1024) return 2; // Tablet: 2 cards
        return 5;                                 // Desktop: 5 cards
    }
    
    const visibleCards = getVisibleCards();
    const maxIndex = Math.max(0, cards.length - visibleCards);  // Last valid position
    
    /**
     * Updates slider position using CSS transform
     * Smooth slide animation via CSS transition
     */
    function updateSlider() {
        slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
    
    // Previous button: move left
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
    
    // Next button: move right
    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
        }
    });
    
    // ---------------------------------------------------------------------
    // Touch/Swipe Support
    // Enables sliding via finger swipe on touch devices
    // ---------------------------------------------------------------------
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });  // passive: true for better scroll performance
    
    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    /**
     * Determines swipe direction and moves slider accordingly
     * Threshold prevents accidental small swipes
     */
    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left: show next cards
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSlider();
            }
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right: show previous cards
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            }
        }
    }
    
    // ---------------------------------------------------------------------
    // Responsive Resize Handling
    // Adjusts slider when window is resized
    // ---------------------------------------------------------------------
    window.addEventListener('resize', () => {
        const newVisible = getVisibleCards();
        const newMaxIndex = Math.max(0, cards.length - newVisible);
        // Reset index if it exceeds new maximum
        if (currentIndex > newMaxIndex) {
            currentIndex = newMaxIndex;
        }
    });
}

/* ==========================================================================
   Event Timer
   ==========================================================================
   Countdown timer for upcoming in-game events.
   Calculates time remaining and updates DOM elements every second.
   Displays: Days, Hours, Minutes, Seconds
   ========================================================================== */
function initEventTimer() {
    // DOM elements for timer display
    const timerElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };
    
    // Exit if timer elements don't exist
    if (!timerElements.days) return;
    
    // Set target date (7 days + time offset from current moment)
    // In production, this would typically come from a server/API
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(targetDate.getHours() + 8);
    targetDate.setMinutes(targetDate.getMinutes() + 45);
    targetDate.setSeconds(targetDate.getSeconds() + 30);
    
    /**
     * Updates timer display with current countdown values
     * Called immediately and then every second via setInterval
     */
    function updateTimer() {
        const now = new Date();
        const diff = targetDate - now;  // Time difference in milliseconds
        
        // Handle expired timer
        if (diff <= 0) {
            Object.values(timerElements).forEach(el => {
                el.textContent = '00';
            });
            return;
        }
        
        // Calculate time components from milliseconds
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Update DOM with zero-padded values
        timerElements.days.textContent = String(days).padStart(2, '0');
        timerElements.hours.textContent = String(hours).padStart(2, '0');
        timerElements.minutes.textContent = String(minutes).padStart(2, '0');
        timerElements.seconds.textContent = String(seconds).padStart(2, '0');
    }
    
    // Initial update then repeat every second
    updateTimer();
    setInterval(updateTimer, 1000);
}

/* ==========================================================================
   Scroll Reveal Animation
   ==========================================================================
   Elements fade in and slide up as they enter the viewport.
   Uses Intersection Observer API for efficient performance.
   Triggers staggered animations for child elements.
   ========================================================================== */
function initScrollReveal() {
    // Select elements to animate on scroll
    const revealElements = document.querySelectorAll(
        '.section-header, .character-card, .event-card, .timeline-item, .media-item'
    );
    
    // Add reveal class to all target elements
    revealElements.forEach(el => {
        el.classList.add('reveal-on-scroll');
    });
    
    // Intersection Observer configuration
    const observerOptions = {
        root: null,              // Use viewport as container
        rootMargin: '0px',       // No margin around viewport
        threshold: 0.1           // Trigger when 10% visible
    };
    
    // Create observer to watch for element visibility
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add revealed class to trigger CSS animation
                entry.target.classList.add('revealed');
                
                // Stagger child element animations
                const children = entry.target.children;
                Array.from(children).forEach((child, index) => {
                    if (child.classList.contains('reveal-on-scroll')) {
                        child.style.transitionDelay = `${index * 0.1}s`;
                    }
                });
            }
        });
    }, observerOptions);
    
    // Start observing all target elements
    revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Smooth Scroll Navigation
   ==========================================================================
   Handles smooth scrolling when clicking anchor links.
   Accounts for fixed header offset for proper positioning.
   ========================================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 100;  // Account for fixed navbar
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'  // Native smooth scrolling
                });
            }
        });
    });
}

/* ==========================================================================
   Timeline Animation
   ==========================================================================
   Story timeline items activate sequentially as they enter viewport.
   Uses staggered delay based on item index.
   ========================================================================== */
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '-50px',    // Trigger slightly earlier
        threshold: 0.5          // Require 50% visibility
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger activation by 200ms per item
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 200);
            }
        });
    }, observerOptions);
    
    timelineItems.forEach(item => observer.observe(item));
}

/* ==========================================================================
   Parallax Effect
   ==========================================================================
   Floating orbs move at different speeds creating depth perception.
   Speed varies based on orb index for visual interest.
   ========================================================================== */
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;  // Current scroll position
    const floatingOrbs = document.querySelectorAll('.floating-orbs');
    
    floatingOrbs.forEach((orb, index) => {
        const speed = 0.1 + (index * 0.05);  // Speed increases with index
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

/* ==========================================================================
   Button Ripple Effect
   ==========================================================================
   Creates expanding circle effect on button hover.
   Adds visual feedback for user interaction.
   ========================================================================== */
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-play, .btn-event').forEach(btn => {
    btn.addEventListener('mouseenter', function(e) {
        // Create ripple span element
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        this.appendChild(ripple);
        
        // Position ripple at click/hover location
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        
        // Remove ripple after animation completes
        setTimeout(() => ripple.remove(), 600);
    });
});

/* ==========================================================================
   Character Card 3D Tilt Effect
   ==========================================================================
   Cards tilt based on mouse position within the card.
   Creates immersive 3D perspective effect.
   ========================================================================== */
document.querySelectorAll('.character-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;  // Mouse X relative to card
        const y = e.clientY - rect.top;   // Mouse Y relative to card
        
        const centerX = rect.width / 2;   // Card center X
        const centerY = rect.height / 2;  // Card center Y
        
        // Calculate rotation angles (inverted for natural feel)
        const rotateX = (y - centerY) / 20;  // Tilt based on Y position
        const rotateY = (centerX - x) / 20;  // Tilt based on X position
        
        // Apply 3D transform with perspective
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    // Reset transform on mouse leave
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

/* ==========================================================================
   Loading Animation
   ==========================================================================
   Handles page load completion and entrance animations.
   Staggered delays create sequential reveal effect.
   ========================================================================== */
window.addEventListener('load', () => {
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    // Stagger hero element animations
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-cta, .scroll-indicator');
    heroElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });
});

/* ==========================================================================
   Audio Toggle (Optional Feature)
   ==========================================================================
   Toggle button for enabling/disabling background audio.
   State is tracked in audioEnabled variable.
   ========================================================================== */
let audioEnabled = false;
const audioToggle = document.querySelector('.audio-toggle');

if (audioToggle) {
    audioToggle.addEventListener('click', () => {
        audioEnabled = !audioEnabled;
        audioToggle.classList.toggle('active', audioEnabled);
        // Additional audio logic would go here
    });
}
