document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    checkLogin();
    loadProfile();
    setupMobileMenu();
    setupThemeButton();
    setupLogoutButton();
});

function checkLogin() {
    const loggedIn = localStorage.getItem('restaurant_logged_in');
    if (loggedIn !== 'true') {
        window.location.href = 'login.html';
        return;
    }
}

function loadProfile() {
    const loggedInUser = JSON.parse(localStorage.getItem('restaurant_logged_in_user') || '{}');
    const email = loggedInUser.email;
    
    if (!email) return;
    
    const profile = JSON.parse(localStorage.getItem(`restaurant_profile_${email}`) || '{}');
    
    document.getElementById('profile-name').value = profile.name || loggedInUser.name || '';
    document.getElementById('profile-email').value = profile.email || email || '';
    document.getElementById('profile-phone').value = profile.phone || '';
    document.getElementById('profile-address').value = profile.address || '';
}

function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => links.classList.toggle('active'));
    }
}

function setupThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.addEventListener('click', () => toggleTheme());
    }
}

function setupLogoutButton() {
    const btn = document.getElementById('logout-btn');
    if (btn) {
        btn.addEventListener('click', () => {
            localStorage.removeItem('restaurant_logged_in');
            localStorage.removeItem('restaurant_logged_in_user');
            alert('Logged out successfully');
            window.location.href = 'login.html';
        });
    }
}

document.getElementById('profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const loggedInUser = JSON.parse(localStorage.getItem('restaurant_logged_in_user') || '{}');
    const email = loggedInUser.email;
    
    if (!email) return;
    
    const profile = {
        name: document.getElementById('profile-name').value,
        email: document.getElementById('profile-email').value,
        phone: document.getElementById('profile-phone').value,
        address: document.getElementById('profile-address').value
    };
    
    localStorage.setItem(`restaurant_profile_${email}`, JSON.stringify(profile));
    alert('Profile saved successfully!');
});