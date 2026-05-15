// Outline 6: localStorage
// Outline 7: Cookies
// Outline 9: Error Handling
// Outline 10: Dynamic UI

let currentCart = [];

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadCart();
    setupMobileMenu();
    setupCouponListener();
    
    window.addEventListener('cartUpdated', loadCart);
});

function loadCart() {
    try {
        currentCart = getCart();
        const cartItemsContainer = document.getElementById('cart-items');
        const cartSummary = document.getElementById('cart-summary');
        
        if (!cartItemsContainer || !cartSummary) return;
        
        if (currentCart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add some delicious items from our menu!</p>
                    <a href="menu.html" class="btn btn-primary">Browse Menu</a>
                </div>
            `;
            cartSummary.innerHTML = '';
            return;
        }
        
        renderCartItems(cartItemsContainer);
        renderCartSummary(cartSummary);
        updateCartCounter();
    } catch (error) {
        console.error('Error loading cart:', error);
        showToast('Failed to load cart', 'error');
    }
}

function renderCartItems(container) {
    container.innerHTML = currentCart.map(item => {
        const menuItem = window.menuData.find(m => m.id === item.id);
        return `
            <div class="cart-item" data-id="${item.id}">
                <img src="${menuItem?.image || ''}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <div class="price">$${item.price}</div>
                </div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeCartItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
}

function renderCartSummary(container) {
    const subtotal = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = getAppliedDiscount();
    const total = subtotal - discount;
    
    container.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-line">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-line">
            <span>Discount:</span>
            <span>$${discount.toFixed(2)}</span>
        </div>
        <div class="coupon-section">
            <input type="text" id="coupon-code" placeholder="Enter coupon code">
            <button class="btn btn-outline" onclick="applyCoupon()" style="margin-top: 0.5rem;">Apply Coupon</button>
        </div>
        <div class="summary-line total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        <a href="checkout.html" class="btn btn-primary checkout-btn">Proceed to Checkout →</a>
    `;
}

let appliedDiscount = 0;

function getAppliedDiscount() {
    return appliedDiscount;
}

function applyCoupon() {
    const couponInput = document.getElementById('coupon-code');
    const code = couponInput?.value.trim().toUpperCase();
    
    // Outline 8: Validation
    if (!code) {
        showToast('Please enter a coupon code', 'error');
        return;
    }
    
    if (code === 'SAVE10') {
        const subtotal = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        appliedDiscount = subtotal * 0.1;
        showToast('Coupon applied! 10% discount', 'success');
        setCookie('restaurant_coupon', code, 1);
        loadCart();
    } else if (code === 'SAVE20') {
        const subtotal = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        appliedDiscount = subtotal * 0.2;
        showToast('Coupon applied! 20% discount', 'success');
        setCookie('restaurant_coupon', code, 1);
        loadCart();
    } else {
        showToast('Invalid coupon code', 'error');
    }
}

function updateQuantity(itemId, newQuantity) {
    if (newQuantity <= 0) {
        removeCartItem(itemId);
        return;
    }
    
    const cart = getCart();
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
        loadCart();
    }
}

function removeCartItem(itemId) {
    const cart = getCart();
    const newCart = cart.filter(i => i.id !== itemId);
    saveCart(newCart);
    loadCart();
    showToast('Item removed from cart', 'info');
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}

function setupCouponListener() {
    const savedCoupon = getCookie('restaurant_coupon');
    if (savedCoupon === 'SAVE10') {
        const subtotal = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        appliedDiscount = subtotal * 0.1;
    } else if (savedCoupon === 'SAVE20') {
        const subtotal = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        appliedDiscount = subtotal * 0.2;
    }
}

window.updateQuantity = updateQuantity;
window.removeCartItem = removeCartItem;
window.applyCoupon = applyCoupon;