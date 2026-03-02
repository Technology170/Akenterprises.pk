// Cart State Management
let cart = JSON.parse(localStorage.getItem('freshdrop_cart')) || [];

function saveCart() {
    localStorage.setItem('freshdrop_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId, name, size, price, quantity = 1, image = '') {
    // Check if exactly same item (id + size) exists
    const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({ id: productId, name, size, price, quantity, image });
    }

    saveCart();
    openCart();
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
}

function updateQuantity(productId, size, newQuantity) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (item) {
        item.quantity = Math.max(1, parseInt(newQuantity) || 1); // Min 1
        saveCart();
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// UI Functions
function updateCartUI() {
    // Update badge numbers (if exist on nav)
    const badges = document.querySelectorAll('.cart-count-badge');
    badges.forEach(badge => {
        const count = getCartCount();
        badge.innerText = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    });

    // Update drawer total
    const totalEl = document.getElementById('cart-total-price');
    if (totalEl) {
        totalEl.innerText = `Rs. ${getCartTotal()}`;
    }

    // Render items in drawer
    const itemsContainer = document.getElementById('cart-items');
    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is currently empty.</p>';
        return;
    }

    itemsContainer.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div class="cart-item-img-container">
                <img src="${item.image || 'https://placehold.co/100x100?text=Juice'}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://placehold.co/100x100?text=Juice'">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-size">${item.size}</p>
                <div class="cart-item-bottom">
                    <div class="qty-selector">
                        <button class="qty-btn bg-cart-qty-minus" onclick="updateQuantity('${item.id}', '${item.size}', ${item.quantity - 1})">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn bg-cart-qty-plus" onclick="updateQuantity('${item.id}', '${item.size}', ${item.quantity + 1})">+</button>
                    </div>
                    <div class="cart-item-price">Rs. ${item.price * item.quantity}</div>
                </div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}', '${item.size}')">
                <i data-lucide="trash-2"></i>
            </button>
        `;
        itemsContainer.appendChild(itemEl);
    });

    // Re-initialize icons for newly added elements
    if (window.lucide) {
        lucide.createIcons();
    }
}

function openCart() {
    document.getElementById('cart-drawer')?.classList.add('active');
    document.getElementById('cart-overlay')?.classList.add('active');
}

function closeCart() {
    document.getElementById('cart-drawer')?.classList.remove('active');
    document.getElementById('cart-overlay')?.classList.remove('active');
}

// Event Listeners setup when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initial UI render
    updateCartUI();

    // Global delegation for Add to Cart buttons
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-to-cart-btn');
        if (btn) {
            e.preventDefault(); // In case it's in a link/form
            const id = btn.getAttribute('data-id');
            const size = btn.getAttribute('data-size') || '250ml';
            const price = parseInt(btn.getAttribute('data-price') || 0);

            // Find product details
            const product = products.find(p => p.id === id);
            if (product) {
                // If on homepage relative path 'images', handle paths
                const rootPrefix = window.location.pathname.includes('/pages/') ? '../' : '';
                const imagePath = `${rootPrefix}${product.image}`;
                addToCart(id, product.name, size, price, 1, imagePath);
            }
        }
    });

    // Close cart bindings
    document.getElementById('cart-close')?.addEventListener('click', closeCart);
    document.getElementById('cart-overlay')?.addEventListener('click', closeCart);
});
