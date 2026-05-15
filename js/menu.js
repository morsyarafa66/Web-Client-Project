// Outline 1: Objects & Classes
// Outline 2: Arrays & Array Methods
// Outline 3: DOM Manipulation
// Outline 4: Event Listeners
// Outline 5: Functions
// Outline 8: Validation

let currentFilter = 'all';
let currentSearch = '';

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    setupMobileMenu();
    renderFilterButtons();
    renderMenuItems();
    setupEventListeners();
});

function renderFilterButtons() {
    const filterContainer = document.getElementById('filter-buttons');
    if (!filterContainer) return;
    
    filterContainer.innerHTML = window.categories.map(cat => `
        <button class="filter-btn ${currentFilter === cat ? 'active' : ''}" data-category="${cat}">
            ${cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
    `).join('');
    
    // Add event listeners to filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentFilter = btn.dataset.category;
            renderFilterButtons();
            renderMenuItems();
        });
    });
}

function renderMenuItems() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;
    
    // Outline 2: Array Methods (filter)
    let filteredItems = [...window.menuData];
    
    if (currentFilter !== 'all') {
        filteredItems = filteredItems.filter(item => item.category === currentFilter);
    }
    
    if (currentSearch.trim()) {
        filteredItems = filteredItems.filter(item => 
            item.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            item.description.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    
    if (filteredItems.length === 0) {
        menuGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-utensils"></i>
                <h3>No items found</h3>
                <p>Try a different search or category</p>
            </div>
        `;
        return;
    }
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card" data-id="${item.id}">
            <button class="favorite-btn ${isFavorite(item.id) ? 'active' : ''}" onclick="toggleFavoriteAndUpdate(${item.id}, this)">
                <i class="fas fa-heart"></i>
            </button>
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-info">
                <span class="category-badge">${item.category}</span>
                <h3>${item.name}</h3>
                <div class="rating">
                    ${'★'.repeat(Math.floor(item.rating))}${'☆'.repeat(5 - Math.floor(item.rating))}
                    <span>(${item.rating})</span>
                </div>
                <p>${item.description.substring(0, 80)}...</p>
                <div class="price">$${item.price}</div>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            renderMenuItems();
        });
    }
}

function toggleFavoriteAndUpdate(itemId, button) {
    toggleFavorite(itemId);
    button.classList.toggle('active');
    renderMenuItems();
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}

window.toggleFavoriteAndUpdate = toggleFavoriteAndUpdate;