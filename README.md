# 🍽️ Bella Restaurant - Restaurant Management System

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green)

## 📖 Overview

**Bella Restaurant** is a fully-featured, client-side restaurant management system built with pure HTML, CSS, and JavaScript. It provides a complete dining experience from browsing the menu to placing orders, managing favorites, and tracking order history — all without a backend server.

> ⚡ **No backend required** — Everything runs in your browser using localStorage and Cookies!

---

## ✨ Features

### 🏠 Home Page
| Feature | Description |
|---------|-------------|
| Dynamic Hero Slider | Automatic image rotation with manual navigation |
| Feature Cards | 4 key benefits highlighting restaurant strengths |
| Special Offers | Discount badges and promotional cards |
| Customer Testimonials | Real feedback with star ratings |
| Newsletter Subscription | Email signup with success notifications |
| Today's Specials | Dynamic display of 4 featured menu items |

### 📋 Menu Page
| Feature | Description |
|---------|-------------|
| Dynamic Menu Display | All items loaded from JavaScript data array |
| Real-time Search | Search by name or description instantly |
| Category Filter | Filter by: All, Appetizer, Main, Dessert, Drink |
| Favorites System | Heart icon toggles favorites with localStorage |
| Add to Cart | One-click addition with visual feedback |
| Rating Display | Star ratings for each menu item |

### 🛒 Shopping Cart
| Feature | Description |
|---------|-------------|
| Quantity Controls | Increase/decrease item quantities |
| Remove Items | Delete items with confirm dialog |
| Real-time Total | Subtotal, discount, and total update instantly |
| Coupon System | Apply promo codes (SAVE10=10%, SAVE20=20%) |
| Empty State | Friendly message with link to menu |
| Persistent Storage | Cart saves automatically to localStorage |

### 💳 Checkout Process
| Feature | Description |
|---------|-------------|
| Form Validation | Name, email, phone, address validation |
| Order Summary | Review items before purchase |
| Payment Options | Credit Card, PayPal, Cash on Delivery |
| Order Confirmation | Success message with auto-redirect |
| Error Handling | User-friendly error messages |

### ❤️ Favorites
| Feature | Description |
|---------|-------------|
| Save Items | Heart icon toggles favorites status |
| Persistent Storage | Favorites saved per user |
| Quick Add to Cart | Add favorite items directly |
| Remove from Favorites | Easy removal with one click |

### 📦 Order History
| Feature | Description |
|---------|-------------|
| Complete Log | View all past orders |
| Order Status | Track: pending, delivered, cancelled |
| Detailed View | Items, quantities, prices, total |
| Empty State | Friendly message with order link |

### 👤 User Profile
| Feature | Description |
|---------|-------------|
| Registration | Create account with validation |
| Login | Email/password authentication |
| Profile Management | Edit personal information |
| Welcome Message | Personalized greeting |
| Logout | Clear session and redirect |

### 🎨 UI/UX Features
| Feature | Description |
|---------|-------------|
| Dark/Light Mode | Toggle themes with smooth transition |
| Toast Notifications | Non-intrusive user feedback |
| Responsive Design | Perfect on all screen sizes |
| Loading States | Visual feedback during operations |
| Confirm Dialogs | Prevent accidental deletions |
| Animated Cards | Smooth hover effects |

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantics |
| **CSS3** | Styling, animations, responsive design |
| **JavaScript ES6+** | Logic, DOM manipulation, data handling |
| **Font Awesome 6** | Icons and visual elements |
| **LocalStorage** | Client-side data persistence |
| **Cookies** | User preferences and session management |

---

## 📁 Project Structure
Bella-Restaurant/
│
├── 📄 home.html # Homepage with hero slider
├── 📄 menu.html # Dynamic menu with search/filter
├── 📄 cart.html # Shopping cart management
├── 📄 checkout.html # Order checkout with validation
├── 📄 orders.html # Order history display
├── 📄 favorites.html # Saved favorite items
├── 📄 profile.html # User profile management
├── 📄 about.html # Restaurant information
├── 📄 contact.html # Contact form and info
├── 📄 login.html # User authentication
├── 📄 register.html # New user registration
│
├── 📁 css/
│ ├── style.css # Global styles & dark mode
│ ├── home.css # Homepage specific styles
│ ├── menu.css # Menu page styles
│ ├── cart.css # Cart page styles
│ ├── checkout.css # Checkout page styles
│ ├── orders.css # Orders page styles
│ ├── favorites.css # Favorites page styles
│ ├── profile.css # Profile page styles
│ ├── about.css # About page styles
│ ├── contact.css # Contact page styles
│ └── login.css # Login/Register styles
│
├── 📁 js/
│ ├── data.js # Menu data & MenuItem class
│ ├── utils.js # Shared utilities (cart, favorites, theme)
│ ├── home.js # Homepage logic & slider
│ ├── menu.js # Menu rendering & filtering
│ ├── cart.js # Cart operations
│ ├── checkout.js # Order processing
│ ├── orders.js # Order history display
│ ├── favorites.js # Favorites management
│ ├── profile.js # Profile & logout
│ ├── about.js # About page logic
│ ├── contact.js # Contact form handling
│ └── login.js # Authentication logic
│
└── 📁 assets/
├── 📁 images/ # Restaurant images
└── 📁 icons/ # Custom icons

text

---

## 🚀 How to Run

### Option 1: Direct Open
```bash
1. Download or clone this repository
2. Navigate to the project folder
3. Double-click home.html
4. The website opens in your default browser
Option 2: Live Server (Recommended)
bash
# Using VS Code Live Server extension
Right-click on home.html → Open with Live Server

# Or using Python
python -m http.server 8000
# Then visit http://localhost:8000
Option 3: GitHub Pages
bash
1. Push repository to GitHub
2. Enable GitHub Pages in settings
3. Access via https://yourusername.github.io/repo-name/home.html
🔐 Demo Accounts
Demo User (Pre-registered)
Field	Value
Email	demo@example.com
Password	demo123
Create Your Own Account
bash
1. Click "Create Account" on login page
2. Fill in your details (name, email, phone, password)
3. Submit registration
4. Start ordering immediately!
🎫 Coupon Codes
Code	Discount	Validity
SAVE10	10% off	Unlimited
SAVE20	20% off	Unlimited
📋 All 10 Required Outlines Implemented
#	Requirement	Location in Code	Status
1	Objects & Classes	js/data.js - MenuItem class	✅
2	Arrays & Array Methods	js/menu.js, js/cart.js - map, filter, reduce, find	✅
3	DOM Manipulation	All JS files - createElement, innerHTML, appendChild	✅
4	Event Listeners	All JS files - addEventListener for click, input, submit	✅
5	Functions	js/utils.js - 15+ reusable functions with clear purposes	✅
6	localStorage	js/utils.js - getCart, saveCart, getFavorites, saveFavorites	✅
7	Cookies	js/utils.js - setCookie, getCookie for theme and login	✅
8	Validation	js/checkout.js, js/register.js - email, phone, password validation	✅
9	Error Handling	All JS files - try/catch blocks with user feedback	✅
10	Dynamic UI	js/cart.js, js/menu.js - real-time updates without page reload	✅
🖥️ Browser Support
Browser	Minimum Version	Status
Google Chrome	90+	✅ Fully Supported
Mozilla Firefox	88+	✅ Fully Supported
Microsoft Edge	90+	✅ Fully Supported
Apple Safari	14+	✅ Fully Supported
Opera	76+	✅ Fully Supported
📱 Responsive Design Breakpoints
Device	Screen Width	Layout Adjustments
Desktop	1200px+	Full grid layouts, horizontal navigation
Tablet	768px - 1199px	Adjusted spacing, flexible grids
Mobile	320px - 767px	Stacked layout, hamburger menu, larger touch targets
🔄 Data Persistence Architecture
All user data is stored locally in the browser:

Data Type	Storage Method	Key Format	Persistence
Users	localStorage	restaurant_users	Permanent
Cart	localStorage	restaurant_cart_${email}	Permanent
Favorites	localStorage	restaurant_favorites_${email}	Permanent
Orders	localStorage	restaurant_orders_${email}	Permanent
Profile	localStorage	restaurant_profile_${email}	Permanent
Theme	Cookie	theme	7 days
Login Session	Cookie	restaurant_logged_in	7 days
🎯 Future Enhancements
Backend integration with Node.js + MongoDB

Real-time order tracking with WebSockets

Payment gateway integration (Stripe/PayPal)

Email notifications for order confirmation

Admin dashboard for restaurant management

Multi-language support (English/Arabic)

PDF invoice generation for orders

WhatsApp order integration

Loyalty points system

Table reservation system

👥 Team
Role	Name
Full-stack Developer	[Morsy Arafa]
Project Supervisor	Alhamza Ashoosh
📞 Contact Information
Method	Details
Email	info@bellarestaurant.com
Phone	+1 (555) 123-4567
Address	123 Bella Street, Foodie City, FC 12345
Website	www.bellarestaurant.com
📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

text
MIT License

Copyright (c) 2026 Bella Restaurant Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files...
🙏 Acknowledgments
Source	Contribution
Pexels	High-quality restaurant images
Unsplash	Additional photography
Font Awesome	Icon library
Google Fonts	Poppins font family
📊 Project Statistics
Metric	Value
HTML Files	11
CSS Files	11
JavaScript Files	12
Total Lines of Code	5000+
Features Implemented	25+
Development Time	2 weeks
🏆 Key Achievements
✅ 10/10 Required Outlines Completed

✅ Fully Responsive Design

✅ Persistent Data Storage

✅ Professional UI/UX

✅ No External Dependencies

✅ Cross-browser Compatible

<div align="center">
⭐ If you like this project, give it a star on GitHub! ⭐
Made with ❤️ by Bella Restaurant Team

© 2026 Bella Restaurant - All Rights Reserved

</div> ```