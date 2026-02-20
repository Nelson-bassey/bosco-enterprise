window.addEventListener('load', () => {
    const body = document.body; const preloader = document.getElementById('preloader');
    body.classList.add('loaded');
    setTimeout(() => { preloader.style.display = 'none'; }, 600);
});

const SHOP_PHONE = "2348123456789";
const products = [
    { id: 1, category: "Laptops", name: "MacBook Pro M3", variants: [{ color: "Space Black", price: 1850000, image: "https://picsum.photos/seed/macproblack/400/400" }, { color: "Silver", price: 1850000, image: "https://picsum.photos/seed/macprosilver/400/400" }] },
    { id: 2, category: "Smartphones", name: "iPhone 15 Pro Max", variants: [{ color: "#964B00", price: 1200000, image: "./assets/phone2.jpg" }, { color: "#777", price: 1200000, image: "./assets/phone 9.jpg" }] },
    { id: 3, category: "Kids Learning", name: "Kids Educational Tablet", variants: [{ color: "Blue", price: 45000, image: "https://picsum.photos/seed/kidstablet/400/400" }, { color: "Pink", price: 45000, image: "https://picsum.photos/seed/kidstabletpink/400/400" }] },
    { id: 4, category: "Kids Learning", name: "Coding Robot Toy", variants: [{ color: "White", price: 35000, image: "https://picsum.photos/seed/robottoy/400/400" }] },
    { id: 5, category: "Kids Learning", name: "Science Experiment Kit", variants: [{ color: "Multi", price: 25000, image: "https://picsum.photos/seed/sciencekit/400/400" }] },
    { id: 6, category: "Audio", name: "Sony WH-1000XM5", variants: [{ color: "Silver", price: 380000, image: "https://picsum.photos/seed/sony/400/400" }, { color: "Black", price: 380000, image: "https://picsum.photos/seed/sonyblack/400/400" }] },
    { id: 7, category: "Gaming", name: "PS5 Slim Console", variants: [{ color: "Standard", price: 580000, image: "https://picsum.photos/seed/ps5slim/400/400" }] },
    { id: 8, category: "Smartphones", name: "Samsung S24 Ultra", variants: [{ color: "Titanium Grey", price: 1350000, image: "https://picsum.photos/seed/s24/400/400" }] }
];
const heroSlides = [
    { title: "Premium Tech <br><span>in Calabar</span>", desc: "Authentic gadgets with warranty. Fast delivery within Cross River State.", img: "https://picsum.photos/seed/calabartech/600/400" },
    { title: "Smart Fun for <br><span>Kids Learning</span>", desc: "Educational tablets and robots that make learning exciting and interactive.", img: "https://picsum.photos/seed/kidstablet/600/400" },
    { title: "Immersive <br><span>Gaming Experience</span>", desc: "Level up your game with the latest consoles and high-performance gear.", img: "https://picsum.photos/seed/ps5slim/600/400" }
];
let cart = [], selectedVariants = {}, currentSlide = 0;

document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider(); initFilters(); renderProducts('All'); initScrollReveal(); initHamburgerScroll();
});

function initScrollReveal() {
    const reveals = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("active"); });
    }, { threshold: 0.15 }); /* Trigger slightly earlier for better UX */
    reveals.forEach((element) => observer.observe(element));
}

function initHamburgerScroll() {
    window.addEventListener('scroll', () => {
        const menu = document.getElementById('mobileMenu');
        if (menu.classList.contains('active')) toggleMenu();
    });
}

function toggleMenu() {
    document.querySelector('.hamburger').classList.toggle('open');
    document.getElementById('mobileMenu').classList.toggle('active');
}

function switchPage(pageId) {
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('shopPage').style.display = 'none';
    document.getElementById('aboutPage').style.display = 'none';
    document.getElementById('contactPage').style.display = 'none';
    document.getElementById('cartPage').style.display = 'none';
    document.querySelectorAll('.desktop-link').forEach(link => link.classList.remove('active'));
    if (pageId === 'home') { document.getElementById('homePage').style.display = 'block'; document.querySelector('.desktop-link:nth-child(1)').classList.add('active'); }
    else if (pageId === 'shop') { document.getElementById('shopPage').style.display = 'block'; document.querySelector('.desktop-link:nth-child(2)').classList.add('active'); }
    else if (pageId === 'about') { document.getElementById('aboutPage').style.display = 'block'; document.querySelector('.desktop-link:nth-child(3)').classList.add('active'); }
    else if (pageId === 'contact') { document.getElementById('contactPage').style.display = 'block'; document.querySelector('.desktop-link:nth-child(4)').classList.add('active'); }
    else if (pageId === 'cart') { document.getElementById('cartPage').style.display = 'block'; renderCart(); }
    if (window.innerWidth <= 48) { document.getElementById('mobileMenu').classList.remove('active'); document.querySelector('.hamburger').classList.remove('open'); }
    window.scrollTo(0, 0);
}

function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    renderProducts('All', query);
}

function initHeroSlider() {
    const sliderContainer = document.getElementById('heroSlider');
    sliderContainer.innerHTML = heroSlides.map((slide, index) => `<div class="hero-slide ${index === 0 ? 'active' : ''}" data-index="${index}"><img src="${slide.img}" class="slide-img"></div>`).join('') + '<div class="slider-dots" id="sliderDotsInner"></div>';
    const dotsInner = document.getElementById('sliderDotsInner');
    heroSlides.forEach((_, index) => { const dot = document.createElement('div'); dot.className = `dot ${index === 0 ? 'active' : ''}`; dot.onclick = () => goToSlide(index); dotsInner.appendChild(dot); });
    setInterval(() => { let next = (currentSlide + 1) % heroSlides.length; goToSlide(next); }, 5000);
}

function goToSlide(index) {
    currentSlide = index;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    const title = document.getElementById('heroTitle');
    const desc = document.getElementById('heroDesc');
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
    dots.forEach(d => d.classList.remove('active'));
    dots[index].classList.add('active');
    title.style.opacity = 0; desc.style.opacity = 0;
    setTimeout(() => { title.innerHTML = heroSlides[index].title; desc.innerText = heroSlides[index].desc; title.style.opacity = 1; desc.style.opacity = 1; }, 300);
}

function initFilters() {
    const categories = ['All', ...new Set(products.map(p => p.category))];
    const filterContainer = document.getElementById('categoryFilters');
    filterContainer.innerHTML = categories.map(cat => `<button class="filter-btn ${cat === 'All' ? 'active' : ''}" onclick="filterProducts('${cat}', null, this)">${cat}</button>`).join('');
}

function filterProducts(category, searchQuery = '', btnElement) {
    if (btnElement) { document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active')); btnElement.classList.add('active'); }
    renderProducts(category, searchQuery);
}

const formatNaira = (amount) => '₦' + amount.toLocaleString('en-NG');

function renderProducts(category, searchQuery = '') {
    const grid = document.getElementById('productGrid');
    let filtered = category === 'All' ? products : products.filter(p => p.category === category);
    if (searchQuery) { filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery) || p.category.toLowerCase().includes(searchQuery)); }
    if (filtered.length === 0) { grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-sub);">No products found.</div>`; return; }
    grid.innerHTML = filtered.map(product => {
        const vIndex = selectedVariants[product.id] || 0;
        const currentVariant = product.variants[vIndex];
        return `<div class="product-card reveal"><div class="p-img-wrapper"><img src="${currentVariant.image}" class="p-img" id="img-${product.id}"><div class="color-options">${product.variants.map((v, idx) => `<div class="color-dot ${idx === vIndex ? 'selected' : ''}" style="background-color: ${getColorHex(v.color)}" onclick="changeVariant(${product.id}, ${idx})"></div>`).join('')}</div></div><div class="p-details"><div><div class="p-cat">${product.category}</div><div class="p-title">${product.name}</div></div><div class="p-price-row"><div class="p-price" id="price-${product.id}">${formatNaira(currentVariant.price)}</div><button class="add-btn" onclick="addToCart(${product.id})">+</button></div></div></div>`;
    }).join('');
    initScrollReveal();
}

function getColorHex(colorName) {
    const map = { 'Black': '#000', 'White': '#fff', 'Silver': '#ccc', 'Gold': '#ffd700', 'Blue': '#007aff', 'Red': '#ff0000', 'Green': '#34c759', 'Orange': '#ff9500', 'Space Black': '#1a1a1a', 'Titanium': '#8e8e93', 'Titanium Grey': '#4b5563', 'Standard': '#555', 'Digital': '#777', 'Pink': '#ff2d55', 'Multi': '#9c27b0' };
    return map[colorName] || '#888';
}

function changeVariant(productId, variantIndex) {
    selectedVariants[productId] = variantIndex;
    const product = products.find(p => p.id === productId);
    const variant = product.variants[variantIndex];
    const imgEl = document.getElementById(`img-${productId}`);
    imgEl.style.opacity = '0.7';
    setTimeout(() => { imgEl.src = variant.image; imgEl.style.opacity = '1'; }, 150);
    document.getElementById(`price-${productId}`).innerText = formatNaira(variant.price);
    const card = document.getElementById(`img-${productId}`).closest('.product-card');
    const dots = card.querySelectorAll('.color-dot');
    dots.forEach((dot, idx) => { if (idx === variantIndex) dot.classList.add('selected'); else dot.classList.remove('selected'); });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const vIndex = selectedVariants[productId] || 0;
    const variant = product.variants[vIndex];
    const cartId = `${productId}-${vIndex}`;
    const existingItem = cart.find(item => item.cartId === cartId);
    if (existingItem) { existingItem.qty++; } else { cart.push({ cartId: cartId, productId: productId, name: product.name, variant: variant, qty: 1 }); }
    updateCartCount();
    showToast(`Added ${product.name}`);
}

function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.qty, 0);
    document.getElementById('headerCartCount').innerText = count;
    document.getElementById('stickyCartCount').innerText = count;
}

function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const summary = document.getElementById('cartSummary');
    const emptyContainer = document.getElementById('emptyCartContainer');
    const totalDisplay = document.getElementById('cartTotal');
    if (cart.length === 0) {
        container.innerHTML = ''; summary.style.display = 'none';
        emptyContainer.innerHTML = `<div class="empty-cart-container"><svg class="icon icon-lg" style="margin-bottom: 1rem; opacity: 0.5;" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg><div class="empty-cart-title">Your cart is empty</div><div class="empty-cart-text">Looks like you haven't added any cool gadgets yet.</div><button class="shop-now-btn" onclick="switchPage('shop')">Start Shopping</button></div>`;
        emptyContainer.style.display = 'block';
        return;
    }
    emptyContainer.style.display = 'none'; emptyContainer.innerHTML = ''; summary.style.display = 'block';
    let total = 0;
    container.innerHTML = cart.map(item => {
        const itemTotal = item.variant.price * item.qty; total += itemTotal;
        return `<div class="cart-item"><img src="${item.variant.image}" class="cart-img"><div class="cart-info"><div style="font-weight:600; color: var(--primary);">${item.name}</div><div class="cart-variant">${item.variant.color} - ${formatNaira(item.variant.price)}</div><div class="cart-actions"><div class="qty-control"><button onclick="updateQty('${item.cartId}', -1)">-</button><span>${item.qty}</span><button onclick="updateQty('${item.cartId}', 1)">+</button></div><div style="font-weight:bold; color: var(--primary);">${formatNaira(itemTotal)}</div></div></div></div>`;
    }).join('');
    totalDisplay.innerText = formatNaira(total);
}

function updateQty(cartId, change) {
    const index = cart.findIndex(item => item.cartId === cartId);
    if (index > -1) { cart[index].qty += change; if (cart[index].qty <= 0) cart.splice(index, 1); renderCart(); updateCartCount(); }
}

function checkoutWhatsApp() {
    if (cart.length === 0) return;
    let message = "Hi TechNova, I'd like to place an order in Calabar:%0A";
    let total = 0;
    cart.forEach(item => { const cost = item.variant.price * item.qty; total += cost; message += `- ${item.name} (${item.variant.color}) x${item.qty}: ${formatNaira(cost)}%0A`; });
    message += `%0A*Total: ${formatNaira(total)}*%0A%0APlease confirm availability and delivery cost to my location.`;
    window.open(`https://wa.me/${SHOP_PHONE}?text=${message}`, '_blank');

    // Clear cart and update UI immediately
    cart = [];
    updateCartCount();
    renderCart();

    // Refresh page after 1.5 seconds to "start afresh" professionally
    setTimeout(() => {
        location.reload();
    }, 1500);
}

function showToast(msg) {
    const toast = document.getElementById("toast"); toast.innerText = msg; toast.className = "show"; setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
}