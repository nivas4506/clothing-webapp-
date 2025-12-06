// ===== PLANET DATA WITH PRODUCT INFO =====
const planetData = [
    {
        name: 'Mercury',
        size: 0.4,
        distance: 8,
        color: 0x8c7853,
        speed: 0.04,
        price: 299.99,
        category: 'Terrestrial Collection',
        description: 'The smallest and fastest planet in our solar system. This exclusive piece captures the essence of speed and precision.',
        specs: {
            diameter: '4,879 km',
            distance: '57.9M km',
            type: 'Terrestrial'
        },
        icon: '☿️'
    },
    {
        name: 'Venus',
        size: 0.9,
        distance: 12,
        color: 0xffc649,
        speed: 0.015,
        price: 449.99,
        category: 'Terrestrial Collection',
        description: 'The brightest planet in our sky, known for its stunning beauty. A perfect addition to any cosmic collection.',
        specs: {
            diameter: '12,104 km',
            distance: '108.2M km',
            type: 'Terrestrial'
        },
        icon: '♀️'
    },
    {
        name: 'Earth',
        size: 1,
        distance: 16,
        color: 0x4a90e2,
        speed: 0.01,
        price: 599.99,
        category: 'Terrestrial Collection',
        description: 'Our home planet, the only known world with life. A precious gem in the cosmic ocean.',
        specs: {
            diameter: '12,742 km',
            distance: '149.6M km',
            type: 'Terrestrial'
        },
        icon: '🌍'
    },
    {
        name: 'Mars',
        size: 0.5,
        distance: 20,
        color: 0xcd5c5c,
        speed: 0.008,
        price: 399.99,
        category: 'Terrestrial Collection',
        description: 'The Red Planet, a world of mystery and future exploration. Perfect for the adventurous collector.',
        specs: {
            diameter: '6,779 km',
            distance: '227.9M km',
            type: 'Terrestrial'
        },
        icon: '♂️'
    },
    {
        name: 'Jupiter',
        size: 2.5,
        distance: 28,
        color: 0xc88b3a,
        speed: 0.002,
        price: 899.99,
        category: 'Gas Giant Collection',
        description: 'The largest planet in our solar system. A magnificent giant that commands attention and respect.',
        specs: {
            diameter: '139,820 km',
            distance: '778.5M km',
            type: 'Gas Giant'
        },
        icon: '♃'
    },
    {
        name: 'Saturn',
        size: 2.2,
        distance: 36,
        color: 0xfad5a5,
        speed: 0.0009,
        price: 1299.99,
        category: 'Gas Giant Collection',
        description: 'The ringed beauty of our solar system. An iconic masterpiece that defines elegance in space.',
        specs: {
            diameter: '116,460 km',
            distance: '1.43B km',
            type: 'Gas Giant'
        },
        icon: '♄',
        hasRings: true
    },
    {
        name: 'Uranus',
        size: 1.8,
        distance: 44,
        color: 0x4fd0e7,
        speed: 0.0004,
        price: 799.99,
        category: 'Ice Giant Collection',
        description: 'The tilted ice giant with a unique blue-green hue. A rare find for distinguished collectors.',
        specs: {
            diameter: '50,724 km',
            distance: '2.87B km',
            type: 'Ice Giant'
        },
        icon: '♅'
    },
    {
        name: 'Neptune',
        size: 1.7,
        distance: 52,
        color: 0x4169e1,
        speed: 0.0001,
        price: 849.99,
        category: 'Ice Giant Collection',
        description: 'The deep blue world at the edge of our solar system. A mysterious treasure from the outer reaches.',
        specs: {
            diameter: '49,244 km',
            distance: '4.5B km',
            type: 'Ice Giant'
        },
        icon: '♆'
    }
];

// ===== GLOBAL VARIABLES =====
let scene, camera, renderer, controls;
let planets = [];
let sun;
let raycaster, mouse;
let selectedPlanet = null;
let cart = [];
let isExploring = false;

// ===== INITIALIZATION =====
function init() {
    // Create scene
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0e27, 0.002);

    // Create camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 30, 60);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('solarSystemContainer').appendChild(renderer.domElement);

    // Add orbit controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 20;
    controls.maxDistance = 150;
    controls.enablePan = false;

    // Raycaster for mouse interaction
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    // Create solar system
    createSun();
    createPlanets();
    createStarfield();
    createAmbientLight();

    // Event listeners
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('click', onMouseClick);
    window.addEventListener('mousemove', onMouseMove);

    // Start animation
    animate();

    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 1500);
}

// ===== CREATE SUN =====
function createSun() {
    const geometry = new THREE.SphereGeometry(4, 32, 32);
    const material = new THREE.MeshBasicMaterial({
        color: 0xfdb813,
        emissive: 0xfdb813,
        emissiveIntensity: 1
    });
    sun = new THREE.Mesh(geometry, material);
    scene.add(sun);

    // Sun glow
    const glowGeometry = new THREE.SphereGeometry(4.5, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xfdb813,
        transparent: true,
        opacity: 0.3
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    sun.add(glow);

    // Sun light
    const sunLight = new THREE.PointLight(0xffffff, 2, 200);
    sunLight.position.set(0, 0, 0);
    scene.add(sunLight);
}

// ===== CREATE PLANETS =====
function createPlanets() {
    planetData.forEach((data, index) => {
        // Create planet
        const geometry = new THREE.SphereGeometry(data.size, 32, 32);
        const material = new THREE.MeshStandardMaterial({
            color: data.color,
            roughness: 0.7,
            metalness: 0.3
        });
        const planet = new THREE.Mesh(geometry, material);

        // Create orbit path
        const orbitGeometry = new THREE.RingGeometry(
            data.distance - 0.1,
            data.distance + 0.1,
            64
        );
        const orbitMaterial = new THREE.MeshBasicMaterial({
            color: 0x444444,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.2
        });
        const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
        orbit.rotation.x = Math.PI / 2;
        scene.add(orbit);

        // Add rings to Saturn
        if (data.hasRings) {
            const ringGeometry = new THREE.RingGeometry(
                data.size * 1.5,
                data.size * 2.5,
                32
            );
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: 0xc9b181,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.6
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.rotation.x = Math.PI / 2;
            planet.add(ring);
        }

        // Store planet data
        planet.userData = {
            ...data,
            angle: Math.random() * Math.PI * 2,
            orbitRadius: data.distance
        };

        planets.push(planet);
        scene.add(planet);
    });
}

// ===== CREATE STARFIELD =====
function createStarfield() {
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.7,
        transparent: true
    });

    const starVertices = [];
    for (let i = 0; i < 10000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starVertices.push(x, y, z);
    }

    starGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(starVertices, 3)
    );

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
}

// ===== CREATE AMBIENT LIGHT =====
function createAmbientLight() {
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);
}

// ===== ANIMATION LOOP =====
function animate() {
    requestAnimationFrame(animate);

    // Rotate sun
    if (sun) {
        sun.rotation.y += 0.001;
    }

    // Update planet positions
    planets.forEach(planet => {
        const data = planet.userData;
        data.angle += data.speed;

        planet.position.x = Math.cos(data.angle) * data.orbitRadius;
        planet.position.z = Math.sin(data.angle) * data.orbitRadius;
        planet.rotation.y += 0.01;
    });

    controls.update();
    renderer.render(scene, camera);
}

// ===== MOUSE INTERACTION =====
function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Raycast to detect hover
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planets);

    // Reset all planets
    planets.forEach(planet => {
        planet.material.emissive.setHex(0x000000);
    });

    // Highlight hovered planet
    if (intersects.length > 0) {
        const hoveredPlanet = intersects[0].object;
        hoveredPlanet.material.emissive.setHex(0x555555);
        document.body.style.cursor = 'pointer';
    } else {
        document.body.style.cursor = 'default';
    }
}

function onMouseClick(event) {
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(planets);

    if (intersects.length > 0) {
        const clickedPlanet = intersects[0].object;
        showProductPanel(clickedPlanet.userData);
    }
}

// ===== PRODUCT PANEL =====
function showProductPanel(planetInfo) {
    selectedPlanet = planetInfo;

    document.getElementById('productName').textContent = planetInfo.name;
    document.getElementById('productCategory').textContent = planetInfo.category;
    document.getElementById('productDescription').textContent = planetInfo.description;
    document.getElementById('productPrice').textContent = `$${planetInfo.price.toFixed(2)}`;

    document.getElementById('specDiameter').textContent = planetInfo.specs.diameter;
    document.getElementById('specDistance').textContent = planetInfo.specs.distance;
    document.getElementById('specType').textContent = planetInfo.specs.type;

    // Create 3D preview
    create3DPreview(planetInfo);

    document.getElementById('productPanel').classList.add('active');
}

function create3DPreview(planetInfo) {
    const container = document.getElementById('product3DPreview');
    container.innerHTML = '';

    const previewScene = new THREE.Scene();
    const previewCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    previewCamera.position.z = 8;

    const previewRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    previewRenderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(previewRenderer.domElement);

    const geometry = new THREE.SphereGeometry(2, 32, 32);
    const material = new THREE.MeshStandardMaterial({
        color: planetInfo.color,
        roughness: 0.7,
        metalness: 0.3
    });
    const previewPlanet = new THREE.Mesh(geometry, material);
    previewScene.add(previewPlanet);

    // Add rings if Saturn
    if (planetInfo.hasRings) {
        const ringGeometry = new THREE.RingGeometry(3, 5, 32);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: 0xc9b181,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.6
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.PI / 2;
        previewPlanet.add(ring);
    }

    const light = new THREE.PointLight(0xffffff, 1, 100);
    light.position.set(10, 10, 10);
    previewScene.add(light);

    const ambientLight = new THREE.AmbientLight(0x404040);
    previewScene.add(ambientLight);

    function animatePreview() {
        requestAnimationFrame(animatePreview);
        previewPlanet.rotation.y += 0.005;
        previewRenderer.render(previewScene, previewCamera);
    }
    animatePreview();
}

// ===== SHOPPING CART =====
function addToCart(product) {
    cart.push(product);
    updateCart();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span class="empty-icon">🛒</span>
                <p>Your cart is empty</p>
            </div>
        `;
        totalPrice.textContent = '$0.00';
        document.getElementById('checkoutBtn').disabled = true;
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
        totalPrice.textContent = `$${total.toFixed(2)}`;
        document.getElementById('checkoutBtn').disabled = false;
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

// ===== WINDOW RESIZE =====
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ===== EVENT LISTENERS =====
document.getElementById('exploreBtn').addEventListener('click', () => {
    isExploring = true;
    document.querySelector('.hero').style.opacity = '0';
    document.querySelector('.hero').style.pointerEvents = 'none';
    document.getElementById('solarSystemContainer').classList.add('active');
    document.querySelector('.controls-info').classList.add('active');

    setTimeout(() => {
        document.querySelector('.hero').style.display = 'none';
    }, 1000);
});

document.getElementById('closePanel').addEventListener('click', () => {
    document.getElementById('productPanel').classList.remove('active');
});

document.getElementById('addToCartBtn').addEventListener('click', () => {
    if (selectedPlanet) {
        addToCart(selectedPlanet);
    }
});

document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('active');
});

document.getElementById('closeCartBtn').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.remove('active');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length > 0) {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        showNotification(`Checkout successful! Total: $${total.toFixed(2)}`);
        cart = [];
        updateCart();
        document.getElementById('cartSidebar').classList.remove('active');
    }
});

// ===== INITIALIZE ON LOAD =====
window.addEventListener('load', () => {
    init();
    updateCart();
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
