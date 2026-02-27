const productsData = {
    streaming: [
        { id: 's1', name: 'Netflix Premium', elevix: 150, official: '₹649/m', savings: 76 },
        { id: 's2', name: 'Jio Hotstar Premium', elevix: 1250, official: '₹1499/y', savings: 16 },
        { id: 's3', name: 'Sony LIV', elevix: 199, official: '₹999/y', savings: 80 },
        { id: 's4', name: 'Zee5', elevix: 199, official: '₹999/y', savings: 80 },
        { id: 's5', name: 'Sun NXT', elevix: 99, official: '₹480/y', savings: 79 },
        { id: 's6', name: 'Hoichoi', elevix: 70, official: '₹999/y', savings: 92 },
        { id: 's7', name: 'Apple TV+ (6M)', elevix: 399, official: '₹99/m', savings: 32 },
        { id: 's8', name: 'Discovery+', elevix: 80, official: '₹399/m', savings: 79 },
        { id: 's9', name: 'Crunchyroll', elevix: 99, official: '₹999/y', savings: 90 },
        { id: 's10', name: 'Aha', elevix: 80, official: '₹699/y', savings: 88 },
        { id: 's11', name: 'Chaupal', elevix: 100, official: '₹999/y', savings: 89 },
        { id: 's12', name: 'MUBI', elevix: 100, official: '₹199/m', savings: 49 }
    ],
    music: [
        { id: 'm1', name: 'Spotify Premium', elevix: 60, official: '₹119/m', savings: 49 },
        { id: 'm2', name: 'JioSaavn Pro', elevix: 150, official: '₹399/y', savings: 62 },
        { id: 'm3', name: 'Tidal', elevix: 80, official: '₹119/m', savings: 32 },
        { id: 'm4', name: 'Napster', elevix: 60, official: '₹799/m', savings: 92 },
        { id: 'm5', name: 'Gaana Plus', elevix: 350, official: '₹999/y', savings: 64 }
    ],
    ai: [
        { id: 'a1', name: 'Perplexity AI Pro', elevix: 1299, official: '₹17k/y', savings: 92 },
        { id: 'a2', name: 'Cursor AI Pro', elevix: 599, official: '₹8k/y', savings: 92 },
        { id: 'a3', name: 'Blackbox AI', elevix: 499, official: '₹7k/y', savings: 92 },
        { id: 'a4', name: 'Gemini Pro + 2TB', elevix: 999, official: '₹19.5k/y', savings: 94 },
        { id: 'a5', name: 'Grammarly Premium', elevix: 999, official: '₹12k/y', savings: 91 },
        { id: 'a6', name: 'Quillbot Premium', elevix: 299, official: '₹799/m', savings: 62 },
        { id: 'a7', name: 'Ideogram Plus', elevix: 499, official: '₹8k/y', savings: 93 },
        { id: 'a8', name: 'Tabnine AI', elevix: 150, official: '₹1.1k/m', savings: 86 },
        { id: 'a9', name: 'Murf AI Pro', elevix: 700, official: '₹7k/y', savings: 90 },
        { id: 'a10', name: 'Jarvis AI', elevix: 150, official: '₹847/m', savings: 82 }
    ],
    creative: [
        { id: 'c1', name: 'Adobe Creative Cloud', elevix: 3999, official: '₹26k/y', savings: 84 },
        { id: 'c2', name: 'Adobe Express Premium', elevix: 999, official: '₹10k/y', savings: 90 },
        { id: 'c3', name: 'CapCut Pro', elevix: 199, official: '₹499/m', savings: 60 },
        { id: 'c4', name: 'Filmora 14', elevix: 499, official: '₹5k/y', savings: 90 },
        { id: 'c5', name: 'Envato Elements', elevix: 799, official: '₹2.7k/m', savings: 70 },
        { id: 'c6', name: 'Figma Professional', elevix: 499, official: '₹12k/y', savings: 95 },
        { id: 'c7', name: 'JetBrains All IDEs', elevix: 899, official: '₹12k/y', savings: 92 }
    ]
};

// Icons mapping (simplified for aesthetic)
const getIcon = (category) => {
    switch (category) {
        case 'streaming': return '<i class="fa-solid fa-play"></i>';
        case 'music': return '<i class="fa-solid fa-music"></i>';
        case 'ai': return '<i class="fa-solid fa-robot"></i>';
        case 'creative': return '<i class="fa-solid fa-pen-nib"></i>';
        default: return '<i class="fa-solid fa-box"></i>';
    }
}

// State
let cart = [];
const phone = "917888349731";

// DOM Elements
const cartBtn = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalAmount = document.getElementById('cart-total-amount');
const cartBadge = document.getElementById('cart-badge');
const proceedCheckoutBtn = document.getElementById('proceed-checkout');

// Initialize Products
function renderProducts() {
    Object.keys(productsData).forEach(category => {
        const grid = document.getElementById(`grid-${category}`);
        if (!grid) return;

        productsData[category].forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card reveal';

            card.innerHTML = `
                <div class="savings-badge">Save ${product.savings}%</div>
                <div class="product-header">
                    <div class="product-icon">${getIcon(category)}</div>
                    <div class="product-name">${product.name}</div>
                </div>
                <div class="product-price-section">
                    <div class="elevix-price">₹${product.elevix}</div>
                    <div class="official-price">Official: ${product.official}</div>
                </div>
                <div class="product-actions">
                    <button class="btn btn-secondary btn-block add-cart-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.elevix}">
                        <i class="fa-solid fa-plus"></i> Add to Cart
                    </button>
                    <button class="btn btn-primary btn-block buy-now-btn" data-name="${product.name}" data-price="${product.elevix}">
                        Buy Now
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
    });

    attachProductListeners();
}

function attachProductListeners() {
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.closest('button').dataset.id;
            const name = e.target.closest('button').dataset.name;
            const price = parseInt(e.target.closest('button').dataset.price);
            addToCart(id, name, price);

            // Visual feedback
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
            btn.style.color = 'var(--success)';
            btn.style.borderColor = 'var(--success)';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 1000);
        });
    });

    document.querySelectorAll('.buy-now-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.target.closest('button').dataset.name;
            const price = e.target.closest('button').dataset.price;

            const message = `Hi Elevix Pro, I want to buy:\n*${name}* for ₹${price}`;
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    });
}

// Cart Logic
function addToCart(id, name, price) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartUI();
    openCart();
}

function updateQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartUI();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    // Animate badge
    cartBadge.style.transform = 'scale(1.2)';
    setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);

    // Render Items
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty">Your cart is empty.</div>';
        cartTotalAmount.textContent = '₹0';
        return;
    }

    let totalAmount = 0;

    cart.forEach(item => {
        totalAmount += item.price * item.quantity;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">₹${item.price}</div>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn minus" data-id="${item.id}">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn plus" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        cartItemsContainer.appendChild(div);
    });

    cartTotalAmount.textContent = `₹${totalAmount}`;

    // Attach listeners to new elements
    document.querySelectorAll('.qty-btn.minus').forEach(btn => {
        btn.addEventListener('click', () => updateQuantity(btn.dataset.id, -1));
    });

    document.querySelectorAll('.qty-btn.plus').forEach(btn => {
        btn.addEventListener('click', () => updateQuantity(btn.dataset.id, 1));
    });

    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => removeItem(btn.dataset.id));
    });
}

// WhatsApp Multi-item Checkout
proceedCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    let message = `Hi Elevix Pro,\nI want to buy:\n\n`;
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `${item.quantity}x ${item.name} - ₹${itemTotal}\n`;
    });

    message += `\n*Total: ₹${total}*`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
});

// Cart Drawer open/close
function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Sticky Navbar effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });



// Init
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // Delay observing to allow DOM insertion setup
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => {
            revealObserver.observe(el);
        });
    }, 100);
});
