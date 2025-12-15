// ===================================
// Data - Categories
// ===================================
const categories = [
    { id: 1, name: 'Pizza', icon: '🍕', count: '25 places' },
    { id: 2, name: 'Burgers', icon: '🍔', count: '18 places' },
    { id: 3, name: 'Sushi', icon: '🍣', count: '12 places' },
    { id: 4, name: 'Indian', icon: '🍛', count: '20 places' },
    { id: 5, name: 'Chinese', icon: '🥡', count: '15 places' },
    { id: 6, name: 'Desserts', icon: '🍰', count: '30 places' }
];

// ===================================
// Data - Restaurants
// ===================================
const restaurants = [
    {
        id: 1,
        name: 'Pizza Paradise',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        rating: 4.8,
        deliveryTime: '25-35 min',
        deliveryFee: 'Free delivery',
        tags: ['Pizza', 'Italian', 'Fast Food'],
        badge: 'Top Rated',
        menu: [
            {
                category: 'Pizzas',
                items: [
                    { id: 101, name: 'Margherita Pizza', description: 'Fresh tomatoes, mozzarella, basil', price: 14.99, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop' },
                    { id: 102, name: 'Pepperoni Pizza', description: 'Classic pepperoni with extra cheese', price: 16.99, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop' },
                    { id: 103, name: 'BBQ Chicken Pizza', description: 'Grilled chicken, BBQ sauce, onions', price: 18.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop' }
                ]
            },
            {
                category: 'Sides',
                items: [
                    { id: 104, name: 'Garlic Bread', description: 'Crispy garlic bread with herbs', price: 5.99, image: 'https://images.unsplash.com/photo-1619535860434-cf9b902a0a14?w=200&h=200&fit=crop' },
                    { id: 105, name: 'Caesar Salad', description: 'Fresh romaine, parmesan, croutons', price: 8.99, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=200&h=200&fit=crop' }
                ]
            }
        ]
    },
    {
        id: 2,
        name: 'Burger Barn',
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',
        rating: 4.6,
        deliveryTime: '20-30 min',
        deliveryFee: '$2.99 delivery',
        tags: ['Burgers', 'American', 'Fast Food'],
        badge: 'Popular',
        menu: [
            {
                category: 'Burgers',
                items: [
                    { id: 201, name: 'Classic Cheeseburger', description: 'Beef patty, cheese, lettuce, tomato', price: 12.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop' },
                    { id: 202, name: 'Bacon Deluxe', description: 'Double patty, crispy bacon, special sauce', price: 15.99, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=200&h=200&fit=crop' },
                    { id: 203, name: 'Mushroom Swiss', description: 'Sautéed mushrooms, swiss cheese', price: 14.99, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=200&h=200&fit=crop' }
                ]
            },
            {
                category: 'Sides',
                items: [
                    { id: 204, name: 'French Fries', description: 'Crispy golden fries', price: 4.99, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop' },
                    { id: 205, name: 'Onion Rings', description: 'Beer-battered onion rings', price: 5.99, image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=200&h=200&fit=crop' }
                ]
            }
        ]
    },
    {
        id: 3,
        name: 'Sushi Master',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop',
        rating: 4.9,
        deliveryTime: '30-45 min',
        deliveryFee: '$3.99 delivery',
        tags: ['Sushi', 'Japanese', 'Healthy'],
        badge: 'Premium',
        menu: [
            {
                category: 'Rolls',
                items: [
                    { id: 301, name: 'California Roll', description: 'Crab, avocado, cucumber', price: 12.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=200&fit=crop' },
                    { id: 302, name: 'Dragon Roll', description: 'Eel, avocado, special sauce', price: 16.99, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=200&h=200&fit=crop' },
                    { id: 303, name: 'Rainbow Roll', description: 'Assorted fresh fish on California roll', price: 18.99, image: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=200&h=200&fit=crop' }
                ]
            },
            {
                category: 'Nigiri',
                items: [
                    { id: 304, name: 'Salmon Nigiri (2pc)', description: 'Fresh Atlantic salmon', price: 6.99, image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&h=200&fit=crop' },
                    { id: 305, name: 'Tuna Nigiri (2pc)', description: 'Premium bluefin tuna', price: 8.99, image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=200&h=200&fit=crop' }
                ]
            }
        ]
    },
    {
        id: 4,
        name: 'Spice Route',
        image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
        rating: 4.7,
        deliveryTime: '35-50 min',
        deliveryFee: 'Free delivery',
        tags: ['Indian', 'Curry', 'Spicy'],
        badge: 'Authentic',
        menu: [
            {
                category: 'Curries',
                items: [
                    { id: 401, name: 'Butter Chicken', description: 'Creamy tomato-based chicken curry', price: 16.99, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&h=200&fit=crop' },
                    { id: 402, name: 'Lamb Rogan Josh', description: 'Slow-cooked lamb in aromatic spices', price: 19.99, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=200&h=200&fit=crop' },
                    { id: 403, name: 'Palak Paneer', description: 'Cottage cheese in spinach gravy', price: 14.99, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop' }
                ]
            },
            {
                category: 'Breads',
                items: [
                    { id: 404, name: 'Garlic Naan', description: 'Soft naan bread with garlic butter', price: 3.99, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=200&fit=crop' },
                    { id: 405, name: 'Biryani Rice', description: 'Fragrant basmati rice with spices', price: 5.99, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&h=200&fit=crop' }
                ]
            }
        ]
    },
    {
        id: 5,
        name: 'Dragon Wok',
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
        rating: 4.5,
        deliveryTime: '25-40 min',
        deliveryFee: '$1.99 delivery',
        tags: ['Chinese', 'Asian', 'Noodles'],
        badge: 'Best Seller',
        menu: [
            {
                category: 'Mains',
                items: [
                    { id: 501, name: 'Kung Pao Chicken', description: 'Spicy chicken with peanuts', price: 15.99, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200&h=200&fit=crop' },
                    { id: 502, name: 'Beef Chow Mein', description: 'Stir-fried noodles with beef', price: 14.99, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200&h=200&fit=crop' },
                    { id: 503, name: 'Sweet & Sour Pork', description: 'Crispy pork in tangy sauce', price: 13.99, image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=200&h=200&fit=crop' }
                ]
            },
            {
                category: 'Appetizers',
                items: [
                    { id: 504, name: 'Spring Rolls (4pc)', description: 'Crispy vegetable spring rolls', price: 6.99, image: 'https://images.unsplash.com/photo-1548507200-d51ffb3d5f9e?w=200&h=200&fit=crop' },
                    { id: 505, name: 'Dumplings (6pc)', description: 'Steamed pork dumplings', price: 8.99, image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=200&h=200&fit=crop' }
                ]
            }
        ]
    },
    {
        id: 6,
        name: 'Sweet Treats',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop',
        rating: 4.8,
        deliveryTime: '20-35 min',
        deliveryFee: '$2.49 delivery',
        tags: ['Desserts', 'Bakery', 'Sweets'],
        badge: 'New',
        menu: [
            {
                category: 'Cakes',
                items: [
                    { id: 601, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center', price: 8.99, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=200&h=200&fit=crop' },
                    { id: 602, name: 'New York Cheesecake', description: 'Creamy cheesecake with berry sauce', price: 7.99, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200&h=200&fit=crop' },
                    { id: 603, name: 'Tiramisu', description: 'Classic Italian coffee dessert', price: 9.99, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&h=200&fit=crop' }
                ]
            },
            {
                category: 'Ice Cream',
                items: [
                    { id: 604, name: 'Sundae Supreme', description: 'Vanilla ice cream, hot fudge, whipped cream', price: 6.99, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop' },
                    { id: 605, name: 'Brownie à la Mode', description: 'Warm brownie with ice cream', price: 7.99, image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=200&h=200&fit=crop' }
                ]
            }
        ]
    }
];

// ===================================
// Data - Popular Dishes
// ===================================
const popularDishes = [
    { id: 1, name: 'Pepperoni Pizza', restaurant: 'Pizza Paradise', price: 16.99, originalPrice: 19.99, discount: '15% OFF', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop' },
    { id: 2, name: 'Classic Cheeseburger', restaurant: 'Burger Barn', price: 12.99, originalPrice: 14.99, discount: '13% OFF', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
    { id: 3, name: 'Dragon Roll', restaurant: 'Sushi Master', price: 16.99, originalPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop' },
    { id: 4, name: 'Butter Chicken', restaurant: 'Spice Route', price: 16.99, originalPrice: 18.99, discount: '10% OFF', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop' },
    { id: 5, name: 'Kung Pao Chicken', restaurant: 'Dragon Wok', price: 15.99, originalPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop' },
    { id: 6, name: 'Chocolate Lava Cake', restaurant: 'Sweet Treats', price: 8.99, originalPrice: 10.99, discount: '18% OFF', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop' }
];

// ===================================
// State
// ===================================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ===================================
// DOM Elements
// ===================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkoutBtn');
const modalOverlay = document.getElementById('modalOverlay');
const restaurantModal = document.getElementById('restaurantModal');
const closeModal = document.getElementById('closeModal');
const modalRestaurantInfo = document.getElementById('modalRestaurantInfo');
const modalBody = document.getElementById('modalBody');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const categoriesGrid = document.getElementById('categoriesGrid');
const restaurantsGrid = document.getElementById('restaurantsGrid');
const dishesGrid = document.getElementById('dishesGrid');
const newsletterForm = document.getElementById('newsletterForm');

// ===================================
// Initialize App
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderRestaurants();
    renderDishes();
    updateCart();
    initScrollEffects();
    initNavLinks();
});

// ===================================
// Render Functions
// ===================================
function renderCategories() {
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card" data-category="${category.name}">
            <div class="category-icon">${category.icon}</div>
            <h3>${category.name}</h3>
            <p>${category.count}</p>
        </div>
    `).join('');

    // Add click event to filter
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const categoryName = card.dataset.category;
            showToast(`Showing ${categoryName} restaurants`);
            // Scroll to restaurants section
            document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function renderRestaurants() {
    restaurantsGrid.innerHTML = restaurants.map(restaurant => `
        <div class="restaurant-card" data-id="${restaurant.id}">
            <div class="restaurant-image">
                <img src="${restaurant.image}" alt="${restaurant.name}">
                <span class="restaurant-badge">${restaurant.badge}</span>
                <button class="restaurant-favorite">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="restaurant-info">
                <h3>${restaurant.name}</h3>
                <div class="restaurant-meta">
                    <span><i class="fas fa-star"></i> ${restaurant.rating}</span>
                    <span><i class="fas fa-clock"></i> ${restaurant.deliveryTime}</span>
                    <span>${restaurant.deliveryFee}</span>
                </div>
                <div class="restaurant-tags">
                    ${restaurant.tags.map(tag => `<span class="restaurant-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');

    // Add click event to open modal
    document.querySelectorAll('.restaurant-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.restaurant-favorite')) {
                const id = parseInt(card.dataset.id);
                openRestaurantModal(id);
            }
        });
    });

    // Add favorite functionality
    document.querySelectorAll('.restaurant-favorite').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const icon = btn.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            if (icon.classList.contains('fas')) {
                showToast('Added to favorites!');
            }
        });
    });
}

function renderDishes() {
    dishesGrid.innerHTML = popularDishes.map(dish => `
        <div class="dish-card" data-id="${dish.id}">
            <div class="dish-image">
                <img src="${dish.image}" alt="${dish.name}">
                ${dish.discount ? `<span class="dish-discount">${dish.discount}</span>` : ''}
            </div>
            <div class="dish-info">
                <h3>${dish.name}</h3>
                <p class="dish-restaurant">
                    <i class="fas fa-store"></i>
                    ${dish.restaurant}
                </p>
                <div class="dish-footer">
                    <div class="dish-price">
                        $${dish.price.toFixed(2)}
                        ${dish.originalPrice ? `<span>$${dish.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <button class="add-to-cart" data-dish='${JSON.stringify(dish)}'>
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Add to cart functionality
    document.querySelectorAll('.dish-card .add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const dish = JSON.parse(btn.dataset.dish);
            addToCart({
                id: dish.id,
                name: dish.name,
                price: dish.price,
                image: dish.image,
                restaurant: dish.restaurant
            });
        });
    });
}

// ===================================
// Modal Functions
// ===================================
function openRestaurantModal(restaurantId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (!restaurant) return;

    modalRestaurantInfo.innerHTML = `
        <img src="${restaurant.image}" alt="${restaurant.name}">
        <div>
            <h2>${restaurant.name}</h2>
            <p><i class="fas fa-star" style="color: var(--accent);"></i> ${restaurant.rating} • ${restaurant.deliveryTime} • ${restaurant.deliveryFee}</p>
        </div>
    `;

    modalBody.innerHTML = restaurant.menu.map(category => `
        <div class="menu-category">
            <h3>${category.category}</h3>
            ${category.items.map(item => `
                <div class="menu-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="menu-item-info">
                        <h4>${item.name}</h4>
                        <p>${item.description}</p>
                        <div class="menu-item-footer">
                            <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                            <button class="menu-add-btn" data-item='${JSON.stringify({ ...item, restaurant: restaurant.name })}'>
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `).join('');

    // Add event listeners to menu add buttons
    document.querySelectorAll('.menu-add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = JSON.parse(btn.dataset.item);
            addToCart({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                restaurant: item.restaurant
            });
        });
    });

    modalOverlay.classList.add('active');
    restaurantModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRestaurantModal() {
    modalOverlay.classList.remove('active');
    restaurantModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// Cart Functions
// ===================================
function addToCart(item) {
    const existingItem = cart.find(i => i.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    saveCart();
    updateCart();
    showToast(`${item.name} added to cart!`);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCart();
}

function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(itemId);
    } else {
        saveCart();
        updateCart();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <h4>Your cart is empty</h4>
                <p>Add some delicious food to get started!</p>
            </div>
        `;
        document.getElementById('cartFooter').style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.restaurant}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        document.getElementById('cartFooter').style.display = 'block';

        // Update totals
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = 2.99;
        const total = subtotal + deliveryFee;

        subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        totalEl.textContent = `$${total.toFixed(2)}`;
    }
}

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// Toast Notification
// ===================================
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ===================================
// Scroll Effects
// ===================================
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===================================
// Navigation
// ===================================
function initNavLinks() {
    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Close mobile menu
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');

            // Update active state
            document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Highlight active section on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// Event Listeners
// ===================================

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Cart toggle
cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

// Modal close
closeModal.addEventListener('click', closeRestaurantModal);
modalOverlay.addEventListener('click', closeRestaurantModal);

// Checkout button
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        showToast('Order placed successfully! 🎉');
        cart = [];
        saveCart();
        updateCart();
        closeCartSidebar();
    }
});

// Newsletter form
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    showToast('Subscribed successfully! Check your email for 50% off code.');
    newsletterForm.reset();
});

// Search functionality
document.getElementById('searchBtn').addEventListener('click', () => {
    const searchValue = document.getElementById('searchInput').value;
    if (searchValue.trim()) {
        showToast(`Searching for restaurants near "${searchValue}"`);
        document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
    } else {
        showToast('Please enter a delivery address');
    }
});

// Search on Enter key
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-links') && !e.target.closest('.hamburger')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Keyboard accessibility - close modal/cart on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeRestaurantModal();
        closeCartSidebar();
    }
});
