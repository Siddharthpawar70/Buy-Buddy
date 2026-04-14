// Admin Dashboard Logic

// Verify Admin Login
const currentUser = JSON.parse(localStorage.getItem('buyBuddyCurrentUser'));
if (!currentUser || currentUser.role !== 'admin') {
    alert('Access Denied. Admin privileges required.');
    window.location.href = 'admin_login.html';
}

// Data
let adminUsers = JSON.parse(localStorage.getItem('buyBuddyUsers')) || [];
let adminProducts = JSON.parse(localStorage.getItem('buyBuddyProducts')) || [];

function saveAdminUsers() {
    localStorage.setItem('buyBuddyUsers', JSON.stringify(adminUsers));
}

function saveAdminProducts() {
    localStorage.setItem('buyBuddyProducts', JSON.stringify(adminProducts));
}

// UI Navigation
function showSection(sectionId, element) {
    if (element) {
        document.querySelectorAll('.admin-nav a').forEach(a => a.classList.remove('active'));
        element.classList.add('active');
    }
    document.querySelectorAll('.admin-content-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');

    if(sectionId === 'dashboard') {
        updateDashboardStats();
    } else if (sectionId === 'customers') {
        renderCustomers();
    } else if (sectionId === 'carts') {
        renderCarts();
    } else if (sectionId === 'products') {
        renderAdminProducts();
    }
}

// Logout
function logout() {
    localStorage.removeItem('buyBuddyCurrentUser');
    window.location.href = 'admin_login.html';
}

// Render Customers
function renderCustomers() {
    const tbody = document.getElementById('customers-table-body');
    if (!tbody) return;

    if (adminUsers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No customers found.</td></tr>';
        return;
    }

    tbody.innerHTML = adminUsers.map((user, index) => {
        const statusClass = user.status === 'pending' ? 'status-pending' : 'status-approved';
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="status-badge ${statusClass}">${user.status.toUpperCase()}</span></td>
                <td>
                    ${user.status === 'pending' 
                        ? `<button class="action-btn btn-approve" onclick="approveUser(${user.id})">Approve</button>`
                        : `<button class="action-btn btn-danger" onclick="suspendUser(${user.id})">Suspend</button>`
                    }
                    <button class="action-btn btn-danger" onclick="deleteUser(${user.id})" style="margin-left:5px;">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Customer Actions
function approveUser(id) {
    const user = adminUsers.find(u => u.id === id);
    if (user) {
        user.status = 'approved';
        saveAdminUsers();
        renderCustomers();
        updateDashboardStats();
    }
}

function suspendUser(id) {
    const user = adminUsers.find(u => u.id === id);
    if (user) {
        user.status = 'pending';
        saveAdminUsers();
        renderCustomers();
        updateDashboardStats();
    }
}

function deleteUser(id) {
    if(confirm('Are you sure you want to delete this customer?')) {
        adminUsers = adminUsers.filter(u => u.id !== id);
        saveAdminUsers();
        renderCustomers();
        updateDashboardStats();
    }
}

// Render Carts
function renderCarts() {
    const tbody = document.getElementById('admin-carts-body');
    if (!tbody) return;

    let cart = JSON.parse(localStorage.getItem('buyBuddyCart')) || [];
    
    if (cart.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No carts found.</td></tr>';
        return;
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    tbody.innerHTML = `
        <tr>
            <td>#CART-LOCAL</td>
            <td>Guest User</td>
            <td>${totalItems}</td>
            <td>$${totalValue.toFixed(2)}</td>
        </tr>
    `;
}

// Add Customer from Admin
function handleAddCustomer(e) {
    e.preventDefault();
    const name = document.getElementById('cust-name').value;
    const email = document.getElementById('cust-email').value;
    const password = document.getElementById('cust-password').value;

    if (adminUsers.find(u => u.email === email)) {
        alert('Email already exists.');
        return;
    }

    adminUsers.push({
        id: Date.now(),
        name,
        email,
        password,
        status: 'approved' // Admin adds them directly
    });

    saveAdminUsers();
    renderCustomers();
    updateDashboardStats();
    
    document.getElementById('add-customer-form').reset();
    alert('Customer added successfully!');
}

// Add Product
function handleAddProduct(e) {
    e.preventDefault();
    const name = document.getElementById('prod-name').value;
    const price = parseFloat(document.getElementById('prod-price').value);
    const category = document.getElementById('prod-category').value;
    const image = document.getElementById('prod-image').value;

    const newProduct = {
        id: Date.now(),
        name,
        price,
        category,
        image
    };

    adminProducts.push(newProduct);
    saveAdminProducts();
    updateDashboardStats();
    renderAdminProducts();

    document.getElementById('add-product-form').reset();
    alert('Product added successfully!');
}

// Render Products
function renderAdminProducts() {
    const tbody = document.getElementById('admin-products-table-body');
    if (!tbody) return;

    if (adminProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No products found.</td></tr>';
        return;
    }

    tbody.innerHTML = adminProducts.map((prod, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>
                <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${prod.image}" alt="" style="width:30px; height:30px; object-fit:cover; border-radius:4px;" onerror="this.src='https://placehold.co/50x50?text=P'">
                    <span>${prod.name}</span>
                </div>
            </td>
            <td>${prod.category}</td>
            <td>$${prod.price.toFixed(2)}</td>
            <td>
                <button class="action-btn btn-danger" onclick="deleteProduct(${prod.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function deleteProduct(id) {
    if(confirm('Are you sure you want to delete this product?')) {
        adminProducts = adminProducts.filter(p => p.id !== id);
        saveAdminProducts();
        renderAdminProducts();
        updateDashboardStats();
        
        // Also update the global products variable if script.js is using it
        localStorage.setItem('buyBuddyProducts', JSON.stringify(adminProducts));
    }
}

// Dashboard Update
function updateDashboardStats() {
    const totalUsers = adminUsers.length;
    const pendingUsers = adminUsers.filter(u => u.status === 'pending').length;
    
    const totalCountElem = document.getElementById('total-users-count');
    const pendingCountElem = document.getElementById('pending-users-count');
    const prodCountElem = document.getElementById('total-products-count');

    if(totalCountElem) totalCountElem.innerText = totalUsers;
    if(pendingCountElem) pendingCountElem.innerText = pendingUsers;
    if(prodCountElem) prodCountElem.innerText = adminProducts.length;
}

// Setup Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardStats();
    
    // Set admin details if available
    if(currentUser && currentUser.name) {
        document.getElementById('admin-name-display').innerText = currentUser.name;
        document.getElementById('admin-email-display').innerText = currentUser.email;
    }

    const addCustomerForm = document.getElementById('add-customer-form');
    if (addCustomerForm) addCustomerForm.addEventListener('submit', handleAddCustomer);

    const addProductForm = document.getElementById('add-product-form');
    if (addProductForm) addProductForm.addEventListener('submit', handleAddProduct);
});
