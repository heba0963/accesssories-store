// Products data with German and Arabic names
const products = [
    { 
        id: 1, 
        name: { de: "Klassischer Goldring", ar: "خاتم ذهبي كلاسيكي" }, 
        price: 450, 
        category: "rings", 
        icon: "💍" 
    },
    { 
        id: 2, 
        name: { de: "Diamant Halskette Premium", ar: "قلادة ماسية فاخرة" }, 
        price: 1250, 
        category: "necklaces", 
        icon: "📿" 
    },
    { 
        id: 3, 
        name: { de: "Perlen Ohrringe Natur", ar: "أقراط لؤلؤ طبيعي" }, 
        price: 320, 
        category: "earrings", 
        icon: "💎" 
    },
    { 
        id: 4, 
        name: { de: "Weißgold Armband", ar: "سوار ذهب أبيض" }, 
        price: 680, 
        category: "bracelets", 
        icon: "⌚" 
    },
    { 
        id: 5, 
        name: { de: "Verlobungsring Diamant", ar: "خاتم خطوبة ماسي" }, 
        price: 2100, 
        category: "rings", 
        icon: "💍" 
    },
    { 
        id: 6, 
        name: { de: "Roségold Halskette", ar: "قلادة ذهب وردي" }, 
        price: 890, 
        category: "necklaces", 
        icon: "📿" 
    },
    { 
        id: 7, 
        name: { de: "Kleine Diamant Ohrringe", ar: "أقراط ماسية صغيرة" }, 
        price: 620, 
        category: "earrings", 
        icon: "💎" 
    },
    { 
        id: 8, 
        name: { de: "Tennis Diamant Armband", ar: "سوار تنس ماسي" }, 
        price: 1750, 
        category: "bracelets", 
        icon: "⌚" 
    },
    { 
        id: 9, 
        name: { de: "Smaragd Diamant Ring", ar: "خاتم زمرد وماس" }, 
        price: 2850, 
        category: "rings", 
        icon: "💍" 
    }
];

let cart = [];
let currentLanguage = 'de';
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    updateCartCount();
});

function toggleLanguage() {
    currentLanguage = currentLanguage === 'de' ? 'ar' : 'de';
    const body = document.body;
    const langText = document.getElementById('langText');
    
    if (currentLanguage === 'ar') {
        body.setAttribute('dir', 'rtl');
        langText.textContent = 'Deutsch';
    } else {
        body.setAttribute('dir', 'ltr');
        langText.textContent = 'العربية';
    }
    
    updateAllTexts();
    displayProducts(getCurrentProducts());
    displayCartItems();
}

function updateAllTexts() {
    const elements = document.querySelectorAll('[data-de][data-ar]');
    elements.forEach(element => {
        const text = currentLanguage === 'de' ? element.getAttribute('data-de') : element.getAttribute('data-ar');
        if (element.tagName === 'INPUT') {
            element.placeholder = text;
        } else {
            element.innerHTML = text;
        }
    });
}

function getCurrentProducts() {
    return currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter);
}

function displayProducts(productsToShow) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card fade-in';
        
        const productName = product.name[currentLanguage];
        const addToCartText = currentLanguage === 'de' ? 'In den Warenkorb' : 'إضافة للسلة';
        
        productCard.innerHTML = `
            <div class="product-image">
                ${product.icon}
            </div>
            <div class="product-details">
                <div class="product-name">${productName}</div>
                <div class="product-price">${product.price.toLocaleString('de-DE')} €</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    ${addToCartText}
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

function filterProducts(category) {
    currentFilter = category;
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filteredProducts = getCurrentProducts();
    displayProducts(filteredProducts);

    if (category !== 'all') {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    const successMessage = currentLanguage === 'de' ? 
        'Produkt wurde zum Warenkorb hinzugefügt!' : 
        'تم إضافة المنتج للسلة بنجاح!';
    showNotification(successMessage);
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    const isVisible = cartModal.style.display === 'block';
    
    if (isVisible) {
        cartModal.style.display = 'none';
    } else {
        cartModal.style.display = 'block';
        displayCartItems();
    }
}

function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const emptyCartText = currentLanguage === 'de' ? 'Warenkorb ist leer' : 'السلة فارغة';
    const totalText = currentLanguage === 'de' ? 'Gesamt:' : 'المجموع:';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `<p style="text-align: center; color: #666; padding: 2rem;">${emptyCartText}</p>`;
        cartTotal.textContent = `${totalText} 0,00 €`;
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        const productName = item.name[currentLanguage];
        
        cartItem.innerHTML = `
            <div>
                <strong>${productName}</strong><br>
                <small>${item.price.toLocaleString('de-DE')} € × ${item.quantity}</small>
            </div>
            <div>
                <button onclick="changeQuantity(${item.id}, -1)" 
                        style="background: #ff4757; color: white; border: none; padding: 5px 10px; margin: 0 5px; border-radius: 5px; cursor: pointer;">−</button>
                <span style="margin: 0 10px;">${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)" 
                        style="background: #2ed573; color: white; border: none; padding: 5px 10px; margin: 0 5px; border-radius: 5px; cursor: pointer;">+</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = `${totalText} ${total.toLocaleString('de-DE')} €`;
}

function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
        updateCartCount();
        displayCartItems();
    }
}

function checkout() {
    if (cart.length === 0) {
        const emptyCartMessage = currentLanguage === 'de' ? 
            'Warenkorb ist leer!' : 'السلة فارغة!';
        showNotification(emptyCartMessage);
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const successMessage = currentLanguage === 'de' ? 
        `Vielen Dank! Ihre Bestellung über ${total.toLocaleString('de-DE')} € wurde bestätigt.` :
        `شكراً لك! تم تأكيد طلبك بقيمة ${total.toLocaleString('de-DE')} €`;
        
    showNotification(successMessage);
    
    cart = [];
    updateCartCount();
    toggleCart();
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function showNotification(message) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--white)';
        header.style.backdropFilter = 'none';
    }
});

// Close cart when clicking outside
document.addEventListener('click', function(e) {
    const cartModal = document.getElementById('cartModal');
    const cartBtn = document.querySelector('.cart-btn');
    
    if (cartModal.style.display === 'block' && 
        !cartModal.contains(e.target) && 
        !cartBtn.contains(e.target)) {
        cartModal.style.display = 'none';
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const animateElements = document.querySelectorAll('.category-card, .product-card');
        animateElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }, 100);
});

function formatPrice(price) {
    return new Intl.NumberFormat('de-DE', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}

const mobileStyles = `
    @media (max-width: 768px) {
        .nav-links.mobile-active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--white);
            flex-direction: column;
            padding: 2rem;
            box-shadow: var(--shadow);
            border-radius: 0 0 15px 15px;
        }
        
        .mobile-menu-btn {
            display: block;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--dark-bg);
        }
        
        @media (min-width: 769px) {
            .mobile-menu-btn {
                display: none;
            }
        }
    }
`;

const mobileStyleSheet = document.createElement('style');
mobileStyleSheet.textContent = mobileStyles;
document.head.appendChild(mobileStyleSheet);

const lazyLoadImages = () => {
    const images = document.querySelectorAll('.product-image, .category-image');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
                imageObserver.unobserve(entry.target);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
};

document.addEventListener('DOMContentLoaded', lazyLoadImages);
