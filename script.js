/* =============================================
   THOUGHTFUL SURPRISE — script.js
   ============================================= */

/* ── CUSTOM CURSOR ── */
const cur  = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('button, a').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cur.style.width  = '22px'; cur.style.height  = '22px';
    ring.style.width = '52px'; ring.style.height = '52px';
  });
  el.addEventListener('mouseleave', () => {
    cur.style.width  = '14px'; cur.style.height  = '14px';
    ring.style.width = '38px'; ring.style.height = '38px';
  });
});

/* ── SPLASH SCREEN ── */
function startSite() {
  document.getElementById('splash').classList.add('hide');
  setTimeout(() => document.getElementById('splash').style.display = 'none', 600);
}

/* ── PRODUCTS DATA — Real prices from Thoughtful Surprise ── */
const products = [
  // FRAMES
  {
    id: 1, cat: 'frame', name: 'Agate Resin Frame', shape: 'Agate',
    desc: 'Nature-inspired agate silhouette with swirling, layered resin artistry — every piece is unique',
    price: 419, emoji: '🌿', bg: '#E0FFF5', badge: 'Popular'
  },
  {
    id: 2, cat: 'frame', name: 'Circle Resin Frame', shape: 'Circle',
    desc: 'Crystal-clear circle frame with vibrant resin colors, perfect for photos & memories',
    price: 319, emoji: '🔵', bg: '#FFE0F0', badge: ''
  },
  {
    id: 3, cat: 'frame', name: 'Heart Resin Frame', shape: 'Heart',
    desc: 'Large heart frame — gorgeous resin art, ideal for gifting loved ones',
    price: 320, emoji: '💗', bg: '#FFF0E0', badge: ''
  },
  {
    id: 4, cat: 'frame', name: 'Heart Frame with Resin Stand', shape: 'Heart + Stand',
    desc: 'Heart frame plus a matching resin stand — a complete display-ready gift set',
    price: 340, emoji: '💝', bg: '#FFE8F5', badge: 'Gift Set'
  },
  {
    id: 5, cat: 'frame', name: 'Small Heart Frame', shape: 'Heart (Small)',
    desc: 'Compact heart frame, perfect for tiny memories, lockets or desk décor',
    price: 240, emoji: '🩷', bg: '#FFF0FA', badge: ''
  },
  {
    id: 6, cat: 'frame', name: 'Bookmark', shape: 'Bookmark',
    desc: 'Elegant resin bookmark — a thoughtful gift for every book lover',
    price: 249, emoji: '📖', bg: '#FFF8E0', badge: ''
  },
  {
    id: 7, cat: 'frame', name: 'Alphabetic Stand', shape: 'Alphabet',
    desc: 'Freestanding alphabet letter in premium resin — personalized décor at its finest',
    price: 299, emoji: '🔤', bg: '#F0E0FF', badge: ''
  },
  // KEYCHAINS
  {
    id: 8, cat: 'keychain', name: 'Alphabetic Keychain', shape: 'Alphabet',
    desc: 'Custom initial keychain in colourful resin — the easiest personal gift',
    price: 69, emoji: '🔡', bg: '#FFF8E0', badge: 'Best Value'
  },
  {
    id: 9, cat: 'keychain', name: 'Photo Keychain with Pro Logo', shape: 'Photo',
    desc: 'Your photo + professional logo printed and sealed inside premium resin',
    price: 170, emoji: '📸', bg: '#E0F0FF', badge: 'Pro Finish'
  },
  {
    id: 10, cat: 'keychain', name: 'Agate Keychain', shape: 'Agate',
    desc: 'Stone-shaped keychain with mesmerizing swirled resin patterns',
    price: 419, emoji: '🌿', bg: '#E0FFF5', badge: ''
  },
  {
    id: 11, cat: 'keychain', name: 'Circle Keychain', shape: 'Circle',
    desc: 'Compact circle keychain packed with bold resin art inside',
    price: 319, emoji: '🔵', bg: '#E0F0FF', badge: ''
  },
  {
    id: 12, cat: 'keychain', name: 'Heart Keychain', shape: 'Heart',
    desc: 'Carry love wherever you go — adorable heart resin charm',
    price: 320, emoji: '💗', bg: '#FFE0F0', badge: ''
  },
  {
    id: 13, cat: 'keychain', name: 'Rectangle Keychain', shape: 'Rectangle',
    desc: 'Modern rectangular keychain with artistic resin pour & gold accents',
    price: 319, emoji: '▬', bg: '#F0E0FF', badge: ''
  },
  {
    id: 14, cat: 'keychain', name: 'Square Keychain', shape: 'Square',
    desc: 'Sleek square keychain — minimal, bold and drop-dead gorgeous',
    price: 319, emoji: '⬛', bg: '#E8F0FF', badge: ''
  },
];

let cart      = [];
let activeTab = 'all';

/* ── RENDER PRODUCT CARDS ── */
function renderProducts() {
  const grid     = document.getElementById('products-grid');
  const filtered = activeTab === 'all'
    ? products
    : products.filter(p => p.cat === activeTab);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" style="animation:fadein 0.5s ease forwards">
      <div class="product-visual" style="background:${p.bg}">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        <span style="font-size:5rem">${p.emoji}</span>
      </div>
      <div class="product-body">
        <div class="product-shape-label">${p.cat === 'frame' ? 'Frame' : 'Keychain'} · ${p.shape}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">₹${p.price}</div>
          <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── FILTER TABS ── */
function filterTab(cat, btn) {
  activeTab = cat;
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts();
}

/* ── CART: ADD ── */
function addToCart(id) {
  const p  = products.find(x => x.id === id);
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  renderCart();
  toggleCart(true);
}

/* ── CART: REMOVE ── */
function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  renderCart();
}

/* ── CART: CHANGE QTY ── */
function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
  }
  renderCart();
}

/* ── CART: RENDER ── */
function renderCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent  = '₹' + total;

  const body = document.getElementById('cart-body');
  if (!cart.length) {
    body.innerHTML = '<div class="cart-empty-msg">Your cart is empty ✨<br><span style="font-size:0.85rem;color:#bbb">Add something beautiful!</span></div>';
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="c-item">
      <div class="c-emoji">${item.emoji}</div>
      <div class="c-info">
        <div class="c-name">${item.name}</div>
        <div class="c-price">₹${item.price} each</div>
        <div class="c-qty">
          <button class="qb" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qn">${item.qty}</span>
          <button class="qb" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="c-rm" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');
}

/* ── CART: TOGGLE OPEN / CLOSE ── */
function toggleCart(forceOpen) {
  const overlay = document.getElementById('cart-overlay');
  const drawer  = document.getElementById('cart-drawer');
  const isOpen  = drawer.classList.contains('open');

  if (forceOpen === true || (!isOpen && forceOpen !== false)) {
    overlay.classList.add('open');
    drawer.classList.add('open');
  } else {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
  }
}

/* ── CONTACT FORM ── */
function submitForm(e) {
  e.preventDefault();
  const msg = document.getElementById('success-msg');
  msg.style.display = 'block';
  e.target.reset();
  setTimeout(() => msg.style.display = 'none', 6000);
}

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => observer.observe(el));

/* ── INIT ── */
renderProducts();
