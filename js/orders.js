// Outline 2: Array Methods
// Outline 10: Dynamic UI

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateCartCounter();
    loadOrders();
    setupMobileMenu();
});

function loadOrders() {
    const ordersContainer = document.getElementById('orders-list');
    if (!ordersContainer) return;
    
    const orders = getOrdersFromStorage();
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-receipt"></i>
                <h3>No Orders Yet</h3>
                <p>Your order history will appear here</p>
                <a href="menu.html" class="btn btn-primary">Start Ordering</a>
            </div>
        `;
        return;
    }
    
    ordersContainer.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">Order #${order.id}</span>
                <span class="order-date">${new Date(order.date).toLocaleDateString()}</span>
                <span class="order-status status-${order.status}">${order.status}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name} x${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <span>Payment: ${order.paymentMethod}</span>
                <span class="order-total">Total: $${order.total.toFixed(2)}</span>
            </div>
        </div>
    `).join('');
}

function getOrdersFromStorage() {
    try {
        const orders = localStorage.getItem('restaurant_orders');
        return orders ? JSON.parse(orders) : [];
    } catch (e) {
        return [];
    }
}

function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}