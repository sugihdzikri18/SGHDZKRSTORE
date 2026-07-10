// Formatter untuk Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

// State Keranjang Belanja
let cart = JSON.parse(localStorage.getItem('sghdzkrstore_cart')) || [];

// DOM Elements
const productContainer = document.getElementById('productContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterElements = document.querySelectorAll('[data-filter]');
const cartBadge = document.getElementById('cartBadge');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalRp = document.getElementById('cartTotalRp');
const cartSubtotalRp = document.getElementById('cartSubtotalRp');
const emptyCartMsg = document.getElementById('emptyCartMsg');
const cartSummaryContainer = document.getElementById('cartSummaryContainer');

// Dark Mode Feature Logic
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('sghdzkrstore_theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    if(themeToggle) themeToggle.classList.replace('fa-moon', 'fa-sun');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('sghdzkrstore_theme', 'dark');
            themeToggle.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('sghdzkrstore_theme', 'light');
            themeToggle.classList.replace('fa-sun', 'fa-moon');
        }
    });
}

// Color/Size Selectors Logic
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('color-swatch')) {
        document.querySelectorAll('.color-swatch').forEach(el => el.classList.remove('active'));
        e.target.classList.add('active');
    }
    if (e.target.classList.contains('size-pill')) {
        document.querySelectorAll('.size-pill').forEach(el => el.classList.remove('active'));
        e.target.classList.add('active');
    }
});

// Fungsi Render Produk
const renderProducts = (data) => {
    if (!productContainer) return; // Jika tidak di halaman index
    
    productContainer.innerHTML = '';
    
    if (data.length === 0) {
        productContainer.innerHTML = '<div class="col-12 text-center py-5"><h5 class="text-muted font-heading">Produk tidak ditemukan.</h5></div>';
        return;
    }

    data.forEach((product) => {
        const productHTML = `
            <div class="col-6 col-md-4 col-lg-3">
                <a href="#" class="product-card-flat" onclick="event.preventDefault(); openProductModal(${product.id})">
                    <div class="product-img-wrapper">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <h5 class="card-title text-truncate">${product.name}</h5>
                    <p class="card-category text-uppercase">${product.category}</p>
                    <p class="card-price mb-0">${formatRupiah(product.price)}</p>
                </a>
            </div>
        `;
        productContainer.insertAdjacentHTML('beforeend', productHTML);
    });
};

// Filter, Search, and Sort Logic
if (productContainer) {
    const sortPriceEl = document.getElementById('sortPrice');

    const applyFiltersAndSort = () => {
        const keyword = searchInput ? searchInput.value.toLowerCase() : '';
        const activeFilterBtn = document.querySelector('.btn-pill.active');
        const category = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
        const sortValue = sortPriceEl ? sortPriceEl.value : 'default';

        // Filter by Search and Category
        let filtered = products.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(keyword);
            const matchesCategory = category === 'all' || p.category === category;
            return matchesSearch && matchesCategory;
        });

        // Sort by Price
        if (sortValue === 'low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'high') {
            filtered.sort((a, b) => b.price - a.price);
        } else {
            // Default sort by ID
            filtered.sort((a, b) => a.id - b.id);
        }

        renderProducts(filtered);
    };

    // Initial Render
    applyFiltersAndSort();

    // Category Events
    filterElements.forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            filterElements.forEach(b => b.classList.remove('active'));
            const category = e.currentTarget.getAttribute('data-filter');
            const activeElements = document.querySelectorAll(`[data-filter="${category}"]`);
            activeElements.forEach(activeEl => activeEl.classList.add('active'));
            applyFiltersAndSort();
        });
    });

    // Search Events
    if (searchBtn) searchBtn.addEventListener('click', applyFiltersAndSort);
    if (searchInput) searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') applyFiltersAndSort();
    });

    // Sort Events
    if (sortPriceEl) {
        sortPriceEl.addEventListener('change', applyFiltersAndSort);
    }
}

// Fitur Modal Detail Produk
let productModalInstance = null;
const openProductModal = (id) => {
    const product = products.find(p => p.id === id);
    if(!product) return;

    // Inject Carousel
    const carouselInner = document.getElementById('carouselInner');
    const carouselIndicators = document.getElementById('carouselIndicators');
    
    if (carouselInner && carouselIndicators) {
        carouselIndicators.innerHTML = `
            <button type="button" data-bs-target="#productCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#productCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#productCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        `;
        carouselInner.innerHTML = `
            <div class="carousel-item active h-100">
                <img src="${product.image}" class="d-block w-100 h-100 object-fit-cover" alt="Slide 1">
            </div>
            <div class="carousel-item h-100">
                <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=600&auto=format&fit=crop" class="d-block w-100 h-100 object-fit-cover" alt="Slide 2">
            </div>
            <div class="carousel-item h-100">
                <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=600&auto=format&fit=crop" class="d-block w-100 h-100 object-fit-cover" alt="Slide 3">
            </div>
        `;
    }

    document.getElementById('modalTitle').innerText = product.name;
    // document.getElementById('modalCategory').innerText = product.category; // Optional if we want it in modal
    document.getElementById('modalPrice').innerText = formatRupiah(product.price);
    
    // Check if modalDesc exists before setting innerText
    const descEl = document.getElementById('modalDesc');
    if(descEl) descEl.innerText = product.description;
    
    const addBtn = document.getElementById('modalAddToCart');
    if(addBtn) {
        addBtn.onclick = () => {
            addToCart(product.id);
            productModalInstance.hide();
        };
    }

    if (!productModalInstance) {
        productModalInstance = new bootstrap.Modal(document.getElementById('productModal'));
    }
    productModalInstance.show();
};

// Manajemen Keranjang (Cart)
const saveCart = () => {
    localStorage.setItem('sghdzkrstore_cart', JSON.stringify(cart));
    updateCartUI();
};

const addToCart = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1
        });
    }
    
    saveCart();
    
    if (document.getElementById('cartOffcanvas')) {
        const offcanvas = new bootstrap.Offcanvas(document.getElementById('cartOffcanvas'));
        offcanvas.show();
    }
};

const removeFromCart = (id) => {
    cart = cart.filter(item => item.id !== id);
    saveCart();
};

const updateQty = (id, delta) => {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
        }
    }
};

const setQty = (id, newQty) => {
    const parsedQty = parseInt(newQty);
    if (isNaN(parsedQty) || parsedQty <= 0) {
        removeFromCart(id);
    } else {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.qty = parsedQty;
            saveCart();
        }
    }
};

const updateCartUI = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    if (cartBadge) cartBadge.innerText = totalItems;
    
    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            if(emptyCartMsg) emptyCartMsg.style.display = 'block';
            if(cartSummaryContainer) cartSummaryContainer.style.display = 'none';
        } else {
            if(emptyCartMsg) emptyCartMsg.style.display = 'none';
            if(cartSummaryContainer) cartSummaryContainer.style.display = 'block';
            
            cart.forEach(item => {
                const itemHTML = `
                    <div class="cart-item">
                        <img src="${item.image}" class="cart-item-img" alt="${item.name}">
                        <div class="flex-grow-1">
                            <div class="d-flex justify-content-between align-items-start mb-1">
                                <div class="font-heading fw-bold" style="font-size:1.1rem">${item.name}</div>
                                <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-times"></i></button>
                            </div>
                            <div class="text-muted small mb-2">Warna: Hitam Esensial<br>Ukuran: S</div>
                            <div class="d-flex justify-content-between align-items-center">
                                <div class="qty-controls">
                                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                                    <input type="text" class="qty-input" value="${item.qty}" onchange="setQty(${item.id}, this.value)">
                                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                                </div>
                                <div class="font-body fw-bold">${formatRupiah(item.price)}</div>
                            </div>
                        </div>
                    </div>
                `;
                cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
            });
            
            if (cartTotalRp) cartTotalRp.innerText = formatRupiah(totalPrice);
            if (cartSubtotalRp) cartSubtotalRp.innerText = formatRupiah(totalPrice);
        }
    }
};

// Checkout Page Logic (Halaman checkout.html)
const summaryItems = document.getElementById('summaryItems');
const summaryBadge = document.getElementById('summaryBadge');

const updateCheckoutSummary = () => {
    if (!summaryItems) return;
    
    summaryItems.innerHTML = '';
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    if (summaryBadge) summaryBadge.innerText = totalItems;
    
    cart.forEach(item => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between lh-sm border-0 px-0';
        li.innerHTML = `
            <div>
                <h6 class="my-0 font-heading">${item.name}</h6>
                <small class="text-muted">Warna: Hitam Esensial | Ukuran: S | x${item.qty}</small>
            </div>
            <span class="text-muted">${formatRupiah(item.price * item.qty)}</span>
        `;
        summaryItems.appendChild(li);
    });
    
    // Display total
    const totalEl = document.getElementById('checkoutTotalRp');
    if (totalEl) totalEl.innerText = formatRupiah(totalPrice);
};

// Initial calls
updateCartUI();
updateCheckoutSummary();

const checkoutForm = document.getElementById('checkoutForm');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            alert('Keranjang Anda kosong. Silakan tambahkan produk sebelum lanjut ke pembayaran.');
            return;
        }

        // Midtrans Simulation content (Pure Frontend for GitHub Pages)
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').id;
        let paymentHTML = '';
        let methodName = '';

        if (paymentMethod === 'credit') {
            methodName = 'Kartu Kredit / Debit';
            paymentHTML = `
                <div class="text-center p-3">
                    <i class="fas fa-credit-card fa-3x text-dark mb-3"></i>
                    <p class="mb-2">Silakan masukkan detail simulasi kartu Anda.</p>
                    <input type="text" class="form-control rounded-0 mb-2 border-dark" placeholder="Nomor Kartu">
                    <div class="d-flex gap-2 mb-3">
                        <input type="text" class="form-control rounded-0 border-dark" placeholder="MM/YY">
                        <input type="text" class="form-control rounded-0 border-dark" placeholder="CVC">
                    </div>
                </div>
            `;
        } else if (paymentMethod === 'transfer') {
            methodName = 'Transfer Bank (VA)';
            const vaNumber = '8800' + Math.floor(10000000 + Math.random() * 90000000);
            paymentHTML = `
                <div class="p-3">
                    <div class="text-center mb-3">
                        <i class="fas fa-university fa-3x text-dark mb-2"></i>
                        <h5>Bank Central Asia (BCA)</h5>
                    </div>
                    <p class="mb-1 text-muted">Nomor Virtual Account:</p>
                    <div class="d-flex justify-content-between align-items-center bg-light p-3 border border-dark mb-3">
                        <strong class="fs-4 tracking-wide">${vaNumber}</strong>
                        <button class="btn btn-sm btn-dark" onclick="alert('Nomor VA disalin!')"><i class="far fa-copy"></i></button>
                    </div>
                    <p class="small text-muted text-center">Lakukan pembayaran dari ATM atau Internet Banking sebelum 24 jam.</p>
                </div>
            `;
        } else {
            methodName = 'E-Wallet (QRIS)';
            paymentHTML = `
                <div class="text-center p-3">
                    <i class="fas fa-qrcode fa-3x text-dark mb-3"></i>
                    <h5 class="mb-3">Scan QRIS</h5>
                    <div class="bg-light p-4 border border-dark d-inline-block mb-3">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=MidtransSim" alt="QRIS">
                    </div>
                    <p class="small text-muted">Buka aplikasi GoPay, OVO, atau ShopeePay dan scan QR Code di atas.</p>
                </div>
            `;
        }

        const totalAmount = document.getElementById('checkoutTotalRp').innerText;
        const modalBody = document.getElementById('paymentModalBody');
        
        modalBody.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                <span class="text-muted">Metode:</span>
                <strong class="font-heading">${methodName}</strong>
            </div>
            ${paymentHTML}
            <div class="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                <span class="fs-5">Total Bayar:</span>
                <strong class="fs-3 font-heading text-dark" style="color: var(--accent-color) !important;">${totalAmount}</strong>
            </div>
            <button class="btn btn-dark w-100 btn-lg mt-4 shadow-sm" id="simPaymentBtn">
                <i class="fas fa-lock me-2"></i>Bayar Sekarang (Simulasi)
            </button>
            <div class="text-center mt-3">
                <small class="text-muted"><i class="fas fa-shield-alt me-1"></i>Secured by Midtrans Simulation</small>
            </div>
        `;

        const paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
        paymentModal.show();

        document.getElementById('simPaymentBtn').addEventListener('click', () => {
            paymentModal.hide();
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();
            cart = [];
            saveCart();
        });
    });
}
