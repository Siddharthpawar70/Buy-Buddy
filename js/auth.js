// Shared Authentication Logic

// Initialize users array
let users = JSON.parse(localStorage.getItem('buyBuddyUsers')) || [];

function saveUsers() {
    localStorage.setItem('buyBuddyUsers', JSON.stringify(users));
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        if (user.status === 'pending') {
            alert('Your account is pending admin approval.');
        } else {
            localStorage.setItem('buyBuddyCurrentUser', JSON.stringify({
                id: user.id,
                name: user.name,
                email: user.email,
                role: 'user'
            }));
            window.location.href = 'index.html';
        }
    } else {
        alert('Invalid email or password.');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (users.find(u => u.email === email)) {
        alert('Email already registered.');
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        status: 'pending' // requires admin approval
    };

    users.push(newUser);
    saveUsers();

    alert('Registration successful! Please wait for admin approval to log in.');
    window.location.href = 'login.html';
}

function handleAdminLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Hardcoded admin details per requirements
    if (email === 'admin@gmail.com' && password === 'admin') {
        localStorage.setItem('buyBuddyCurrentUser', JSON.stringify({
            id: 0,
            name: 'Admin',
            email: 'admin@gmail.com',
            role: 'admin'
        }));
        window.location.href = 'admin.html';
    } else {
        alert('Invalid admin credentials.');
    }
}

function logout() {
    localStorage.removeItem('buyBuddyCurrentUser');
    window.location.href = 'login.html';
}

// Attach Event Listeners on Load
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);

    const registerForm = document.getElementById('register-form');
    if (registerForm) registerForm.addEventListener('submit', handleRegister);

    const adminLoginForm = document.getElementById('admin-login-form');
    if (adminLoginForm) adminLoginForm.addEventListener('submit', handleAdminLogin);
});

// Redirect non-logged in users from certain pages (e.g. cart/checkout), but homepage and shop are open.
// Optional: If 'after user register then without admin permission user do not login' applies.
