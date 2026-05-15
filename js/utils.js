// Outline 5: Functions
// Outline 6: localStorage
// Outline 7: Cookies
// Outline 9: Error Handling

// Toast Notification System
function showToast(message, type = 'success') {
    try {
        const toast = document.createElement('div');
        toast.className = `toast-notification ${type}`;
        toast.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">✕</button>
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    } catch (error) {
        console.error('Toast error:', error);
    }
}

// Set Cookie
function setCookie(name, value, days = 7) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

// Get Cookie
function getCookie(name) {
    return document.cookie.split('; ').reduce((r, v) => {
        const parts = v.split('=');
        return parts[0] === name ? decodeURIComponent(parts[1]) : r;
    }, '');
}

// Cart Functions
function getCart() {
    try {
        const cart = localStorage.getItem('restaurant_cart');
        return cart ? JSON.parse(cart) : [];
    } catch (e) {
        console.error('Error getting cart:', e);
        return [];
    }
}

function saveCart(cart) {
    try {
        localStorage.setItem('restaurant_cart', JSON.stringify(cart));
        updateCartCounter();
        window.dispatchEvent(new Event('cartUpdated'));
    } catch (e) {
        console.error('Error saving cart:', e);
    }
}

function updateCartCounter() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const counterElements = document.querySelectorAll('.cart-counter');
    counterElements.forEach(el => {
        if (totalItems > 0) {
            el.textContent = totalItems;
            el.style.display = 'flex';
        } else {
            el.style.display = 'none';
        }
    });
}

function addToCart(itemId, name, price, quantity = 1) {
    const cart = getCart();
    const existing = cart.find(i => i.id === itemId);
    
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id: itemId, name, price, quantity });
    }
    
    saveCart(cart);
    showToast(`${name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    const cart = getCart();
    const updatedCart = cart.filter(i => i.id !== itemId);
    saveCart(updatedCart);
    showToast('Item removed from cart', 'info');
}

// Favorites Functions
function getFavorites() {
    try {
        const favorites = localStorage.getItem('restaurant_favorites');
        return favorites ? JSON.parse(favorites) : [];
    } catch (e) {
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem('restaurant_favorites', JSON.stringify(favorites));
    window.dispatchEvent(new Event('favoritesUpdated'));
}

function toggleFavorite(itemId) {
    const favorites = getFavorites();
    if (favorites.includes(itemId)) {
        const newFavorites = favorites.filter(id => id !== itemId);
        saveFavorites(newFavorites);
        showToast('Removed from favorites', 'info');
        return false;
    } else {
        favorites.push(itemId);
        saveFavorites(favorites);
        showToast('Added to favorites!', 'success');
        return true;
    }
}

function isFavorite(itemId) {
    return getFavorites().includes(itemId);
}

// Loading Screen
function showLoading() {
    let loader = document.getElementById('global-loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'global-loader';
        loader.className = 'global-loader';
        loader.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(loader);
    }
    loader.style.display = 'flex';
}

function hideLoading() {
    const loader = document.getElementById('global-loader');
    if (loader) loader.style.display = 'none';
}

// ========== DARK/LIGHT MODE - FIXED VERSION ==========
function initTheme() {
    try {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', theme);
        updateThemeToggleIcon();
    } catch(e) {
        console.error('Theme init error:', e);
    }
}

function toggleTheme() {
    try {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeToggleIcon();
        showToast(`${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode activated`, 'info');
    } catch(e) {
        console.error('Theme toggle error:', e);
    }
}

function updateThemeToggleIcon() {
    try {
        const theme = document.documentElement.getAttribute('data-theme');
        const toggleBtn = document.querySelector('#theme-toggle');
        if (toggleBtn) {
            const icon = toggleBtn.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    } catch(e) {
        console.error('Icon update error:', e);
    }
}

// Global Functions
window.showToast = showToast;
window.setCookie = setCookie;
window.getCookie = getCookie;
window.getCart = getCart;
window.saveCart = saveCart;
window.updateCartCounter = updateCartCounter;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.getFavorites = getFavorites;
window.toggleFavorite = toggleFavorite;
window.isFavorite = isFavorite;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.initTheme = initTheme;
window.toggleTheme = toggleTheme;