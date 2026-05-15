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

document.getElementById('register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    
    if (!name || !email || !password) {
        alert('Please fill in all required fields');
        return;
    }
    
    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }
    
    if (password.length < 4) {
        alert('Password must be at least 4 characters');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('restaurant_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('Email already registered. Please login instead.');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone || '',
        password: password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('restaurant_users', JSON.stringify(users));
    localStorage.setItem('restaurant_logged_in', 'true');
    localStorage.setItem('restaurant_logged_in_user', JSON.stringify(newUser));
    
    // Create empty profile for user
    localStorage.setItem(`restaurant_profile_${email}`, JSON.stringify({
        name: name,
        email: email,
        phone: phone || '',
        address: ''
    }));
    
    alert(`Welcome, ${name}! Your account has been created successfully.`);
    window.location.href = 'profile.html';
});