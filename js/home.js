document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    loadSpecials();
    setupMobileMenu();
    setupSlider();
    setupNewsletter();
});

function loadSpecials() {
    try {
        const specialsContainer = document.getElementById('specials-grid');
        if (!specialsContainer) return;
        
        const specials = window.menuData.slice(0, 4);
        
        specialsContainer.innerHTML = specials.map(item => `
            <div class="special-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="special-info">
                    <h3>${item.name}</h3>
                    <p>${item.description.substring(0, 60)}...</p>
                    <div class="price">$${item.price}</div>
                    <button class="btn btn-primary" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">
                        <i class="fas fa-cart-plus"></i> Order Now
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading specials:', error);
    }
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}

function setupSlider() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelector('.slider-dots');
    
    if (!slides.length) return;
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dots.appendChild(dot);
    });
    
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        slides[index].classList.add('active');
        document.querySelectorAll('.dot')[currentSlide]?.classList.remove('active');
        document.querySelectorAll('.dot')[index]?.classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) next = 0;
        goToSlide(next);
    }
    
    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) prev = slides.length - 1;
        goToSlide(prev);
    }
    
    document.getElementById('nextSlide')?.addEventListener('click', nextSlide);
    document.getElementById('prevSlide')?.addEventListener('click', prevSlide);
    
    // Auto slide every 5 seconds
    setInterval(nextSlide, 5000);
}

function setupNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input').value;
            if (email) {
                showToast('Thanks for subscribing! 🎉', 'success');
                form.reset();
            }
        });
    }
}