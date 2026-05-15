// Outline 8: Validation
// Outline 9: Error Handling

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    setupMobileMenu();
    setupContactForm();
});

function setupContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            sendMessage();
        });
    }
}

function sendMessage() {
    try {
        const name = document.getElementById('contact-name')?.value.trim();
        const email = document.getElementById('contact-email')?.value.trim();
        const subject = document.getElementById('contact-subject')?.value.trim();
        const message = document.getElementById('contact-message')?.value.trim();
        
        // Validation
        if (!name || name.length < 2) {
            showToast('Please enter your name', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }
        
        if (!subject || subject.length < 3) {
            showToast('Please enter a subject', 'error');
            return;
        }
        
        if (!message || message.length < 10) {
            showToast('Please enter a message (min 10 characters)', 'error');
            return;
        }
        
        // Simulate sending
        showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Clear form
        document.getElementById('contact-name').value = '';
        document.getElementById('contact-email').value = '';
        document.getElementById('contact-subject').value = '';
        document.getElementById('contact-message').value = '';
        
    } catch (error) {
        showToast('Failed to send message', 'error');
    }
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}