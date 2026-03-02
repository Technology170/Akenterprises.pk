const products = [
    {
        id: 'green-detox',
        name: 'Green Detox Cleanser',
        price: {
            '250ml': 450,
            '500ml': 800,
            '1L': 1500
        },
        description: 'A powerful blend of alkalizing greens to flush toxins and boost energy. Packed with essential vitamins.',
        ingredients: ['Kale', 'Spinach', 'Green Apple', 'Cucumber', 'Celery', 'Lemon', 'Ginger'],
        nutrition: {
            calories: 120,
            sugar: '18g',
            fiber: '4g',
            vitaminC: '150%'
        },
        image: 'images/product-green.jpg',
        badge: 'Best Seller',
        featured: true
    },
    {
        id: 'citrus-glow',
        name: 'Citrus Glow Sunrise',
        price: {
            '250ml': 400,
            '500ml': 750,
            '1L': 1400
        },
        description: 'Kickstart your morning with this immunity-boosting citrus powerhouse designed to make your skin glow.',
        ingredients: ['Orange', 'Carrot', 'Grapefruit', 'Turmeric', 'Pomegranate'],
        nutrition: {
            calories: 140,
            sugar: '22g',
            fiber: '3g',
            vitaminC: '200%'
        },
        image: 'images/product-orange.jpg',
        badge: 'Immunity Boost',
        featured: true
    },
    {
        id: 'beet-vitality',
        name: 'Beetroot Vitality Root',
        price: {
            '250ml': 450,
            '500ml': 800,
            '1L': 1500
        },
        description: 'Earthy and sweet. Excellent for pre-workout stamina and cardiovascular health.',
        ingredients: ['Beetroot', 'Carrot', 'Apple', 'Lemon', 'Ginger', 'Aloe Vera'],
        nutrition: {
            calories: 130,
            sugar: '19g',
            fiber: '5g',
            vitaminC: '80%'
        },
        image: 'images/product-red.jpg',
        badge: 'Energy Boost',
        featured: true
    }
];

// Reusable function to render a product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Default show 250ml price on card
    const defaultPrice = product.price['250ml'];
    
    card.innerHTML = `
        <div class="product-img-wrapper">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <img class="product-img" src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/400x400/eafaf1/27ae60?text=${encodeURIComponent(product.name)}'">
            <div class="product-actions-overlay">
                <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}" data-size="250ml" data-price="${defaultPrice}">Add to Cart</button>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title"><a href="pages/product.html?id=${product.id}">${product.name}</a></h3>
            <p class="product-desc-short">${product.description.substring(0, 60)}...</p>
            <div class="product-price">From Rs. ${defaultPrice}</div>
        </div>
    `;
    return card;
}

// Function to render featured products on homepage
function renderFeaturedProducts() {
    const container = document.getElementById('featured-grid');
    if (!container) return;
    
    const featured = products.filter(p => p.featured).slice(0, 3);
    
    featured.forEach(product => {
        container.appendChild(createProductCard(product));
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
});
