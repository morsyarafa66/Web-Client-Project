document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    setupMobileMenu();
    setupThemeButton();
});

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

document.getElementById('login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('restaurant_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('restaurant_logged_in', 'true');
        localStorage.setItem('restaurant_logged_in_user', JSON.stringify(user));
        alert(`Welcome back, ${user.name}!`);
        window.location.href = 'profile.html';
    } else {
        alert('Invalid email or password. Please try again or create an account.');
    }
});