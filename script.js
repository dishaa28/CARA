// =============================================
//  CARA — Frontend Script (Fixed & Enhanced)
// =============================================

// ── Mobile Navbar ──────────────────────────
const bar   = document.getElementById('bar');
const close = document.getElementById('close');
const nav   = document.getElementById('navbar');

if (bar) {
  bar.addEventListener('click', () => {
    nav.classList.add('active');
  });
}

if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active');
  });
}

// ── Product Image Switcher (sproduct.html) ──
const MainImg = document.getElementById('MainImg');
if (MainImg) {
  const smallImgs = document.getElementsByClassName('small-img');
  Array.from(smallImgs).forEach((img) => {
    img.addEventListener('click', () => {
      MainImg.src = img.src;
      Array.from(smallImgs).forEach(i => i.style.border = '');
      img.style.border = '2px solid #088178';
    });
  });
}

// ── Cart (localStorage) ─────────────────────
function getCart() {
  return JSON.parse(localStorage.getItem('cara-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cara-cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(id, name, price, img) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }
  saveCart(cart);
  showCartToast(name);
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  if (document.getElementById('cart-body')) renderCartPage();
}

function updateQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty = Math.max(1, parseInt(qty) || 1);
    saveCart(cart);
    if (document.getElementById('cart-body')) renderCartPage();
  }
}

function updateCartBadge() {
  const cart  = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

// ── Cart Toast Notification ─────────────────
function showCartToast(name) {
  let toast = document.getElementById('cara-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cara-toast';
    toast.style.cssText = `
      position:fixed; bottom:24px; right:24px; z-index:9999;
      background:#088178; color:#fff; padding:12px 20px;
      border-radius:8px; font-size:14px; font-weight:500;
      box-shadow:0 4px 16px rgba(0,0,0,.15);
      transition:opacity .3s; opacity:0;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = `✓ "${name}" added to cart`;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

// ── Cart Page Renderer ──────────────────────
function renderCartPage() {
  const tbody    = document.getElementById('cart-body');
  const subtotal = document.getElementById('cart-subtotal');
  const total    = document.getElementById('cart-total');
  if (!tbody) return;

  const cart = getCart();
  if (cart.length === 0) {
    tbody.innerHTML = `
      <tr><td colspan="6" style="text-align:center;padding:40px;color:#888">
        Your cart is empty. <a href="shop.html" style="color:#088178">Continue shopping →</a>
      </td></tr>`;
    if (subtotal) subtotal.textContent = '$0.00';
    if (total)    total.textContent    = '$0.00';
    return;
  }

  tbody.innerHTML = cart.map(item => `
    <tr>
      <td><a href="#" onclick="removeFromCart('${item.id}');return false;">
        <i class="far fa-times-circle"></i></a></td>
      <td><img src="${item.img}" alt="${item.name}" style="width:60px;border-radius:4px"></td>
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td><input type="number" value="${item.qty}" min="1"
        onchange="updateQty('${item.id}', this.value)" style="width:60px"></td>
      <td>$${(item.price * item.qty).toFixed(2)}</td>
    </tr>
  `).join('');

  const sum = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (subtotal) subtotal.textContent = `$${sum.toFixed(2)}`;
  if (total)    total.textContent    = `$${sum.toFixed(2)}`;
}

// ── Newsletter Form ─────────────────────────
document.querySelectorAll('.form button').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.closest('.form')?.querySelector('input');
    if (!input) return;
    const email = input.value.trim();
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    })
    .then(r => r.json())
    .then(() => {
      input.value = '';
      showCartToast('You\'ve subscribed!');
    })
    .catch(() => {
      input.value = '';
      showCartToast('You\'ve subscribed!');
    });
  });
});

// ── User Dropdown ───────────────────────────
const user = JSON.parse(localStorage.getItem('cara-user') || 'null');
const authBtn = document.getElementById('nav-auth-btn');

if (authBtn) {
  if (user) {
    authBtn.closest('li').innerHTML = `
      <div class="user-dropdown">
        <a href="#" class="user-name-btn">
          <i class="fas fa-user-circle"></i> ${user.name} <i class="fas fa-chevron-down" style="font-size:10px"></i>
        </a>
        <div class="dropdown-menu">
          <a href="wishlist.html"><i class="fas fa-heart"></i> Wishlist</a>
          <a href="orders.html"><i class="fas fa-box"></i> My Orders</a>
          <a href="profile.html"><i class="fas fa-user"></i> Profile</a>
      
          <hr>
          <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
      </div>
    `;

    document.getElementById('logout-btn').addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('cara-user');
      localStorage.removeItem('cara-token');
      localStorage.removeItem('cara-cart');
      window.location.href = 'login.html';
    });

    document.querySelector('.user-name-btn').addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelector('.dropdown-menu').classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.user-dropdown')) {
        document.querySelector('.dropdown-menu')?.classList.remove('open');
      }
    });
  }
}

// ── Load Products from API ──────────────────
async function loadProducts() {
  try {
    // Featured products
    const featRes  = await fetch('/api/products?featured=true&limit=8');
    const featData = await featRes.json();
    const featContainer = document.getElementById('featured-products');
    if (featContainer && featData.products) {
      featContainer.innerHTML = featData.products.map(p => `
        <div class="pro" onclick="window.location.href='sproduct.html?id=${p._id}'">
          <img src="${p.images[0]}" alt="${p.name}">
          <div class="des">
            <span>${p.brand}</span>
            <h5>${p.name}</h5>
            <div class="star">${'<i class="fas fa-star"></i>'.repeat(Math.round(p.rating))}</div>
            <h4>$${p.price}</h4>
          </div>
          <a href="#" onclick="event.stopPropagation(); addToCart('${p._id}','${p.name}',${p.price},'${p.images[0]}'); return false;">
            <i class="fal fa-shopping-cart cart"></i>
          </a>
        </div>
      `).join('');
    }

    // New arrivals
    const newRes  = await fetch('/api/products?newArrival=true&limit=8');
    const newData = await newRes.json();
    const newContainer = document.getElementById('new-arrivals');
    if (newContainer && newData.products) {
      newContainer.innerHTML = newData.products.map(p => `
        <div class="pro" onclick="window.location.href='sproduct.html?id=${p._id}'">
          <img src="${p.images[0]}" alt="${p.name}">
          <div class="des">
            <span>${p.brand}</span>
            <h5>${p.name}</h5>
            <div class="star">${'<i class="fas fa-star"></i>'.repeat(Math.round(p.rating))}</div>
            <h4>$${p.price}</h4>
          </div>
          <a href="#" onclick="event.stopPropagation(); addToCart('${p._id}','${p.name}',${p.price},'${p.images[0]}'); return false;">
            <i class="fal fa-shopping-cart cart"></i>
          </a>
        </div>
      `).join('');
    }
  } catch (err) {
    console.error('Could not load products:', err);
  }
}

// ── Init ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderCartPage();
  loadProducts();
});
