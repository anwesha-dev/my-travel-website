let currentImageIndex = 0;
const galleryImages = [];

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1500);
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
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

// Search Functionality
document.getElementById('searchBtn').addEventListener('click', () => {
    const destination = document.getElementById('searchDestination').value;
    if (destination) {
        // Scroll to destination section
        document.getElementById('destination').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Highlight the searched destination
        setTimeout(() => {
            highlightDestination(destination);
        }, 1000);
    } else {
        showMessage('Please select a destination!', 'error');
    }
});

function highlightDestination(destination) {
    const cards = document.querySelectorAll('.box-card, .box-1 .box-card');
    cards.forEach(card => {
        const title = card.querySelector('h4').textContent;
        if (title.includes(destination)) {
            card.style.border = '3px solid cyan';
            card.style.animation = 'pulse 1s ease-in-out 3';
            
            setTimeout(() => {
                card.style.border = 'none';
            }, 3000);
        }
    });
}

// Booking Form Validation
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous errors
    document.querySelectorAll('.error').forEach(err => err.textContent = '');
    
    let isValid = true;
    
    // Name validation
    const name = document.getElementById('name').value.trim();
    if (name === '') {
        document.getElementById('nameError').textContent = 'Name is required';
        isValid = false;
    }
    
    // Email validation
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = 'Valid email is required';
        isValid = false;
    }
    
    // Person validation
    const person = document.getElementById('person').value;
    if (person < 1) {
        document.getElementById('personError').textContent = 'At least 1 person required';
        isValid = false;
    }
    
    // Destination validation
    const destination = document.getElementById('destination').value;
    if (destination === '') {
        document.getElementById('destinationError').textContent = 'Please select a destination';
        isValid = false;
    }
    
    // Date validation
    const date = document.getElementById('date').value;
    if (date === '') {
        document.getElementById('dateError').textContent = 'Date is required';
        isValid = false;
    } else {
        const selectedDate = new Date(date);
        const today = new Date();
        if (selectedDate < today) {
            document.getElementById('dateError').textContent = 'Date must be in the future';
            isValid = false;
        }
    }
    
    // Days validation
    const days = document.getElementById('day').value;
    if (days < 1) {
        document.getElementById('dayError').textContent = 'At least 1 day required';
        isValid = false;
    }
    
    if (isValid) {
        // Create booking summary
        const bookingSummary = `
            <div style=\"text-align: left;\">
                <h3 style=\"color: #667eea; margin-bottom: 20px;\">Booking Confirmed!</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Number of Persons:</strong> ${person}</p>
                <p><strong>Destination:</strong> ${destination}</p>
                <p><strong>Date:</strong> ${new Date(date).toLocaleString()}</p>
                <p><strong>Duration:</strong> ${days} day(s)</p>
                <p style=\"margin-top: 20px; color: #38ef7d;\"><strong>Your booking has been successfully submitted! We'll contact you soon.</strong></p>
            </div>
        `;
        
        showModal('Booking Confirmation', bookingSummary);
        bookingForm.reset();
    }
});

// Book Now Buttons
document.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const destination = e.target.getAttribute('data-destination');
        document.getElementById('destination').value = destination.toUpperCase();
        
        // Scroll to booking section
        document.getElementById('book').scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// View Details Links
document.querySelectorAll('.details-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const destination = e.target.getAttribute('data-destination');
        showDestinationDetails(destination);
    });
});

function showDestinationDetails(destination) {
    const details = {
        'Mumbai': {
            description: "Experience the vibrant city of Mumbai, India's financial capital. Visit the iconic Gateway of India, Marine Drive, and explore Bollywood!",
            highlights: ['Gateway of India', 'Marine Drive', 'Bollywood Tour', 'Local Street Food', 'Shopping at Colaba'],
            duration: '4 Days / 3 Nights',
            price: '₹10,000',
            includes: ['Hotel Accommodation', 'Breakfast', 'Local Transport', 'Tour Guide']
        },
        'Goa': {
            description: 'Relax on the beautiful beaches of Goa. Enjoy water sports, nightlife, and delicious seafood in this tropical paradise.',
            highlights: ['Beach Activities', 'Water Sports', 'Nightlife', 'Portuguese Architecture', 'Spice Plantations'],
            duration: '5 Days / 4 Nights',
            price: '₹20,599',
            includes: ['Beach Resort Stay', 'All Meals', 'Water Sports', 'Beach Activities', 'Airport Transfer']
        },
        'Manali': {
            description: 'Discover the breathtaking beauty of Manali. Perfect for adventure seekers and nature lovers with stunning mountain views.',
            highlights: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple', 'Adventure Sports', 'Snow Activities'],
            duration: '4 Days / 3 Nights',
            price: '₹15,999',
            includes: ['Hotel Stay', 'Breakfast & Dinner', 'Sightseeing', 'Adventure Activities']
        },
        'Darjeeling': {
            description: 'Experience the charm of Darjeeling, famous for its tea gardens, toy train, and stunning views of Kanchenjunga.',
            highlights: ['Tiger Hill Sunrise', 'Toy Train Ride', 'Tea Garden Visit', 'Himalayan Zoo', 'Peace Pagoda'],
            duration: '5 Days / 4 Nights',
            price: '₹22,950',
            includes: ['Hotel Accommodation', 'All Meals', 'Toy Train Tickets', 'Sightseeing Tours']
        },
        'Singapore': {
            description: 'Explore the modern city of Singapore with its iconic Marina Bay Sands, Gardens by the Bay, and diverse culture.',
            highlights: ['Marina Bay Sands', 'Gardens by the Bay', 'Universal Studios', 'Sentosa Island', 'Night Safari'],
            duration: '6 Days / 5 Nights',
            price: '₹29,999',
            includes: ['Hotel Stay', 'Breakfast', 'City Tour', 'Theme Park Tickets', 'Airport Transfers']
        },
        'Paris': {
            description: 'Fall in love with the City of Lights. Visit the Eiffel Tower, Louvre Museum, and enjoy French cuisine.',
            highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise', 'Champs-Élysées', 'Versailles Palace'],
            duration: '7 Days / 6 Nights',
            price: '₹26,000',
            includes: ['Hotel in City Center', 'Breakfast', 'Museum Tickets', 'City Tour', 'Airport Transfer']
        },
        'Dubai': {
            description: 'Experience luxury and adventure in Dubai. From Burj Khalifa to desert safaris, Dubai has it all!',
            highlights: ['Burj Khalifa', 'Desert Safari', 'Dubai Mall', 'Gold Souk', 'Palm Jumeirah'],
            duration: '5 Days / 4 Nights',
            price: '₹28,999',
            includes: ['5-Star Hotel', 'Breakfast', 'Desert Safari', 'City Tour', 'Burj Khalifa Tickets']
        },
        'Rome': {
            description: 'Step back in time in the Eternal City. Explore ancient ruins, Vatican City, and authentic Italian cuisine.',
            highlights: ['Colosseum', 'Vatican Museums', 'Trevi Fountain', 'Roman Forum', 'Pantheon'],
            duration: '6 Days / 5 Nights',
            price: '₹26,000',
            includes: ['Hotel Stay', 'Breakfast', 'Historical Site Tickets', 'Guided Tours', 'Airport Transfer']
        }
    };
    
    const info = details[destination];
    if (info) {
        const content = `
            <div style=\"text-align: left;\">
                <p style=\"margin-bottom: 15px;\">${info.description}</p>
                <h3 style=\"color: #667eea; margin: 20px 0 10px;\">Highlights:</h3>
                <ul style=\"margin-left: 20px; line-height: 2;\">
                    ${info.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
                <h3 style=\"color: #667eea; margin: 20px 0 10px;\">Package Details:</h3>
                <p><strong>Duration:</strong> ${info.duration}</p>
                <p><strong>Price:</strong> ${info.price} per person</p>
                <h3 style=\"color: #667eea; margin: 20px 0 10px;\">Package Includes:</h3>
                <ul style=\"margin-left: 20px; line-height: 2;\">
                    ${info.includes.map(i => `<li>${i}</li>`).join('')}
                </ul>
                <button onclick=\"bookDestination('${destination}')\" style=\"width: 100%; padding: 12px; background: linear-gradient(135deg, #ff6b35, #ff8c42); color: white; border: none; border-radius: 8px; font-size: 16px; font-weight: 600; cursor: pointer; margin-top: 20px;\">BOOK NOW</button>
            </div>
        `;
        showModal(destination + ' Tour Package', content);
    }
}

function bookDestination(destination) {
    document.getElementById('detailsModal').classList.remove('active');
    document.getElementById('destination').value = destination.toUpperCase();
    document.getElementById('book').scrollIntoView({
        behavior: 'smooth'
    });
}

// View All Destinations Buttons
document.getElementById('viewAllDomestic').addEventListener('click', () => {
    showMessage('All domestic destinations are displayed!', 'info');
});

document.getElementById('viewAllInternational').addEventListener('click', () => {
    showMessage('All international destinations are displayed!', 'info');
});

// Feedback Form
document.getElementById('feedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('feedbackName').value;
    const email = document.getElementById('feedbackEmail').value;
    const rating = document.getElementById('rating').value;
    const message = document.getElementById('feedbackMessage').value;
    
    if (name && email && rating && message) {
        showMessage('Thank you for your feedback! We appreciate your input.', 'success');
        document.getElementById('feedbackForm').reset();
    }
});

// Login Modal
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');

loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('active');
});

closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showMessage('Login functionality will be implemented soon!', 'info');
    loginModal.classList.remove('active');
});

// Details Modal
const detailsModal = document.getElementById('detailsModal');
const closeDetails = document.getElementById('closeDetails');

closeDetails.addEventListener('click', () => {
    detailsModal.classList.remove('active');
});

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
    if (e.target === detailsModal) {
        detailsModal.classList.remove('active');
    }
});

function showModal(title, content) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = content;
    detailsModal.classList.add('active');
}

// Gallery and Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Populate gallery images array
galleryItems.forEach((item, index) => {
    const img = item.getAttribute('data-image');
    galleryImages.push(img);
    
    item.addEventListener('click', () => {
        currentImageIndex = index;
        showLightbox();
    });
});

function showLightbox() {
    lightboxImage.src = galleryImages[currentImageIndex];
    lightbox.classList.add('active');
}

closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

prevBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex];
});

nextBtn.addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    lightboxImage.src = galleryImages[currentImageIndex];
});

// Close lightbox with escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
    }
    if (lightbox.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            prevBtn.click();
        }
        if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    }
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.animate-on-scroll').forEach(element => {
    observer.observe(element);
});

// Success/Error Message Display
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    
    if (type === 'error') {
        messageDiv.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a6f)';
    } else if (type === 'info') {
        messageDiv.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    }
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Add parallax effect to home section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const home = document.querySelector('.home');
    if (home) {
        home.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Service cards animation on hover
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('Travel Website Loaded Successfully! 🌍✈️');
// --- New Sign Up Functionality ---

const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const showLoginLink = document.getElementById('showLogin');
const showSignupLink = document.getElementById('showSignup');

// Function to switch form views
function showForm(formToShow) {
    if (formToShow === 'signup') {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        document.querySelector('.modal-content h2').textContent = 'Create New Account';
    } else {
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
        document.querySelector('.modal-content h2').textContent = 'Login to Your Account';
    }
}

// Event listeners for link clicks
showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    showForm('signup');
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    showForm('login');
});

// Update the initial login button event to show the login form first
document.getElementById('loginBtn').addEventListener('click', (e) => {
    e.preventDefault();
    showForm('login'); // Ensure it defaults to the login form
    loginModal.classList.add('active');
});

// Sign Up Form Submission and Validation
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isSignupValid = true;
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    // Simple checks (can be expanded)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
        showMessage('Name must be at least 3 characters long.', 'error');
        isSignupValid = false;
    } else if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address.', 'error');
        isSignupValid = false;
    } else if (password.length < 6) {
        showMessage('Password must be at least 6 characters.', 'error');
        isSignupValid = false;
    } else if (password !== confirmPassword) {
        showMessage('Passwords do not match.', 'error');
        isSignupValid = false;
    }

    if (isSignupValid) {
        // Placeholder for actual signup logic (e.g., sending to a server)
        showMessage(`Account created for ${name}! You can now log in.`, 'success');
        
        // Switch back to login form after successful signup
        showForm('login');
        signupForm.reset();
    }
});

// Update Login Form Submission (for better user feedback)
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Placeholder for actual login logic
    if (email && password) {
        showMessage(`Logging in with email: ${email}. Welcome back!`, 'success');
        loginModal.classList.remove('active');
        document.getElementById('loginForm').reset();
    }
});
