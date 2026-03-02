// Main JS: Handles UI logic and global component injection

const headerHTML = `
<header class="navbar">
    <div class="container nav-container">
        <a href="../index.html" class="logo">
            <span class="logo-leaf"><i data-lucide="leaf"></i></span>
            FreshDrop
        </a>
        
        <nav class="nav-menu" id="nav-menu">
            <ul class="nav-list">
                <li><a href="../index.html" class="nav-link">Home</a></li>
                <li><a href="../pages/shop.html" class="nav-link">Shop</a></li>
                <li><a href="../pages/about.html" class="nav-link">About Us</a></li>
                <li><a href="../pages/contact.html" class="nav-link">Contact</a></li>
            </ul>
        </nav>

        <div class="nav-actions">
            <button class="cart-trigger" id="cart-trigger" aria-label="Open Cart">
                <i data-lucide="shopping-bag"></i>
                <span class="cart-count-badge" style="display:none;">0</span>
            </button>
            <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">
                <i data-lucide="menu"></i>
            </button>
        </div>
    </div>
</header>
`;

const footerHTML = `
<footer class="footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-col brand-col">
                <a href="../index.html" class="logo">
                    <span class="logo-leaf"><i data-lucide="leaf"></i></span>
                    FreshDrop
                </a>
                <p>100% natural, cold-pressed raw juices made fresh to order in Pakistan. Elevate your daily nutrition.</p>
                <div class="social-links">
                    <a href="#"><i data-lucide="instagram"></i></a>
                    <a href="#"><i data-lucide="facebook"></i></a>
                </div>
            </div>
            
            <div class="footer-col">
                <h4>Explore</h4>
                <ul>
                    <li><a href="../pages/shop.html">Shop All Juices</a></li>
                    <li><a href="../pages/about.html">Our Story</a></li>
                    <li><a href="../pages/faq.html">FAQ</a></li>
                </ul>
            </div>
            
            <div class="footer-col">
                <h4>Legal</h4>
                <ul>
                    <li><a href="../pages/privacy.html">Privacy Policy</a></li>
                    <li><a href="../pages/terms.html">Terms & Conditions</a></li>
                </ul>
            </div>
            
            <div class="footer-col">
                <h4>Contact</h4>
                <ul>
                    <li><i data-lucide="map-pin"></i> Karachi, Pakistan</li>
                    <li><i data-lucide="phone"></i> +92 300 1234567</li>
                    <li><i data-lucide="mail"></i> hello@freshdrop.pk</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} FreshDrop Juice. All rights reserved.</p>
        </div>
    </div>
</footer>
`;

function injectLayout() {
    const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');

    // Fix paths based on current location
    let finalHeader = headerHTML;
    let finalFooter = footerHTML;

    if (isHomePage) {
        finalHeader = finalHeader.replace(/\.\.\//g, '');
        finalFooter = finalFooter.replace(/\.\.\//g, '');
    }

    const headerContainer = document.getElementById('header-container');
    const footerContainer = document.getElementById('footer-container');

    if (headerContainer) headerContainer.innerHTML = finalHeader;
    if (footerContainer) footerContainer.innerHTML = finalFooter;
}

document.addEventListener('DOMContentLoaded', () => {
    // Inject components
    injectLayout();

    // Re-init lucide icons for injected HTML
    if (window.lucide) {
        lucide.createIcons();
    }

    // Setup Navigation
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle icon menu/x
            const icon = navMenu.classList.contains('active') ? 'x' : 'menu';
            mobileMenuBtn.innerHTML = `<i data-lucide="${icon}"></i>`;
            lucide.createIcons();
        });
    }

    // Setup global cart trigger
    const cartTrigger = document.getElementById('cart-trigger');
    if (cartTrigger) {
        cartTrigger.addEventListener('click', () => {
            // Function is defined in cart.js
            if (typeof openCart === 'function') openCart();
        });
    }

    // Trigger cart UI update to show initial badge count
    if (typeof updateCartUI === 'function') {
        setTimeout(updateCartUI, 100);
    }
});
