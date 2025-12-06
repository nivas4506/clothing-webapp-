// ===== CLOTHING PRODUCT DATA =====
const clothingProducts = [
    {
        name: 'Classic Denim Jacket',
        category: 'Men\'s Outerwear',
        price: 129.99,
        description: 'Timeless denim jacket with premium wash and perfect fit. A wardrobe essential for every season.',
        specs: {
            material: '100% Cotton',
            sizes: 'S, M, L, XL',
            color: 'Blue Denim'
        },
        icon: '🧥',
        filter: 'mens'
    },
    {
        name: 'Silk Evening Dress',
        category: 'Women\'s Formal',
        price: 249.99,
        description: 'Elegant silk dress perfect for special occasions. Features a flattering silhouette and luxurious fabric.',
        specs: {
            material: '100% Silk',
            sizes: 'XS, S, M, L',
            color: 'Midnight Blue'
        },
        icon: '👗',
        filter: 'womens'
    },
    {
        name: 'Premium Leather Sneakers',
        category: 'Footwear',
        price: 179.99,
        description: 'Handcrafted leather sneakers combining comfort and style. Perfect for casual and semi-formal occasions.',
        specs: {
            material: 'Genuine Leather',
            sizes: '7-12 US',
            color: 'White/Black'
        },
        icon: '👟',
        filter: 'footwear'
    },
    {
        name: 'Cashmere Sweater',
        category: 'Women\'s Knitwear',
        price: 199.99,
        description: 'Ultra-soft cashmere sweater for ultimate comfort. A luxury piece that elevates any outfit.',
        specs: {
            material: '100% Cashmere',
            sizes: 'XS, S, M, L, XL',
            color: 'Cream'
        },
        icon: '🧶',
        filter: 'womens'
    },
    {
        name: 'Tailored Suit',
        category: 'Men\'s Formal',
        price: 499.99,
        description: 'Impeccably tailored suit for the modern professional. Premium fabric with perfect drape and fit.',
        specs: {
            material: 'Wool Blend',
            sizes: '36-46 Regular',
            color: 'Charcoal Gray'
        },
        icon: '🤵',
        filter: 'mens'
    },
    {
        name: 'Designer Handbag',
        category: 'Accessories',
        price: 349.99,
        description: 'Luxurious leather handbag with timeless design. Spacious interior with multiple compartments.',
        specs: {
            material: 'Italian Leather',
            sizes: 'One Size',
            color: 'Burgundy'
        },
        icon: '👜',
        filter: 'accessories'
    },
    {
        name: 'Athletic Running Shoes',
        category: 'Footwear',
        price: 149.99,
        description: 'High-performance running shoes with advanced cushioning. Engineered for comfort and speed.',
        specs: {
            material: 'Mesh/Synthetic',
            sizes: '6-13 US',
            color: 'Black/Neon'
        },
        icon: '🏃',
        filter: 'footwear'
    },
    {
        name: 'Linen Summer Dress',
        category: 'Women\'s Casual',
        price: 89.99,
        description: 'Breezy linen dress perfect for warm weather. Comfortable, stylish, and effortlessly chic.',
        specs: {
            material: '100% Linen',
            sizes: 'XS, S, M, L, XL',
            color: 'Coral'
        },
        icon: '🌸',
        filter: 'womens'
    },
    {
        name: 'Leather Messenger Bag',
        category: 'Accessories',
        price: 229.99,
        description: 'Professional leather messenger bag with laptop compartment. Perfect for work and travel.',
        specs: {
            material: 'Full-Grain Leather',
            sizes: 'One Size',
            color: 'Brown'
        },
        icon: '💼',
        filter: 'accessories'
    },
    {
        name: 'Slim Fit Chinos',
        category: 'Men\'s Casual',
        price: 79.99,
        description: 'Versatile slim-fit chinos in premium cotton. Perfect for both casual and smart-casual looks.',
        specs: {
            material: 'Cotton Twill',
            sizes: '28-38 Waist',
            color: 'Khaki'
        },
        icon: '👖',
        filter: 'mens'
    },
    {
        name: 'Wool Trench Coat',
        category: 'Women\'s Outerwear',
        price: 299.99,
        description: 'Classic trench coat in premium wool blend. Timeless elegance for any season.',
        specs: {
            material: 'Wool Blend',
            sizes: 'XS, S, M, L',
            color: 'Camel'
        },
        icon: '🧥',
        filter: 'womens'
    },
    {
        name: 'Luxury Watch',
        category: 'Accessories',
        price: 599.99,
        description: 'Swiss-made timepiece with automatic movement. A statement of sophistication and precision.',
        specs: {
            material: 'Stainless Steel',
            sizes: 'Adjustable',
            color: 'Silver/Black'
        },
        icon: '⌚',
        filter: 'accessories'
    }
];

// ===== CART MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem('novaCart')) || [];

function addToCart(product) {
    cart.push(product);
    saveCart();
    updateCart();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
}

function saveCart() {
    localStorage.setItem('novaCart', JSON.stringify(cart));
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    if (cartCount) cartCount.textContent = cart.length;

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <span class="empty-icon">🛒</span>
                    <p>Your cart is empty</p>
                </div>
            `;
            if (totalPrice) totalPrice.textContent = '$0.00';
            const checkoutBtn = document.getElementById('checkoutBtn');
            if (checkoutBtn) checkoutBtn.disabled = true;
        } else {
            cartItems.innerHTML = cart.map((item, index) => `
                <div class="cart-item">
                    <div class="cart-item-icon">${item.icon}</div>
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            `).join('');

            const total = cart.reduce((sum, item) => sum + item.price, 0);
            if (totalPrice) totalPrice.textContent = `$${total.toFixed(2)}`;
            const checkoutBtn = document.getElementById('checkoutBtn');
            if (checkoutBtn) checkoutBtn.disabled = false;
        }
    }
}

// ===== NOTIFICATIONS =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===== RENDER PRODUCTS =====
let currentFilter = 'all';
let currentSort = 'default';
let productsToDisplay = [...clothingProducts];

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    // Apply filter
    let filtered = currentFilter === 'all'
        ? [...clothingProducts]
        : clothingProducts.filter(p => p.filter === currentFilter);

    // Apply sort
    switch (currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    productsToDisplay = filtered;

    grid.innerHTML = filtered.map(product => `
        <div class="product-card" data-filter="${product.filter}">
            <div class="product-card-icon">${product.icon}</div>
            <div class="product-card-content">
                <h3 class="product-card-name">${product.name}</h3>
                <p class="product-card-category">${product.category}</p>
                <p class="product-card-description">${product.description}</p>
                <div class="product-card-specs">
                    <span>📏 ${product.specs.sizes}</span>
                    <span>🎨 ${product.specs.color}</span>
                </div>
                <div class="product-card-footer">
                    <span class="product-card-price">$${product.price.toFixed(2)}</span>
                    <button class="product-card-btn" onclick='addToCart(${JSON.stringify(product)})'>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', () => {
    updateCart();

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            document.getElementById('cartSidebar').classList.add('active');
        });
    }

    // Close cart
    const closeCartBtn = document.getElementById('closeCartBtn');
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            document.getElementById('cartSidebar').classList.remove('active');
        });
    }

    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                const total = cart.reduce((sum, item) => sum + item.price, 0);
                showNotification(`Checkout successful! Total: $${total.toFixed(2)}`);
                cart = [];
                saveCart();
                updateCart();
                document.getElementById('cartSidebar').classList.remove('active');
            }
        });
    }

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProducts();
        });
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // Initial render
    renderProducts();
});

// ===== CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
