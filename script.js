/**
 * Cosmic Explorer - Interactive JavaScript
 * Space-themed interactive functionality
 * Pure vanilla JavaScript - exploring the cosmos!
 */

// ====================================
// UTILITY FUNCTIONS
// ====================================

/**
 * Selects a single DOM element
 * @param {string} selector - CSS selector
 * @returns {Element|null}
 */
const select = (selector) => document.querySelector(selector);

/**
 * Selects multiple DOM elements
 * @param {string} selector - CSS selector
 * @returns {NodeList}
 */
const selectAll = (selector) => document.querySelectorAll(selector);

/**
 * Smoothly scrolls to a section
 * @param {string} sectionId - ID of target section
 */
const scrollToSection = (sectionId) => {
    const section = select(`#${sectionId}`);
    if (section) {
        const navHeight = select('.navbar').offsetHeight;
        const sectionTop = section.offsetTop - navHeight;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
};

/**
 * Debounces function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function}
 */
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ====================================
// STARFIELD GENERATION
// ====================================

/**
 * Creates an animated starfield background
 * Generates random stars with twinkling effect
 */
const createStarfield = () => {
    const starfield = select('#starfield');
    const starCount = 200;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random size (1-3px)
        const size = Math.random() * 2 + 1;
        
        // Random animation delay for twinkling
        const delay = Math.random() * 3;
        
        star.style.cssText = `
            position: absolute;
            left: ${x}%;
            top: ${y}%;
            width: ${size}px;
            height: ${size}px;
            background: white;
            border-radius: 50%;
            animation: twinkle ${2 + Math.random() * 3}s ease-in-out infinite;
            animation-delay: ${delay}s;
        `;
        
        starfield.appendChild(star);
    }
};

// ====================================
// NAVIGATION
// ====================================

/**
 * Initializes navigation functionality
 * - Mobile menu toggle
 * - Active link highlighting
 * - Smooth scrolling
 */
const initNavigation = () => {
    const navbar = select('.navbar');
    const hamburger = select('#hamburger');
    const navMenu = select('#navMenu');
    const navLinks = selectAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Handle nav link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = e.target.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const sectionId = href.substring(1);
                scrollToSection(sectionId);
                
                // Close mobile menu
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Update active link on scroll
    const updateActiveLink = () => {
        const sections = selectAll('section[id]');
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', debounce(updateActiveLink, 10));
    updateActiveLink();
};

// ====================================
// SOLAR SYSTEM INTERACTIONS
// ====================================

/**
 * Planet data for the info panel
 */
const planetData = {
    sun: {
        name: 'The Sun',
        icon: 'fa-sun',
        details: `
            <p><strong>Type:</strong> G-type main-sequence star (Yellow Dwarf)</p>
            <p><strong>Age:</strong> ~4.6 billion years</p>
            <p><strong>Temperature:</strong> 5,500°C (surface), 15 million°C (core)</p>
            <p><strong>Diameter:</strong> 1.4 million km (109× Earth)</p>
            <p><strong>Mass:</strong> 99.86% of solar system's total mass</p>
            <p>The Sun is the star at the center of our solar system. It's a nearly perfect sphere of hot plasma, and its gravity holds the solar system together.</p>
        `
    },
    mercury: {
        name: 'Mercury',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Terrestrial planet</p>
            <p><strong>Distance from Sun:</strong> 57.9 million km</p>
            <p><strong>Diameter:</strong> 4,879 km</p>
            <p><strong>Day length:</strong> 59 Earth days</p>
            <p><strong>Year length:</strong> 88 Earth days</p>
            <p>Mercury is the smallest planet and closest to the Sun. It has extreme temperature variations from -173°C at night to 427°C during the day.</p>
        `
    },
    venus: {
        name: 'Venus',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Terrestrial planet</p>
            <p><strong>Distance from Sun:</strong> 108.2 million km</p>
            <p><strong>Diameter:</strong> 12,104 km</p>
            <p><strong>Day length:</strong> 243 Earth days</p>
            <p><strong>Year length:</strong> 225 Earth days</p>
            <p>Venus is the hottest planet with surface temperatures of 462°C due to its thick atmosphere of carbon dioxide. It's often called Earth's "sister planet."</p>
        `
    },
    earth: {
        name: 'Earth',
        icon: 'fa-globe',
        details: `
            <p><strong>Type:</strong> Terrestrial planet</p>
            <p><strong>Distance from Sun:</strong> 149.6 million km</p>
            <p><strong>Diameter:</strong> 12,742 km</p>
            <p><strong>Day length:</strong> 24 hours</p>
            <p><strong>Year length:</strong> 365.25 days</p>
            <p>Earth is the only known planet to harbor life. About 71% of its surface is covered by water, and it has one natural satellite - the Moon.</p>
        `
    },
    mars: {
        name: 'Mars',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Terrestrial planet</p>
            <p><strong>Distance from Sun:</strong> 227.9 million km</p>
            <p><strong>Diameter:</strong> 6,779 km</p>
            <p><strong>Day length:</strong> 24.6 hours</p>
            <p><strong>Year length:</strong> 687 Earth days</p>
            <p>Mars, the "Red Planet," has the largest volcano and canyon in our solar system. It has polar ice caps and evidence of ancient water flow.</p>
        `
    },
    jupiter: {
        name: 'Jupiter',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Gas giant</p>
            <p><strong>Distance from Sun:</strong> 778.5 million km</p>
            <p><strong>Diameter:</strong> 139,820 km</p>
            <p><strong>Day length:</strong> 10 hours</p>
            <p><strong>Year length:</strong> 12 Earth years</p>
            <p>Jupiter is the largest planet with a mass more than twice that of all other planets combined. Its Great Red Spot is a storm larger than Earth.</p>
        `
    },
    saturn: {
        name: 'Saturn',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Gas giant</p>
            <p><strong>Distance from Sun:</strong> 1.43 billion km</p>
            <p><strong>Diameter:</strong> 116,460 km</p>
            <p><strong>Day length:</strong> 10.7 hours</p>
            <p><strong>Year length:</strong> 29 Earth years</p>
            <p>Saturn is famous for its spectacular ring system made of ice and rock particles. It's the least dense planet - it would float in water!</p>
        `
    },
    uranus: {
        name: 'Uranus',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Ice giant</p>
            <p><strong>Distance from Sun:</strong> 2.87 billion km</p>
            <p><strong>Diameter:</strong> 50,724 km</p>
            <p><strong>Day length:</strong> 17 hours</p>
            <p><strong>Year length:</strong> 84 Earth years</p>
            <p>Uranus rotates on its side! It's likely the result of a collision with another celestial body. Its atmosphere contains methane, giving it a blue-green color.</p>
        `
    },
    neptune: {
        name: 'Neptune',
        icon: 'fa-circle',
        details: `
            <p><strong>Type:</strong> Ice giant</p>
            <p><strong>Distance from Sun:</strong> 4.5 billion km</p>
            <p><strong>Diameter:</strong> 49,244 km</p>
            <p><strong>Day length:</strong> 16 hours</p>
            <p><strong>Year length:</strong> 165 Earth years</p>
            <p>Neptune is the windiest planet with speeds reaching 2,100 km/h. It's the furthest planet from the Sun and has a vivid blue color.</p>
        `
    }
};

/**
 * Shows planet information when clicked
 * @param {string} planetName - Name of the planet
 */
const showPlanetInfo = (planetName) => {
    const planetInfo = select('#planetInfo');
    const planetNameEl = select('#planetName');
    const planetDetails = select('#planetDetails');
    const planetIconEl = select('.planet-info .fact-icon');
    
    const data = planetData[planetName];
    
    if (data) {
        planetNameEl.textContent = data.name;
        planetDetails.innerHTML = data.details;
        
        // Update icon if element exists, otherwise create it
        if (!planetIconEl) {
            const iconDiv = document.createElement('div');
            iconDiv.className = 'fact-icon';
            iconDiv.innerHTML = `<i class="fas ${data.icon}"></i>`;
            planetInfo.insertBefore(iconDiv, planetNameEl);
        } else {
            planetIconEl.innerHTML = `<i class="fas ${data.icon}"></i>`;
        }
        
        // Scroll to info panel
        planetInfo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
};

/**
 * Closes the planet info panel
 */
const closePlanetInfo = () => {
    const planetNameEl = select('#planetName');
    const planetDetails = select('#planetDetails');
    
    planetNameEl.textContent = 'Select a planet';
    planetDetails.innerHTML = '<p>Click on any celestial body in the solar system above to learn fascinating facts!</p>';
    
    // Remove icon if exists
    const icon = select('.planet-info .fact-icon');
    if (icon) icon.remove();
};

/**
 * Initializes solar system interactions
 */
const initSolarSystem = () => {
    const celestialBodies = selectAll('[data-planet]');
    
    celestialBodies.forEach(body => {
        body.addEventListener('click', () => {
            const planetName = body.getAttribute('data-planet');
            showPlanetInfo(planetName);
        });
    });
};

// ====================================
// SPACE FACTS SLIDER
// ====================================

/**
 * Space facts data
 */
const spaceFacts = [
    {
        icon: 'fa-sun',
        title: 'The Sun\'s Power',
        text: 'The Sun produces enough energy in one second to meet Earth\'s energy needs for 500,000 years!'
    },
    {
        icon: 'fa-moon',
        title: 'Moon\'s Distance',
        text: 'The Moon is slowly drifting away from Earth at a rate of about 3.8 centimeters per year.'
    },
    {
        icon: 'fa-star',
        title: 'Stars in the Universe',
        text: 'There are more stars in the universe than grains of sand on all of Earth\'s beaches - an estimated 10^24 stars!'
    },
    {
        icon: 'fa-meteor',
        title: 'Space Is Silent',
        text: 'Sound cannot travel in space because there are no molecules for sound waves to travel through.'
    },
    {
        icon: 'fa-rocket',
        title: 'Speed of Light',
        text: 'Light travels at 299,792 kilometers per second. It takes 8 minutes for light from the Sun to reach Earth.'
    },
    {
        icon: 'fa-globe',
        title: 'Earth\'s Rotation',
        text: 'Earth\'s rotation is gradually slowing down. In 140 million years, a day will be 25 hours long.'
    },
    {
        icon: 'fa-satellite',
        title: 'Footprints on the Moon',
        text: 'Astronaut footprints on the Moon will last for millions of years due to the lack of wind and water erosion.'
    },
    {
        icon: 'fa-circle',
        title: 'Venus\'s Rotation',
        text: 'A day on Venus (243 Earth days) is longer than its year (225 Earth days). It also rotates backward!'
    },
    {
        icon: 'fa-users',
        title: 'Space Smell',
        text: 'Astronauts report that space smells like seared steak, hot metal, and welding fumes!'
    },
    {
        icon: 'fa-infinity',
        title: 'The Universe\'s Age',
        text: 'The universe is approximately 13.8 billion years old and is still expanding at an accelerating rate.'
    }
];

let currentFactIndex = 0;

/**
 * Updates the fact display
 */
const updateFact = () => {
    const fact = spaceFacts[currentFactIndex];
    
    select('#factIcon').innerHTML = `<i class="fas ${fact.icon}"></i>`;
    select('#factTitle').textContent = fact.title;
    select('#factText').textContent = fact.text;
    select('#factNumber').textContent = currentFactIndex + 1;
    select('#factTotal').textContent = spaceFacts.length;
};

/**
 * Shows next fact
 */
const nextFact = () => {
    currentFactIndex = (currentFactIndex + 1) % spaceFacts.length;
    updateFact();
};

/**
 * Shows previous fact
 */
const previousFact = () => {
    currentFactIndex = (currentFactIndex - 1 + spaceFacts.length) % spaceFacts.length;
    updateFact();
};

/**
 * Initializes the facts slider
 */
const initFactsSlider = () => {
    updateFact();
    
    // Auto-advance every 8 seconds
    setInterval(nextFact, 8000);
};

// ====================================
// ROCKET LAUNCH ANIMATION
// ====================================

/**
 * Triggers rocket launch animation
 */
const launchRocket = () => {
    const rocket = select('#rocketLaunch');
    
    rocket.classList.add('launching');
    
    // Play sound effect (simulated with console)
    console.log('🚀 Rocket launching!');
    
    setTimeout(() => {
        rocket.classList.remove('launching');
        showNotification('Mission launched successfully! 🚀', 'success');
        
        // Scroll to solar system
        setTimeout(() => {
            scrollToSection('solar-system');
        }, 500);
    }, 3000);
};

// ====================================
// SCROLL TO TOP BUTTON
// ====================================

/**
 * Initializes scroll to top button
 */
const initScrollToTop = () => {
    const scrollTopBtn = select('#scrollTop');

    const handleScroll = () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    window.addEventListener('scroll', debounce(handleScroll, 100));
    scrollTopBtn.addEventListener('click', scrollToTop);
};

// ====================================
// ANIMATED COUNTERS
// ====================================

/**
 * Animates number counters
 */
const initCounters = () => {
    const counters = selectAll('.stat-number');
    let hasAnimated = false;

    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    };

    const checkScroll = () => {
        if (hasAnimated) return;

        const factsSection = select('#facts');
        if (factsSection) {
            const rect = factsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                counters.forEach(counter => animateCounter(counter));
                hasAnimated = true;
            }
        }
    };

    window.addEventListener('scroll', debounce(checkScroll, 100));
    checkScroll();
};

// ====================================
// SCROLL ANIMATIONS
// ====================================

/**
 * Initializes scroll-triggered animations
 */
const initScrollAnimations = () => {
    const animatedElements = selectAll('[data-aos]');

    const handleScroll = () => {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('aos-animate');
            }
        });
    };

    window.addEventListener('scroll', debounce(handleScroll, 50));
    handleScroll();
};

// ====================================
// CONTACT FORM
// ====================================

/**
 * Handles contact form submission
 */
const initContactForm = () => {
    const form = select('#contactForm');

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            message: form.message.value.trim()
        };

        // Validation
        if (!formData.name || !formData.email || !formData.message) {
            showNotification('Please fill in all fields! 📝', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showNotification('Please enter a valid email address! 📧', 'error');
            return;
        }

        // Success
        showNotification('Transmission received! We\'ll contact you soon! 📡', 'success');
        form.reset();

        console.log('Contact form submitted:', formData);
    };

    form.addEventListener('submit', handleSubmit);
};

/**
 * Shows notification message
 * @param {string} message - Message to display
 * @param {string} type - 'success' or 'error'
 */
const showNotification = (message, type = 'success') => {
    const existingNotification = select('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #ef4444, #dc2626)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 1rem;
        box-shadow: 0 0 20px ${type === 'success' ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)'};
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        font-weight: 600;
        border: 1px solid ${type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'};
    `;

    if (!select('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
};

// ====================================
// KEYBOARD SHORTCUTS
// ====================================

/**
 * Initializes keyboard navigation
 */
const initKeyboardNavigation = () => {
    document.addEventListener('keydown', (e) => {
        // Close mobile menu with Escape
        if (e.key === 'Escape') {
            const hamburger = select('#hamburger');
            const navMenu = select('#navMenu');
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
        
        // Space bar to launch rocket
        if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            launchRocket();
        }
    });
};

// ====================================
// PERFORMANCE MONITORING
// ====================================

/**
 * Logs performance metrics
 */
const logPerformance = () => {
    window.addEventListener('load', () => {
        if ('performance' in window) {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;

            console.group('🌌 Cosmic Explorer Performance');
            console.log(`🚀 Total Load Time: ${pageLoadTime}ms`);
            console.log(`⭐ Stars Generated: 200`);
            console.log(`🪐 Planets Loaded: 8`);
            console.groupEnd();
        }
    });
};

// ====================================
// INITIALIZATION
// ====================================

/**
 * Main initialization function
 */
const init = () => {
    console.log('🌌 Cosmic Explorer - Initializing...');
    console.log('%c🚀 Ready to explore the universe!', 'color: #00d9ff; font-size: 16px; font-weight: bold;');

    // Initialize all features
    createStarfield();
    initNavigation();
    initSolarSystem();
    initFactsSlider();
    initScrollToTop();
    initCounters();
    initScrollAnimations();
    initContactForm();
    initKeyboardNavigation();
    logPerformance();

    console.log('✅ Launch sequence complete!');
};

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ====================================
// EXPOSE FUNCTIONS TO GLOBAL SCOPE
// ====================================
window.scrollToSection = scrollToSection;
window.closePlanetInfo = closePlanetInfo;
window.nextFact = nextFact;
window.previousFact = previousFact;
window.launchRocket = launchRocket;

// ====================================
// ERROR HANDLING
// ====================================

window.addEventListener('error', (e) => {
    console.error('⚠️ Houston, we have a problem:', e.message);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('⚠️ Unhandled Promise:', e.reason);
});
