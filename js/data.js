// Outline 1: Objects & Classes
// Outline 2: Arrays & Array Methods

// Menu Item Class
class MenuItem {
    constructor(id, name, category, price, image, description, rating = 4.5) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.image = image;
        this.description = description;
        this.rating = rating;
    }
}

// Restaurant Data with WORKING images from Cloudimage
const menuData = [
    new MenuItem(1, 'Grilled Salmon', 'main', 24.99, 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop', 'Fresh Atlantic salmon with lemon butter sauce, served with roasted vegetables', 4.8),
    new MenuItem(2, 'Margherita Pizza', 'main', 14.99, 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop', 'Classic Italian pizza with fresh tomato, mozzarella, and basil leaves', 4.6),
    new MenuItem(3, 'Caesar Salad', 'appetizer', 8.99, 'https://images.unsplash.com/photo-1550304943-4f24f54dd8c9?w=400&h=300&fit=crop', 'Crispy romaine lettuce with Caesar dressing, parmesan cheese, and croutons', 4.4),
    new MenuItem(4, 'Chocolate Cake', 'dessert', 6.99, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', 'Rich triple-layer chocolate cake with ganache topping', 4.9),
    new MenuItem(5, 'Iced Latte', 'drink', 4.99, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop', 'Smooth espresso blended with cold milk and ice', 4.5),
    new MenuItem(6, 'Burger Deluxe', 'main', 12.99, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', 'Juicy beef patty with cheese, lettuce, tomato, and special sauce', 4.7),
    new MenuItem(7, 'Spring Rolls', 'appetizer', 6.99, 'https://images.unsplash.com/photo-1548504710-02b66425512b?w=400&h=300&fit=crop', 'Crispy vegetable spring rolls served with sweet chili sauce', 4.3),
    new MenuItem(8, 'Cheesecake', 'dessert', 5.99, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop', 'Creamy New York style cheesecake with berry compote', 4.8),
    new MenuItem(9, 'Orange Juice', 'drink', 3.99, 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop', 'Freshly squeezed orange juice, no sugar added', 4.4),
    new MenuItem(10, 'Pasta Carbonara', 'main', 16.99, 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop', 'Creamy pasta with crispy bacon, parmesan cheese, and black pepper', 4.7),
    new MenuItem(11, 'Mozzarella Sticks', 'appetizer', 7.99, 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2b8?w=400&h=300&fit=crop', 'Golden fried mozzarella sticks with marinara sauce', 4.5),
    new MenuItem(12, 'Tiramisu', 'dessert', 6.99, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop', 'Classic Italian dessert with coffee-soaked ladyfingers', 4.9),
    new MenuItem(13, 'Strawberry Smoothie', 'drink', 5.99, 'https://images.unsplash.com/photo-1506880018603-1d42c0f2f8c8?w=400&h=300&fit=crop', 'Fresh strawberry smoothie with yogurt and honey', 4.6),
    new MenuItem(14, 'Steakhouse', 'main', 29.99, 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', 'Grilled ribeye steak with garlic butter and fries', 4.9),
    new MenuItem(15, 'Onion Rings', 'appetizer', 5.99, 'https://images.unsplash.com/photo-1639024471283-5211882c3b2b?w=400&h=300&fit=crop', 'Crispy golden onion rings with dipping sauce', 4.4)
];

// Categories
const categories = ['all', 'appetizer', 'main', 'dessert', 'drink'];

// Export for use in other files (using global scope)
window.menuData = menuData;
window.categories = categories;
window.MenuItem = MenuItem;