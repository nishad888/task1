// Wine Data Integration
const wines = [
  {
    id: '1',
    name: 'Estate Cabernet Sauvignon',
    year: 2019,
    region: 'Oakville District',
    price: 85.00,
    image: 'https://images.unsplash.com/photo-1707915803278-8be72e589c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5lJTIwYm90dGxlcyUyMGNlbGxhcnxlbnwxfHx8fDE3NzI2OTI5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '2',
    name: 'Reserve Chardonnay',
    year: 2021,
    region: 'Russian River Valley',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1681584423060-387306c1be84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHdpbmUlMjBib3R0bGUlMjBlbGVnYW50fGVufDF8fHx8MTc3MjYxOTY3MXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '3',
    name: 'Blu Prestige',
    year: 2020,
    region: 'Napa Valley',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1555919807-7a89b68186b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjB3aW5lJTIwYm90dGxlJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MjY5Mjk2Nnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: '6',
    name: 'Heritage Merlot',
    year: 2019,
    region: 'Napa Valley',
    price: 72.00,
    image: 'https://images.unsplash.com/photo-1555919807-7a89b68186b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjB3aW5lJTIwYm90dGxlJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc3MjY5Mjk2Nnww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

// State
let cart = [];

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const wineGrid = document.getElementById('wine-grid');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCountElements = document.querySelectorAll('.cart-count');
const toast = document.getElementById('toast');
const checkoutBtn = document.querySelector('.checkout-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderWines();
    setupScrollEffects();
    setupScrollSpy();
    
    // Load Cart from LocalStorage if exists
    const savedCart = localStorage.getItem('wineCart');
    if(savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
});

// Render Wines HTML
function renderWines() {
    wineGrid.innerHTML = wines.map(wine => `
        <div class="wine-card fade-in">
            <div class="wine-img-wrapper">
                <img src="${wine.image}" alt="${wine.name}" class="wine-img">
                <div class="add-to-cart-overlay">
                    <button class="btn btn-primary" onclick="addToCart('${wine.id}')">Add to Cart</button>
                </div>
            </div>
            <div class="wine-card-content">
                <p class="wine-meta">${wine.year} &bull; ${wine.region}</p>
                <h3 class="wine-title">${wine.name}</h3>
                <p class="wine-price">$${wine.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

// Navbar Scroll Effect
function setupScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-left, .reveal-right, .fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Ensure elements get faded in that are generated later or missed
function setupScrollSpy() {
    setTimeout(()=>{
        document.querySelectorAll('.wine-card').forEach(el => {
            el.classList.add('active');
        });
    }, 500);
}

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cart Functions
cartBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

window.addToCart = function(id) {
    const wine = wines.find(w => w.id === id);
    if (!wine) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...wine, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showToast(`${wine.name} added to cart`);
};

window.updateQuantity = function(id, change) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
        updateCartUI();
    }
};

window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
};

function updateCartUI() {
    // Update Counts
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(el => el.textContent = totalItems);

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div style="display: flex; align-items: center">
                        <div class="cart-quantity">
                            <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update Total Price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

function saveCart() {
    localStorage.setItem('wineCart', JSON.stringify(cart));
}

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Checkout dummy
checkoutBtn.addEventListener('click', () => {
    if(cart.length > 0) {
        showToast("Proceeding to secure checkout...");
        setTimeout(() => {
            cart = [];
            saveCart();
            updateCartUI();
            toggleCart();
        }, 1500);
    } else {
        showToast("Add some items first!");
    }
});
