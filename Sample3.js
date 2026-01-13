// Sample3.js - Pink & Green Theme JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    
    // Hide preloader after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('fade-out');
            
            // Remove preloader from DOM after fade out
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }, 1000); // Show preloader for at least 1 second
    });
    
    // ========== MOBILE NAVIGATION ==========
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // ========== DONATION MODAL ==========
    const donationModal = document.getElementById('donationModal');
    const modalClose = document.getElementById('modalClose');
    const donateTriggers = document.querySelectorAll('.donate-trigger');
    const amountOptions = document.querySelectorAll('.amount-option');
    const customDonationInput = document.getElementById('customDonation');
    const donationTypeRadios = document.querySelectorAll('input[name="donationType"]');
    const btnDonate = document.querySelector('.btn-donate');
    
    // Open donation modal
    donateTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            donationModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close donation modal
    modalClose.addEventListener('click', closeDonationModal);
    
    donationModal.addEventListener('click', function(e) {
        if (e.target === donationModal) {
            closeDonationModal();
        }
    });
    
    function closeDonationModal() {
        donationModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Handle donation amount selection
    amountOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            amountOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Clear custom amount input
            customDonationInput.value = '';
        });
    });
    
    // Handle custom amount input
    customDonationInput.addEventListener('input', function() {
        // Remove active class from all predefined amount options
        amountOptions.forEach(opt => opt.classList.remove('active'));
    });
    
    // Handle donation type selection
    donationTypeRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            // Update UI based on selection if needed
            console.log(`Donation type changed to: ${this.value}`);
        });
    });
    
    // Handle donate button click
    btnDonate.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get selected amount
        let donationAmount = 0;
        const activeAmountOption = document.querySelector('.amount-option.active');
        
        if (activeAmountOption) {
            donationAmount = activeAmountOption.getAttribute('data-amount');
        } else if (customDonationInput.value) {
            donationAmount = customDonationInput.value;
        }
        
        // Get donation type
        let donationType = 'one-time';
        donationTypeRadios.forEach(radio => {
            if (radio.checked) {
                donationType = radio.value;
            }
        });
        
        // Validate amount
        if (!donationAmount || donationAmount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }
        
        // In a real application, this would process the donation
        // For now, show a confirmation message
        const typeText = donationType === 'monthly' ? 'monthly donation' : 'one-time donation';
        alert(`Thank you for your $${donationAmount} ${typeText}! You will be redirected to our secure payment page.`);
        
        // Close modal
        closeDonationModal();
        
        // Reset form
        amountOptions.forEach(opt => opt.classList.remove('active'));
        document.querySelector('.amount-option[data-amount="100"]').classList.add('active');
        customDonationInput.value = '';
        document.querySelector('input[name="donationType"][value="one-time"]').checked = true;
    });
    
    // ========== ANIMATED COUNTERS ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element, target, duration) {
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current).toLocaleString();
        }, 16);
    }
    
    function checkCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            
            // Start animation when element is in viewport
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(stat, target, 2000); // 2 second duration
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(stat);
        });
    }
    
    // Initialize counter animations
    checkCounters();
    
    // ========== CONTACT FORM ==========
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show success message
            alert(`Thank you, ${name}! Your message has been sent. We'll respond to you at ${email} within 48 hours.`);
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // ========== NEWSLETTER FORM ==========
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (!email) {
                alert('Please enter your email address.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Show success message
            alert(`Thank you for subscribing with ${email}! You'll receive our newsletter updates.`);
            
            // Reset form
            emailInput.value = '';
        });
    }
    
    // ========== SMOOTH SCROLLING ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or donation links
            if (href === '#' || href.startsWith('#home') || this.classList.contains('donate-trigger')) {
                return;
            }
            
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                // Scroll to target
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
    
    // ========== ACTIVE NAV LINK ON SCROLL ==========
    function updateActiveNavLink(sectionId) {
        // Remove active class from all nav links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to corresponding nav link
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveNavLink(sectionId);
            }
        });
    });
    
    // ========== HEADER SCROLL EFFECT ==========
    const header = document.querySelector('.header-main');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            header.style.backgroundColor = 'var(--white)';
        }
    });
    
    // ========== ANIMATE ELEMENTS ON SCROLL ==========
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .event-card, .sidebar-story, .feature');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animated elements
    const animatedElements = document.querySelectorAll('.service-card, .event-card, .sidebar-story, .feature');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger animation on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Trigger once on page load
    setTimeout(animateOnScroll, 500);
    
    // ========== CURRENT YEAR IN FOOTER ==========
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // ========== STORY CAROUSEL (Optional Enhancement) ==========
    // This would be an optional feature to add a rotating story carousel
    function initStoryCarousel() {
        const storyCards = document.querySelectorAll('.sidebar-story');
        let currentStory = 0;
        
        // Add highlight class to first story
        if (storyCards.length > 0) {
            storyCards[0].classList.add('highlighted');
        }
        
        // Rotate highlighted story every 5 seconds
        setInterval(() => {
            storyCards.forEach(card => card.classList.remove('highlighted'));
            storyCards[currentStory].classList.add('highlighted');
            currentStory = (currentStory + 1) % storyCards.length;
        }, 5000);
    }
    
    // Uncomment to enable story carousel
    // initStoryCarousel();
    
});