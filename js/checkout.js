// Outline 8: Validation
// Outline 9: Error Handling
// Outline 10: Dynamic UI

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    loadOrderSummary();
    setupMobileMenu();
    setupFormValidation();
});

function loadOrderSummary() {
    const cart = getCart();
    const summaryContainer = document.getElementById('order-summary');
    
    if (!summaryContainer) return;
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = getDiscountFromCookie();
    const total = subtotal - discount;
    
    summaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        ${cart.map(item => `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('')}
        <div class="order-item">
            <span>Subtotal:</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="order-item">
            <span>Discount:</span>
            <span>$${discount.toFixed(2)}</span>
        </div>
        <div class="order-total">
            <span>Total:</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;
}

function getDiscountFromCookie() {
    const coupon = getCookie('restaurant_coupon');
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (coupon === 'SAVE10') return subtotal * 0.1;
    if (coupon === 'SAVE20') return subtotal * 0.2;
    return 0;
}

function setupFormValidation() {
    const form = document.getElementById('checkout-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            placeOrder();
        });
    }
}

function placeOrder() {
    try {
        showLoading();
        
        // Outline 8: Validation
        const name = document.getElementById('full-name')?.value.trim();
        const email = document.getElementById('email')?.value.trim();
        const phone = document.getElementById('phone')?.value.trim();
        const address = document.getElementById('address')?.value.trim();
        
        if (!name || name.length < 2) {
            throw new Error('Please enter a valid name');
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            throw new Error('Please enter a valid email address');
        }
        
        if (!phone || phone.length < 10) {
            throw new Error('Please enter a valid phone number');
        }
        
        if (!address || address.length < 10) {
            throw new Error('Please enter a complete delivery address');
        }
        
        const cart = getCart();
        if (cart.length === 0) {
            throw new Error('Your cart is empty');
        }
        
        const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
        
        // Create order
        const orders = getOrders();
        const newOrder = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: [...cart],
            total: calculateTotal(),
            customer: { name, email, phone, address },
            paymentMethod,
            status: 'pending'
        };
        
        orders.unshift(newOrder);
        saveOrders(orders);
        
        // Clear cart and coupon
        saveCart([]);
        document.cookie = 'restaurant_coupon=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        
        hideLoading();
        showToast('Order placed successfully!', 'success');
        
        setTimeout(() => {
            window.location.href = 'orders.html';
        }, 1500);
        
    } catch (error) {
        hideLoading();
        showToast(error.message, 'error');
    }
}

function calculateTotal() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return subtotal - getDiscountFromCookie();
}

function getOrders() {
    try {
        const orders = localStorage.getItem('restaurant_orders');
        return orders ? JSON.parse(orders) : [];
    } catch (e) {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem('restaurant_orders', JSON.stringify(orders));
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}