// Outline 6: localStorage
// Outline 10: Dynamic UI

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    loadFavorites();
    setupMobileMenu();
    
    window.addEventListener('favoritesUpdated', loadFavorites);
});

function loadFavorites() {
    const favoritesGrid = document.getElementById('favorites-grid');
    if (!favoritesGrid) return;
    
    const favoriteIds = getFavorites();
    
    if (favoriteIds.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-favorites">
                <i class="far fa-heart"></i>
                <h3>No Favorites Yet</h3>
                <p>Add your favorite dishes by clicking the heart icon</p>
                <a href="menu.html" class="btn btn-primary">Explore Menu</a>
            </div>
        `;
        return;
    }
    
    const favoriteItems = window.menuData.filter(item => favoriteIds.includes(item.id));
    
    favoritesGrid.innerHTML = favoriteItems.map(item => `
        <div class="favorite-card">
            <button class="remove-favorite" onclick="removeFromFavorites(${item.id})">
                <i class="fas fa-times"></i>
            </button>
            <img src="${item.image}" alt="${item.name}">
            <div class="favorite-info">
                <h3>${item.name}</h3>
                <p>${item.description.substring(0, 80)}...</p>
                <div class="price">$${item.price}</div>
                <button class="btn btn-primary" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function removeFromFavorites(itemId) {
    const favorites = getFavorites();
    const newFavorites = favorites.filter(id => id !== itemId);
    saveFavorites(newFavorites);
    loadFavorites();
    showToast('Removed from favorites', 'info');
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}

window.removeFromFavorites = removeFromFavorites;