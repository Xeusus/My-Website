// Hamburger Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });

        // Smooth scrolling for anchor links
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

        // Form submission handler
        document.querySelector('.contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            e.target.reset();
        });

    // Typed.js for cycling roles (integrates with your typewriter)
document.addEventListener('DOMContentLoaded', function() {
    if (typeof Typed !== 'undefined') { // Safety check if library loads
        var typeData = new Typed(".role", {
            strings: [
                "Explore my collection of projects that blend creativity with technology.",
                "Each piece represents a unique journey in design and development.",
                "Gamer",
                "Mobile Developer",
                "Web Developer",
                "Freelancer",
                "Coder",
            ],
            loop: true,
            typeSpeed: 100,
            backSpeed: 80,
            backDelay: 1000,
        });
    } else {
        console.warn('Typed.js not loaded—check CDN.');
    }
});


    // JavaScript for Clickable Portfolio Cards and Modal (Add to your script tag or external JS)
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.portfolio-card');
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalTags = document.getElementById('modal-tags');

    // Click handler for each card
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const projectData = JSON.parse(this.dataset.project);
            modalImage.src = projectData.image;
            modalImage.alt = projectData.title;
            modalTitle.textContent = projectData.title;
            modalDescription.textContent = projectData.description;
            
            // Clear and rebuild tags
            modalTags.innerHTML = '';
            projectData.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'portfolio-tag';
                span.textContent = tag;
                modalTags.appendChild(span);
            });
            
            modal.style.display = 'block';
        });
    });

    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Close on outside click
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Stars Animation (Static + Shooting)
const shootingStarsContainer = document.getElementById('shooting-stars');

// Create static twinkling stars
function createStaticStars() {
    const numberOfStars = 100; // Adjust for more or fewer stars
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        // Random size (1-3px)
        const size = 1 + Math.random() * 2;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        // Random animation duration (2-5 seconds)
        const duration = 2 + Math.random() * 3;
        star.style.animationDuration = duration + 's';
        
        // Random delay for staggered twinkling
        star.style.animationDelay = Math.random() * 3 + 's';
        
        shootingStarsContainer.appendChild(star);
    }
}

// Create shooting stars
function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * (window.innerHeight / 3);
    
    star.style.left = startX + 'px';
    star.style.top = startY + 'px';
    
    const duration = 1 + Math.random() * 2;
    star.style.animationDuration = duration + 's';
    
    shootingStarsContainer.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, duration * 1000);
}

function startShootingStars() {
    createShootingStar();
    const nextInterval = 800 + Math.random() * 2200;
    setTimeout(startShootingStars, nextInterval);
}

// Initialize both
createStaticStars();
startShootingStars();

// Easing function for smooth curves (cubic-bezier approx)
function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Generate random waypoints: Array of {left: %, top: %}
function generateWaypoints(numPoints = 8) {
    const waypoints = [{ left: -10, top: Math.random() * 60 + 15 }]; // Start off-screen left
    for (let i = 1; i < numPoints; i++) {
        const progress = (i / (numPoints - 1)) * 110; // 0-100% + buffer
        const jitter = (Math.random() - 0.5) * 50; // Random vertical swing ±25%
        waypoints.push({
            left: progress,
            top: Math.random() * 60 + 15 + jitter // Base height + random offset
        });
    }
    waypoints.push({ left: 110, top: Math.random() * 60 + 15 }); // End off-screen right
    return waypoints;
}

// Skills Entrance Animation
document.addEventListener('DOMContentLoaded', function() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 150); // 150ms stagger per icon
    });
});

// Skills Grid Scroll Animation
document.addEventListener('DOMContentLoaded', function() {
    const gridContainer = document.querySelector('.grid-container');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.skill-card');
                cards.forEach((card, index) => {
                    setTimeout(() => card.classList.add('animate'), index * 150); // 150ms stagger
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    if (gridContainer) {
        observer.observe(gridContainer);
    }
});