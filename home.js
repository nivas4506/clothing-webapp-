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
        filter: 'mens',
        image: 'denim-jacket'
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
        filter: 'womens',
        image: 'silk-dress'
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
        filter: 'footwear',
        image: 'leather-sneakers'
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
        filter: 'womens',
        image: 'cashmere-sweater'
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
        filter: 'mens',
        image: 'tailored-suit'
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
        filter: 'accessories',
        image: 'designer-handbag'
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
        filter: 'footwear',
        image: 'running-shoes'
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
        filter: 'womens',
        image: 'linen-dress'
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
        filter: 'accessories',
        image: 'messenger-bag'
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
        filter: 'mens',
        image: 'slim-chinos'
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
        filter: 'womens',
        image: 'trench-coat'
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
        filter: 'accessories',
        image: 'luxury-watch'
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

// ===== RENDER FEATURED PRODUCTS (HOME PAGE) =====
function renderFeaturedProducts() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;

    // Show first 4 products as featured
    const featured = clothingProducts.slice(0, 4);

    grid.innerHTML = featured.map(product => `
        <div class="product-card">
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
    renderFeaturedProducts();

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

    // Shop Now button
    const shopNowBtn = document.getElementById('shopNowBtn');
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', () => {
            window.location.href = 'products.html';
        });
    }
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
    
    .fashion-hero {
        background: radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%),
                    linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
    }
    
    .featured-categories {
        padding: var(--spacing-xl) 0;
        background: rgba(0, 0, 0, 0.2);
    }
    
    .categories-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: var(--spacing-lg);
        margin-top: var(--spacing-xl);
    }
    
    .category-card {
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        border-radius: 20px;
        padding: var(--spacing-xl);
        text-align: center;
        cursor: pointer;
        transition: all var(--transition-normal);
    }
    
    .category-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);
        border-color: var(--accent-purple);
    }
    
    .category-icon {
        font-size: 4rem;
        margin-bottom: var(--spacing-md);
    }
    
    .category-card h3 {
        font-family: var(--font-display);
        font-size: 1.5rem;
        margin-bottom: var(--spacing-sm);
        background: var(--gradient-cosmic);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .category-card p {
        color: rgba(255, 255, 255, 0.7);
    }
    
    .featured-products {
        padding: var(--spacing-xl) 0;
    }
    
    .view-all-container {
        text-align: center;
        margin-top: var(--spacing-xl);
    }
    
    .view-all-btn {
        background: var(--gradient-primary);
        border: none;
        padding: 1rem 2.5rem;
        border-radius: 50px;
        color: white;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-sm);
        transition: all var(--transition-normal);
        box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
    }
    
    .view-all-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
    }
`;
document.head.appendChild(style);
