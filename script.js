/* ============================================================
   MODEX MEN — script.js
   ============================================================ */

/* ===== CURSOR GLOW ===== */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top = e.clientY + 'px';
});
document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
document.addEventListener('mouseenter', () => { cursorGlow.style.opacity = '1'; });

/* ===== PARTICLES CANVAS ===== */
(function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randomBetween(a, b) { return a + Math.random() * (b - a); }

  function createParticle() {
    return {
      x: randomBetween(0, W),
      y: randomBetween(0, H),
      r: randomBetween(0.5, 2.2),
      vx: randomBetween(-0.25, 0.25),
      vy: randomBetween(-0.5, -0.1),
      alpha: randomBetween(0.1, 0.7),
      color: Math.random() > 0.5 ? '201,168,76' : '255,255,255'
    };
  }

  for (let i = 0; i < 80; i++) particles.push(createParticle());

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.0008;
      if (p.y < -10 || p.alpha <= 0) {
        Object.assign(p, createParticle(), { y: H + 10 });
        p.alpha = randomBetween(0.1, 0.6);
      }
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
})();

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
});

/* ===== HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ===== HERO SLIDESHOW ===== */
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(idx) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (idx + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}
function nextSlide() { goToSlide(currentSlide + 1); }
function startSlideshow() { slideInterval = setInterval(nextSlide, 5000); }

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(slideInterval);
    goToSlide(parseInt(dot.dataset.idx));
    startSlideshow();
  });
});
startSlideshow();

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => { entry.target.classList.add('revealed'); }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-item').forEach((el, i) => {
  el.dataset.delay = (i % 5) * 100;
  revealObserver.observe(el);
});

/* ===== MAGNETIC BUTTONS ===== */
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* ===== TOAST ===== */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ===================================================
   SHOP — PRODUCT DATA & RENDERING
   =================================================== */
const DEFAULT_IMAGES = {
  'Streetwear':      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&q=80',
  'Hoodies & Tees':  'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80',
  'Joggers & Cargos':'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80',
  'Casual Fits':     'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=500&q=80',
  'Oversized':       'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80',
  'Accessories':     'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
};

// Load from localStorage or use defaults
let products = JSON.parse(localStorage.getItem('modex_products') || 'null');
if (!products) {
  products = [
    {
      id: Date.now() + 1,
      name: 'Oversized Black Hoodie',
      price: 3200,
      category: 'Hoodies & Tees',
      desc: 'Drop shoulder, premium fleece',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80',
      badge: 'hot',
      rating: 5,
      stock: 'in'
    },
    {
      id: Date.now() + 2,
      name: 'Graphic Street Tee',
      price: 1800,
      category: 'Hoodies & Tees',
      desc: 'Bold prints, relaxed fit',
      image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&q=80',
      badge: 'new',
      rating: 5,
      stock: 'in'
    },
    {
      id: Date.now() + 3,
      name: 'Cargo Street Pants',
      price: 2700,
      category: 'Joggers & Cargos',
      desc: 'Multi-pocket street essential',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80',
      badge: 'trending',
      rating: 4,
      stock: 'in'
    },
    {
      id: Date.now() + 4,
      name: 'Full Street Jogger Set',
      price: 4500,
      category: 'Streetwear',
      desc: 'Coordinated drip, head to toe',
      image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&q=80',
      badge: 'hot',
      rating: 5,
      stock: 'low'
    },
    {
      id: Date.now() + 5,
      name: 'Oversized Casual Tee',
      price: 1500,
      category: 'Oversized',
      desc: 'Breathable cotton, relaxed vibes',
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&q=80',
      badge: '',
      rating: 4,
      stock: 'in'
    },
    {
      id: Date.now() + 6,
      name: 'Casual Slim Chinos',
      price: 2100,
      category: 'Casual Fits',
      desc: 'Clean cut, everyday comfort',
      image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=500&q=80',
      badge: 'sale',
      rating: 4,
      stock: 'in'
    },
    {
      id: Date.now() + 7,
      name: 'Street Cap',
      price: 900,
      category: 'Accessories',
      desc: 'Adjustable streetwear cap',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
      badge: 'new',
      rating: 5,
      stock: 'in'
    },
    {
      id: Date.now() + 8,
      name: 'Oversized Hoodie Zip-Up',
      price: 3800,
      category: 'Oversized',
      desc: 'Full zip, premium heavyweight',
      image: 'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=500&q=80',
      badge: 'limited',
      rating: 5,
      stock: 'low'
    }
  ];
  saveProducts();
}

function saveProducts() {
  localStorage.setItem('modex_products', JSON.stringify(products));
}

/* ===== CART STATE ===== */
let cart = JSON.parse(localStorage.getItem('modex_cart') || '[]');

function saveCart() {
  localStorage.setItem('modex_cart', JSON.stringify(cart));
}

/* ===== RENDER STARS ===== */
function renderStars(n) {
  let s = '';
  for (let i = 1; i <= 5; i++) s += i <= n ? '★' : '☆';
  return s;
}

/* ===== BADGE LABEL ===== */
const BADGE_LABELS = {
  hot: '🔥 Hot',
  new: 'New',
  trending: 'Trending',
  sale: 'Sale',
  limited: 'Limited'
};
const STOCK_LABELS = { in: 'In Stock', low: 'Low Stock', out: 'Out of Stock' };

/* ===== RENDER SHOP GRID ===== */
let activeFilter = 'all';
let searchQuery = '';

function renderShop() {
  const grid = document.getElementById('shopGrid');
  const empty = document.getElementById('shopEmpty');
  grid.innerHTML = '';

  const filtered = products.filter(p => {
    const matchCat = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) ||
                        p.category.toLowerCase().includes(searchQuery) ||
                        (p.desc || '').toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    empty.style.display = 'block';
    grid.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  grid.style.display = 'grid';

  filtered.forEach((p, i) => {
    const imgSrc = p.image || DEFAULT_IMAGES[p.category] || DEFAULT_IMAGES['Streetwear'];
    const badgeHtml = p.badge ? `<span class="shop-badge ${p.badge}">${BADGE_LABELS[p.badge]}</span>` : '';
    const stockHtml = `<span class="stock-badge ${p.stock}">${STOCK_LABELS[p.stock]}</span>`;
    const inCart = cart.some(c => c.id === p.id);

    const card = document.createElement('div');
    card.className = 'shop-card';
    card.style.animationDelay = `${i * 60}ms`;
    card.dataset.id = p.id;
    card.innerHTML = `
      <div class="shop-card-img">
        <img src="${imgSrc}" alt="${p.name}" loading="lazy" />
        ${badgeHtml}
        ${stockHtml}
        <div class="shop-card-overlay">
          <button class="btn-add-cart ${inCart ? 'in-cart' : ''}" data-id="${p.id}">
            ${inCart ? '✓ In Cart' : '+ Add to Cart'}
          </button>
          <a href="#contact" class="btn-inquire">Inquire Now</a>
        </div>
      </div>
      <div class="shop-card-body">
        <div class="shop-card-category">${p.category}</div>
        <div class="shop-card-name">${p.name}</div>
        ${p.desc ? `<div class="shop-card-desc">${p.desc}</div>` : ''}
        <div class="shop-card-footer">
          <span class="shop-card-price">Rs. ${Number(p.price).toLocaleString()}</span>
          <span class="shop-card-stars">${renderStars(p.rating || 5)}</span>
        </div>
      </div>
      <button class="shop-card-delete" data-id="${p.id}" title="Remove product">🗑</button>
    `;
    grid.appendChild(card);
  });

  // Add delete button styles dynamically
  addDeleteBtnStyles();
  attachShopEvents();
}

function addDeleteBtnStyles() {
  if (document.getElementById('deleteBtnStyle')) return;
  const style = document.createElement('style');
  style.id = 'deleteBtnStyle';
  style.textContent = `
    .shop-card-delete {
      position: absolute;
      bottom: 14px;
      right: 14px;
      background: rgba(239,68,68,0.12);
      border: 1px solid rgba(239,68,68,0.25);
      color: #f87171;
      width: 32px; height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: all 0.25s ease;
      z-index: 5;
    }
    .shop-card:hover .shop-card-delete { opacity: 1; }
    .shop-card-delete:hover { background: rgba(239,68,68,0.3); transform: scale(1.1); }
    .btn-add-cart.in-cart {
      background: rgba(34,197,94,0.25) !important;
      color: #4ade80 !important;
      border: 1px solid rgba(34,197,94,0.4) !important;
    }
    .shop-card { position: relative; }
  `;
  document.head.appendChild(style);
}

function attachShopEvents() {
  // Add to cart
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id);
    });
  });

  // Delete product
  document.querySelectorAll('.shop-card-delete').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      deleteProduct(id);
    });
  });
}

function deleteProduct(id) {
  if (!confirm('Remove this product from the shop?')) return;
  products = products.filter(p => p.id !== id);
  // Also remove from cart
  cart = cart.filter(c => c.id !== id);
  saveProducts();
  saveCart();
  renderShop();
  renderCart();
  showToast('🗑 Product removed');
}

/* ===== FILTERS ===== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderShop();
  });
});

/* ===== SEARCH ===== */
document.getElementById('shopSearch').addEventListener('input', e => {
  searchQuery = e.target.value.toLowerCase().trim();
  renderShop();
});

/* ===================================================
   CART
   =================================================== */
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    showToast('Already in cart! 🛒');
    return;
  }
  if (product.stock === 'out') {
    showToast('❌ Out of stock!');
    return;
  }
  cart.push({ id: product.id, name: product.name, price: product.price, image: product.image || DEFAULT_IMAGES[product.category] });
  saveCart();
  updateCartCount();
  renderCart();
  renderShop();
  showToast(`🛒 "${product.name}" added to cart!`);

  // Animate cart button
  const cartBtn = document.getElementById('cartBtn');
  cartBtn.style.transform = 'scale(1.25)';
  setTimeout(() => { cartBtn.style.transform = ''; }, 300);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
  renderShop();
  showToast('Removed from cart');
}

function updateCartCount() {
  const el = document.getElementById('cartCount');
  el.textContent = cart.length;
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = 'cartPop 0.3s ease';
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty-state">
        <span>🛒</span>
        <p>Your cart is empty</p>
        <small>Add some fire fits!</small>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  let html = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    html += `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.image || ''}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">Rs. ${Number(item.price).toLocaleString()}</div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}" title="Remove">✕</button>
      </div>`;
  });

  itemsEl.innerHTML = html;
  document.getElementById('cartTotal').textContent = `Rs. ${total.toLocaleString()}`;
  footer.style.display = 'block';

  itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
  });
}

/* Cart open/close */
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ===================================================
   ADD PRODUCT MODAL
   =================================================== */
const addProductBtn = document.getElementById('addProductBtn');
const modalBackdrop = document.getElementById('addProductModal');
const modalCloseBtn = document.getElementById('modalClose');
const addProductForm = document.getElementById('addProductForm');

function openModal() {
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

addProductBtn.addEventListener('click', openModal);
modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeCart(); }
});

/* ===== IMAGE UPLOAD PREVIEW ===== */
const imageUploadArea = document.getElementById('imageUploadArea');
const imageFileInput = document.getElementById('pImageFile');
const uploadPreview = document.getElementById('uploadPreview');
const uploadPlaceholder = document.getElementById('uploadPlaceholder');
let uploadedImageDataUrl = null;

imageUploadArea.addEventListener('click', () => imageFileInput.click());
imageUploadArea.addEventListener('dragover', e => {
  e.preventDefault();
  imageUploadArea.style.borderColor = 'var(--gold)';
  imageUploadArea.style.background = 'rgba(201,168,76,0.08)';
});
imageUploadArea.addEventListener('dragleave', () => {
  imageUploadArea.style.borderColor = '';
  imageUploadArea.style.background = '';
});
imageUploadArea.addEventListener('drop', e => {
  e.preventDefault();
  imageUploadArea.style.borderColor = '';
  imageUploadArea.style.background = '';
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) handleImageFile(file);
});
imageFileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (file) handleImageFile(file);
});

function handleImageFile(file) {
  const reader = new FileReader();
  reader.onload = evt => {
    uploadedImageDataUrl = evt.target.result;
    uploadPreview.src = uploadedImageDataUrl;
    uploadPreview.style.display = 'block';
    uploadPlaceholder.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

/* ===== FORM SUBMIT ===== */
addProductForm.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('pName').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);
  const category = document.getElementById('pCategory').value;
  const badge = document.getElementById('pBadge').value;
  const desc = document.getElementById('pDesc').value.trim();
  const imageUrl = document.getElementById('pImage').value.trim();
  const rating = parseInt(document.getElementById('pRating').value) || 5;
  const stock = document.getElementById('pStock').value;

  if (!name || !price || !category) {
    showToast('⚠️ Please fill in required fields!');
    return;
  }

  const finalImage = uploadedImageDataUrl || imageUrl || DEFAULT_IMAGES[category] || DEFAULT_IMAGES['Streetwear'];

  const newProduct = {
    id: Date.now(),
    name, price, category, badge, desc, image: finalImage, rating, stock
  };

  products.unshift(newProduct);
  saveProducts();

  // Animate button
  const btn = document.getElementById('submitProductBtn');
  btn.innerHTML = '<span>✅ Added!</span>';
  btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  setTimeout(() => {
    btn.innerHTML = '<span>✨ Add to Shop</span>';
    btn.style.background = '';
  }, 1800);

  // Reset form
  setTimeout(() => {
    addProductForm.reset();
    uploadPreview.style.display = 'none';
    uploadPlaceholder.style.display = 'block';
    uploadedImageDataUrl = null;
    imageFileInput.value = '';
    closeModal();
    renderShop();

    // Scroll to shop and highlight
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    showToast(`🎉 "${name}" added to your shop!`);

    // Reset filter to show all
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
    activeFilter = 'all';
    searchQuery = '';
    document.getElementById('shopSearch').value = '';
    renderShop();
  }, 600);
});

/* ===================================================
   TESTIMONIALS SLIDER
   =================================================== */
const track = document.getElementById('testiTrack');
const cards = track.querySelectorAll('.testi-card');
const dotsContainer = document.getElementById('testiDots');
let testiIdx = 0;
let cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;

function buildTestiDots() {
  dotsContainer.innerHTML = '';
  const totalDots = Math.ceil(cards.length / cardsPerView);
  for (let i = 0; i < totalDots; i++) {
    const d = document.createElement('button');
    d.className = 'testi-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', 'Slide ' + (i + 1));
    d.addEventListener('click', () => goTesti(i));
    dotsContainer.appendChild(d);
  }
}

function goTesti(idx) {
  const totalDots = Math.ceil(cards.length / cardsPerView);
  testiIdx = Math.max(0, Math.min(idx, totalDots - 1));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${testiIdx * cardsPerView * cardWidth}px)`;
  dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
    d.classList.toggle('active', i === testiIdx);
  });
}

document.getElementById('testiPrev').addEventListener('click', () => goTesti(testiIdx - 1));
document.getElementById('testiNext').addEventListener('click', () => goTesti(testiIdx + 1));
window.addEventListener('resize', () => {
  cardsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
  testiIdx = 0;
  track.style.transform = 'translateX(0)';
  buildTestiDots();
});
buildTestiDots();

// Auto-play testimonials
let testiInterval = setInterval(() => {
  const totalDots = Math.ceil(cards.length / cardsPerView);
  goTesti((testiIdx + 1) % totalDots);
}, 4500);
track.parentElement.addEventListener('mouseenter', () => clearInterval(testiInterval));
track.parentElement.addEventListener('mouseleave', () => {
  testiInterval = setInterval(() => {
    const totalDots = Math.ceil(cards.length / cardsPerView);
    goTesti((testiIdx + 1) % totalDots);
  }, 4500);
});

/* ===== CONTACT FORM ===== */
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'block';
    btn.textContent = 'Send Message';
    btn.disabled = false;
    this.reset();
    setTimeout(() => {
      document.getElementById('formSuccess').style.display = 'none';
    }, 5000);
  }, 1200);
});

/* ===== BACK TO TOP ===== */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== SMOOTH ACTIVE NAV LINKS ===== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--gold)' : '';
  });
});

/* ===== TILT EFFECT ON COLLECTION CARDS ===== */
document.querySelectorAll('.col-card, .product-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

/* ===== INIT ===== */
renderShop();
updateCartCount();
renderCart();
