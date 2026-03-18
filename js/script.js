// Product Data
const defaultProducts = [
    // Electronics (12 items)
    { id: 1, name: "Premium Laptop Pro", price: 1299.99, category: "electronics", image: "images/electronics/laptop_1.jpg" },
    { id: 2, name: "SmartPhone X1", price: 899.99, category: "electronics", image: "images/electronics/smartphone_2.jpg" },
    { id: 3, name: "Noise Cancelling Headphones", price: 299.99, category: "electronics", image: "images/electronics/headphones_3.jpg" },
    { id: 4, name: "4K Mirrorless Camera", price: 1100.00, category: "electronics", image: "images/electronics/camera_4.jpg" },
    { id: 5, name: "Elite Smartwatch", price: 199.99, category: "electronics", image: "images/electronics/smartwatch_5.jpg" },
    { id: 6, name: "Mechanical Gaming Keyboard", price: 129.99, category: "electronics", image: "images/electronics/keyboard_6.jpg" },
    { id: 7, name: "Wireless Ergonomic Mouse", price: 49.99, category: "electronics", image: "images/electronics/mouse_7.jpg" },
    { id: 8, name: "32-inch UltraWide Monitor", price: 449.99, category: "electronics", image: "images/electronics/monitor_8.jpg" },
    { id: 9, name: "Portable Bluetooth Speaker", price: 79.99, category: "electronics", image: "images/electronics/speaker_9.jpg" },
    { id: 10, name: "Graphic Tablet Pro", price: 349.99, category: "electronics", image: "images/electronics/tablet_10.jpg" },
    { id: 11, name: "4K Camera Drone", price: 799.99, category: "electronics", image: "images/electronics/drone_11.jpg" },
    { id: 12, name: "Next-Gen Gaming Console", price: 499.00, category: "electronics", image: "images/electronics/gaming_console_12.jpg" },

    // Fashion (12 items)
    { id: 13, name: "Organic Cotton T-Shirt", price: 24.99, category: "fashion", image: "images/fashion/tshirt_1.jpg" },
    { id: 14, name: "Summer Floral Dress", price: 59.99, category: "fashion", image: "images/fashion/dress_2.jpg" },
    { id: 15, name: "Slim Fit Blue Jeans", price: 45.00, category: "fashion", image: "images/fashion/jeans_3.jpg" },
    { id: 16, name: "Classic Leather Jacket", price: 149.99, category: "fashion", image: "images/fashion/jacket_4.jpg" },
    { id: 17, name: "Athletic Running Sneakers", price: 89.99, category: "fashion", image: "images/fashion/sneakers_5.jpg" },
    { id: 18, name: "Premium Pullover Hoodie", price: 49.99, category: "fashion", image: "images/fashion/hoodie_6.jpg" },
    { id: 19, name: "Pencil Skirt Professional", price: 39.99, category: "fashion", image: "images/fashion/skirt_7.jpg" },
    { id: 20, name: "Three-Piece Slim Suit", price: 299.99, category: "fashion", image: "images/fashion/suit_8.jpg" },
    { id: 21, name: "Vintage Canvas Shoes", price: 55.00, category: "fashion", image: "images/fashion/shoes_9.jpg" },
    { id: 22, name: "Winter Wool Coat", price: 120.00, category: "fashion", image: "images/fashion/coat_10.jpg" },
    { id: 23, name: "Rugged Leather Boots", price: 110.00, category: "fashion", image: "images/fashion/boots_11.jpg" },
    { id: 24, name: "Formal Button-Down Shirt", price: 34.99, category: "fashion", image: "images/fashion/shirt_12.jpg" },

    // Home Essentials (12 items)
    { id: 25, name: "Modern Desk Lamp", price: 35.99, category: "home", image: "images/home/lamp_1.jpg" },
    { id: 26, name: "Ergonomic Office Chair", price: 189.99, category: "home", image: "images/home/chair_2.jpg" },
    { id: 27, name: "Minimalist Coffee Table", price: 145.00, category: "home", image: "images/home/table_3.jpg" },
    { id: 28, name: "Decorative Throw Pillow", price: 19.99, category: "home", image: "images/home/pillow_4.jpg" },
    { id: 29, name: "Weighted Cotton Blanket", price: 69.99, category: "home", image: "images/home/blanket_5.jpg" },
    { id: 30, name: "Retro Wall Clock", price: 29.99, category: "home", image: "images/home/clock_6.jpg" },
    { id: 31, name: "Ceramic Flower Vase", price: 24.99, category: "home", image: "images/home/vase_7.jpg" },
    { id: 32, name: "Soft Moroccan Rug", price: 199.99, category: "home", image: "images/home/rug_8.jpg" },
    { id: 33, name: "Floating Wall Shelf", price: 45.00, category: "home", image: "images/home/shelf_9.jpg" },
    { id: 34, name: "Scented Soy Candle", price: 15.99, category: "home", image: "images/home/candle_10.jpg" },
    { id: 35, name: "Blackout Window Curtains", price: 39.99, category: "home", image: "images/home/curtain_11.jpg" },
    { id: 36, name: "Circular Golden Mirror", price: 89.99, category: "home", image: "images/home/mirror_12.jpg" },

    // Accessories (12 items)
    { id: 37, name: "Luxury Chronograph Watch", price: 250.00, category: "accessories", image: "images/accessories/watch_1.jpg" },
    { id: 38, name: "Bifold Leather Wallet", price: 45.00, category: "accessories", image: "images/accessories/wallet_2.jpg" },
    { id: 39, name: "Classic Buckle Belt", price: 29.99, category: "accessories", image: "images/accessories/belt_3.jpg" },
    { id: 40, name: "Gold-Plated Necklace", price: 75.00, category: "accessories", image: "images/accessories/necklace_4.jpg" },
    { id: 41, name: "Gemstone Bracelet", price: 55.00, category: "accessories", image: "images/accessories/bracelet_5.jpg" },
    { id: 42, name: "Diamond Stud Earrings", price: 120.00, category: "accessories", image: "images/accessories/earrings_6.jpg" },
    { id: 43, name: "Silver Band Ring", price: 40.00, category: "accessories", image: "images/accessories/ring_7.jpg" },
    { id: 44, name: "Waterproof Travel Backpack", price: 65.00, category: "accessories", image: "images/accessories/backpack_8.jpg" },
    { id: 45, name: "Designer Leather Handbag", price: 180.00, category: "accessories", image: "images/accessories/handbag_9.jpg" },
    { id: 46, name: "Polarized Sunglasses", price: 89.99, category: "accessories", image: "images/accessories/sunglasses_10.jpg" },
    { id: 47, name: "Silk Floral Scarf", price: 35.00, category: "accessories", image: "images/accessories/scarf_11.jpg" },
    { id: 48, name: "Classic Sun Hat", price: 20.00, category: "accessories", image: "images/accessories/hat_12.jpg" },

    // Beauty & Care (12 items)
    { id: 49, name: "Matte Lipstick Red", price: 18.99, category: "beauty", image: "images/beauty/lipstick_1.jpg" },
    { id: 50, name: "Signature Eau de Parfum", price: 120.00, category: "beauty", image: "images/beauty/perfume_2.jpg" },
    { id: 51, name: "Vitamin C Face Serum", price: 45.00, category: "beauty", image: "images/beauty/serum_3.jpg" },
    { id: 52, name: "Hydrating Shampoo", price: 22.99, category: "beauty", image: "images/beauty/shampoo_4.jpg" },
    { id: 53, name: "Shea Butter Body Lotion", price: 15.99, category: "beauty", image: "images/beauty/lotion_5.jpg" },
    { id: 54, name: "Night Repair Face Cream", price: 55.00, category: "beauty", image: "images/beauty/cream_6.jpg" },
    { id: 55, name: "Makeup Brush Set (12pc)", price: 39.99, category: "beauty", image: "images/beauty/makeup_7.jpg" },
    { id: 56, name: "Organic Lavender Soap", price: 8.99, category: "beauty", image: "images/beauty/soap_8.jpg" },
    { id: 57, name: "Gentle Foaming Cleanser", price: 19.99, category: "beauty", image: "images/beauty/cleanser_9.jpg" },
    { id: 58, name: "Volumizing Mascara", price: 14.99, category: "beauty", image: "images/beauty/mascara_10.jpg" },
    { id: 59, name: "Precision Liquid Eyeliner", price: 11.99, category: "beauty", image: "images/beauty/eyeliner_11.jpg" },
    { id: 60, name: "Smoothing Face Toner", price: 25.00, category: "beauty", image: "images/beauty/toner_12.jpg" },
];

let products = JSON.parse(localStorage.getItem('buyBuddyProducts')) || defaultProducts;
if (!localStorage.getItem('buyBuddyProducts')) {
    localStorage.setItem('buyBuddyProducts', JSON.stringify(defaultProducts));
}

// Cart State
let cart = JSON.parse(localStorage.getItem('buyBuddyCart')) || [];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    // Auth Check for main pages
    const currentUser = JSON.parse(localStorage.getItem('buyBuddyCurrentUser'));
    const currentPage = window.location.pathname.split("/").pop();
    
    // List of pages that require login (exclude auth pages handled by auth.js)
    const securePages = ['index.html', 'shop.html', 'cart.html', 'about.html', 'contact.html', ''];
    if (securePages.includes(currentPage) && !currentUser) {
        window.location.href = 'login.html';
        return;
    }

    // Update User Icon UI to show Logout if logged in
    if (currentUser) {
        const userIconLink = document.getElementById('user-icon-link');
        if (userIconLink) {
            userIconLink.innerHTML = `<i class="fas fa-sign-out-alt" title="Logout (${currentUser.name})"></i>`;
            userIconLink.href = '#';
            userIconLink.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem('buyBuddyCurrentUser');
                window.location.href = 'login.html';
            };
        }
    }

    updateCartCount();

    // Check which page we are on
    const path = window.location.pathname;
    const page = path.split("/").pop();

    if (page === 'shop.html') {
        renderProducts(products);
        setupCategoryFilters();
    } else if (page === 'cart.html') {
        renderCart();
    } else if (page === 'index.html' || page === '') {
        renderFeaturedProducts();
    }
});

// Update Cart Count UI
function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.innerText = totalItems;
    }
}

// Render Products for Shop Page
function renderProducts(productsToRender) {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;

    productGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x400?text=Product'">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Render Featured Products (Home Page)
function renderFeaturedProducts() {
    const homeProductGrid = document.querySelector('.product-grid');
    if (!homeProductGrid) return;

    const featured = products.slice(0, 8); // Show first 8 as featured
    homeProductGrid.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x400?text=Product'">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Add to Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('buyBuddyCart', JSON.stringify(cart));
}

// Render Cart Page
function renderCart() {
    const cartTableBody = document.getElementById('cart-table-body');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');

    if (!cartTableBody) return;

    if (cart.length === 0) {
        cartTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 50px;">Your cart is empty. <a href="shop.html" style="color:var(--primary-color)">Go shopping!</a></td></tr>';
        subtotalElement.innerText = '$0.00';
        totalElement.innerText = '$0.00';
        return;
    }

    let subtotal = 0;

    cartTableBody.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        return `
            <tr>
                <td>
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div>
                            <p style="font-weight:600">${item.name}</p>
                            <small>${item.category}</small>
                        </div>
                    </div>
                </td>
                <td>$${item.price.toFixed(2)}</td>
                <td>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                </td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td><span class="remove-item" onclick="removeFromCart(${item.id})">Remove</span></td>
            </tr>
        `;
    }).join('');

    subtotalElement.innerText = `$${subtotal.toFixed(2)}`;
    totalElement.innerText = `$${subtotal.toFixed(2)}`;
}

// Update Quantity
function updateQuantity(productId, newQuantity) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = parseInt(newQuantity);
        if (item.quantity < 1) item.quantity = 1;
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
}

// Category Filters
function setupCategoryFilters() {
    const filters = document.querySelectorAll('.category-filter');
    filters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.getAttribute('data-category');

            // Update active UI
            filters.forEach(f => f.classList.remove('active'));
            e.target.classList.add('active');

            if (category === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === category);
                renderProducts(filtered);
            }
        });
    });
}
