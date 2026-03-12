// ============================================
//  LUXE E-COMMERCE  —  app.js
//  Simple JS using only fundamentals:
//  variables, arrays, functions, if/else,
//  loops, DOM (getElementById, innerHTML),
//  localStorage, events
// ============================================


// ── PRODUCT DATA ─────────────────────────────
// This is an array of objects. Each object = one product.
var products = [
  { id:1,  name:"Minimalist Chronograph", cat:"watches",     price:289, old:420,  rating:4.9, reviews:142, sale:true,  isNew:false,
    img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80",
    desc:"Precision Swiss movement with sapphire crystal glass. Brushed stainless steel, water resistant to 50m." },
  { id:2,  name:"Leather Tote Bag",        cat:"bags",        price:179, old:null, rating:4.7, reviews:89,  sale:false, isNew:true,
    img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80",
    desc:"Full-grain Italian leather, hand-stitched in Florence. Two internal compartments and a zip pocket." },
  { id:3,  name:"Canvas Runner",           cat:"shoes",       price:95,  old:130,  rating:4.6, reviews:215, sale:true,  isNew:false,
    img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    desc:"Vulcanized canvas upper with natural rubber sole. Lightly cushioned insole for all-day wear." },
  { id:4,  name:"Sterling Silver Ring",    cat:"accessories", price:68,  old:null, rating:4.8, reviews:312, sale:false, isNew:false,
    img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80",
    desc:"Handcrafted 925 sterling silver. Adjustable sizing band. Comes in a premium gift box." },
  { id:5,  name:"Pilot Aviator Watch",     cat:"watches",     price:345, old:null, rating:4.9, reviews:77,  sale:false, isNew:true,
    img:"https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500&q=80",
    desc:"Inspired by 1940s pilot watches. Sapphire crystal. Automatic movement with 42-hour power reserve." },
  { id:6,  name:"Structured Crossbody",    cat:"bags",        price:129, old:185,  rating:4.5, reviews:63,  sale:true,  isNew:false,
    img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80",
    desc:"Structured vegan leather with gold-tone hardware. Adjustable strap and magnetic closure." },
  { id:7,  name:"Leather Derby Shoes",     cat:"shoes",       price:215, old:null, rating:4.7, reviews:49,  sale:false, isNew:true,
    img:"https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=500&q=80",
    desc:"Genuine calfskin leather upper. Goodyear welt construction. Antique-finish leather sole." },
  { id:8,  name:"Gold Chain Bracelet",     cat:"accessories", price:92,  old:120,  rating:4.6, reviews:184, sale:true,  isNew:false,
    img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80",
    desc:"14K gold-filled chain bracelet with spring-ring clasp. Pairs beautifully with watches." },
  { id:9,  name:"Slim Mesh Watch",         cat:"watches",     price:199, old:null, rating:4.8, reviews:101, sale:false, isNew:false,
    img:"https://images.unsplash.com/photo-1583394293214-0e0e9c44c44e?w=500&q=80",
    desc:"Ultra-thin 6.5mm case with stainless steel mesh bracelet. Japanese quartz movement." },
  { id:10, name:"Woven Straw Bag",         cat:"bags",        price:85,  old:null, rating:4.4, reviews:56,  sale:false, isNew:false,
    img:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&q=80",
    desc:"Hand-woven natural straw with leather handles. Magnetic snap closure." },
  { id:11, name:"Suede Chelsea Boot",      cat:"shoes",       price:175, old:230,  rating:4.7, reviews:128, sale:true,  isNew:false,
    img:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&q=80",
    desc:"Premium suede with elastic side gussets. Block heel for stability. Crepe rubber sole." },
  { id:12, name:"Polarized Sunglasses",    cat:"accessories", price:145, old:null, rating:4.9, reviews:299, sale:false, isNew:true,
    img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
    desc:"Acetate frame with UV400 polarized lenses. Lightweight with spring hinges." },
  { id:13, name:"Silk Wrap Dress",         cat:"clothing",    price:235, old:310,  rating:4.8, reviews:92,  sale:true,  isNew:true,
    img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80",
    desc:"100% Mulberry silk wrap dress with self-tie waist. Fluid drape, elegant silhouette." },
  { id:14, name:"Merino Wool Sweater",     cat:"clothing",    price:165, old:null, rating:4.7, reviews:143, sale:false, isNew:false,
    img:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&q=80",
    desc:"Superfine Merino wool. Ribbed hem and cuffs. Naturally thermoregulating." },
  { id:15, name:"Linen Trousers",          cat:"clothing",    price:119, old:155,  rating:4.5, reviews:67,  sale:true,  isNew:false,
    img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4571?w=500&q=80",
    desc:"Belgian linen with relaxed fit and elasticated waistband. Perfect for warm climates." },
  { id:16, name:"Classic Denim Jacket",    cat:"clothing",    price:189, old:null, rating:4.6, reviews:211, sale:false, isNew:true,
    img:"https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&q=80",
    desc:"100% cotton denim. Slightly oversized with a clean, modern silhouette." }
];


// ── STATE VARIABLES ───────────────────────────
// These variables store what the user has selected / done

// Load cart from localStorage (so it saves between page refreshes)
var cart     = JSON.parse(localStorage.getItem('luxe_cart')     || '[]');
var wishlist = JSON.parse(localStorage.getItem('luxe_wishlist') || '[]');
var orders   = JSON.parse(localStorage.getItem('luxe_orders')   || '[]');
var user     = JSON.parse(localStorage.getItem('luxe_user')     || 'null');

// isLoggedIn is just true or false
var isLoggedIn = (user !== null);

// Filter & sort state
var currentCat   = 'all';
var currentMax   = 500;
var currentSort  = 'default';


// ── START (runs when page loads) ──────────────
// document.addEventListener waits for the HTML to fully load, then runs our code
document.addEventListener('DOMContentLoaded', function() {
  renderFeatured();    // show featured products on home page
  renderNewGrid();     // show new arrivals on home page
  renderShopGrid();    // show all products on shop page
  updateCartBadge();   // show cart count on the button
  updateWishCount();   // show wishlist count
  updateAccountName(); // show user name if logged in
});


// ── HELPER: Make star string ──────────────────
// Takes a number like 4.7 and returns "★★★★½☆"
function makeStars(rating) {
  var full = Math.floor(rating);       // e.g. 4
  var half = (rating % 1 >= 0.5);     // e.g. true if .5 or more
  var stars = '';
  // Add full stars
  for (var i = 0; i < full; i++) { stars += '★'; }
  // Add half star if needed
  if (half) { stars += '½'; }
  return stars;
}


// ── HELPER: Make one product card HTML ───────
function makeCard(p) {
  // Build old price HTML (only if product has an old price)
  var oldHtml = '';
  if (p.old) {
    oldHtml = '<span class="p-old">$' + p.old + '</span>';
  }

  // Build sale/new badge
  var badgeHtml = '';
  if (p.sale)  { badgeHtml = '<span class="badge-sale">SALE</span>'; }
  if (p.isNew) { badgeHtml = '<span class="badge-new">NEW</span>'; }

  // Is this product in wishlist? Show filled heart if yes
  var isWished = wishlist.indexOf(p.id) !== -1;
  var heartIcon = isWished ? '♥' : '♡';
  var wishedClass = isWished ? 'wish-btn wished' : 'wish-btn';

  // Build and return the full card HTML string
  return '<div class="product-card" onclick="openModal(' + p.id + ')">'
    + badgeHtml
    + '<div class="p-img-wrap">'
    + '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy"/>'
    + '<button class="' + wishedClass + '" onclick="event.stopPropagation(); toggleWish(' + p.id + ', this)">' + heartIcon + '</button>'
    + '</div>'
    + '<div class="p-info">'
    + '<div class="p-cat">' + p.cat + '</div>'
    + '<div class="p-name">' + p.name + '</div>'
    + '<div class="p-stars">' + makeStars(p.rating) + ' <span>(' + p.reviews + ')</span></div>'
    + '<div class="p-bottom">'
    + '<div class="p-price">' + oldHtml + '$' + p.price + '</div>'
    + '<button class="add-btn" onclick="event.stopPropagation(); addToCart(' + p.id + ')">Add +</button>'
    + '</div></div></div>';
}


// ── RENDER: Featured Products (home page) ────
function renderFeatured() {
  var list = [];
  // Loop through all products, pick ones that are on sale or highly rated
  for (var i = 0; i < products.length; i++) {
    if (products[i].sale || products[i].rating >= 4.8) {
      list.push(products[i]);
    }
  }
  // Only show first 4
  list = list.slice(0, 4);

  var html = '';
  for (var i = 0; i < list.length; i++) {
    html += makeCard(list[i]);
  }
  document.getElementById('featuredGrid').innerHTML = html;
}


// ── RENDER: New Arrivals (home page) ─────────
function renderNewGrid() {
  var list = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].isNew) {
      list.push(products[i]);
    }
  }
  list = list.slice(0, 4);

  var html = '';
  for (var i = 0; i < list.length; i++) {
    html += makeCard(list[i]);
  }
  document.getElementById('newGrid').innerHTML = html;
}


// ── RENDER: Shop Grid (shop page) ────────────
function renderShopGrid() {
  // Start with all products
  var list = products.slice(); // copy the array

  // Filter by category
  if (currentCat !== 'all') {
    var filtered = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].cat === currentCat) {
        filtered.push(list[i]);
      }
    }
    list = filtered;
  }

  // Filter by max price
  var priceFiltered = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].price <= currentMax) {
      priceFiltered.push(list[i]);
    }
  }
  list = priceFiltered;

  // Filter: on sale only
  if (document.getElementById('onSale') && document.getElementById('onSale').checked) {
    var saleList = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].sale) { saleList.push(list[i]); }
    }
    list = saleList;
  }

  // Filter: top rated only
  if (document.getElementById('topRated') && document.getElementById('topRated').checked) {
    var ratedList = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].rating >= 4.7) { ratedList.push(list[i]); }
    }
    list = ratedList;
  }

  // Sort
  if (currentSort === 'low') {
    // Sort by price low to high (bubble sort style using .sort)
    list.sort(function(a, b) { return a.price - b.price; });
  } else if (currentSort === 'high') {
    list.sort(function(a, b) { return b.price - a.price; });
  } else if (currentSort === 'rating') {
    list.sort(function(a, b) { return b.rating - a.rating; });
  }

  // Update count text
  document.getElementById('shopCount').textContent = list.length + ' products found';

  // Build HTML
  if (list.length === 0) {
    document.getElementById('shopGrid').innerHTML =
      '<div class="empty-state"><div style="font-size:2.5rem">🔍</div><h3>No products found</h3><p>Try adjusting your filters.</p></div>';
    return;
  }

  var html = '';
  for (var i = 0; i < list.length; i++) {
    html += makeCard(list[i]);
  }
  document.getElementById('shopGrid').innerHTML = html;
}


// ── RENDER: Wishlist page ─────────────────────
function renderWishlist() {
  var grid = document.getElementById('wishGrid');
  document.getElementById('wishSubtitle').textContent = wishlist.length + ' saved items';

  if (wishlist.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div style="font-size:3rem">🤍</div><h3>Your wishlist is empty</h3><p>Tap the heart on any product to save it.</p><button class="btn-dark" onclick="showPage(\'shop\')">Start Shopping</button></div>';
    return;
  }

  var html = '';
  for (var i = 0; i < products.length; i++) {
    // Check if this product id is in the wishlist array
    if (wishlist.indexOf(products[i].id) !== -1) {
      html += makeCard(products[i]);
    }
  }
  grid.innerHTML = html;
}


// ── FILTERS ───────────────────────────────────
function filterCat(cat) {
  currentCat = cat;
  // Sync the radio button in sidebar
  var radios = document.querySelectorAll('input[name="fcat"]');
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].value === cat) { radios[i].checked = true; }
  }
  renderShopGrid();
}

function updatePrice(val) {
  currentMax = parseInt(val);
  document.getElementById('priceLabel').textContent = '$' + val;
  renderShopGrid();
}

function applyFilters() {
  renderShopGrid();
}

function sortProducts(val) {
  currentSort = val;
  renderShopGrid();
}

function clearAllFilters() {
  currentCat  = 'all';
  currentMax  = 500;
  currentSort = 'default';
  document.getElementById('priceSlider').value = 500;
  document.getElementById('priceLabel').textContent = '$500';
  document.getElementById('onSale').checked   = false;
  document.getElementById('topRated').checked = false;
  document.getElementById('sortSelect').value = 'default';
  // Reset radio to "all"
  var radios = document.querySelectorAll('input[name="fcat"]');
  radios[0].checked = true;
  renderShopGrid();
}

function searchProducts() {
  var query = document.getElementById('searchInput').value.toLowerCase();
  if (query === '') { renderShopGrid(); return; }

  var results = [];
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    // Check if name or category contains the search query
    if (p.name.toLowerCase().indexOf(query) !== -1 || p.cat.toLowerCase().indexOf(query) !== -1) {
      results.push(p);
    }
  }

  // Show results in shop page
  showPage('shop');
  document.getElementById('shopCount').textContent = results.length + ' results for "' + query + '"';

  if (results.length === 0) {
    document.getElementById('shopGrid').innerHTML =
      '<div class="empty-state"><div style="font-size:2.5rem">🔍</div><h3>No results found</h3><p>Try a different search term.</p></div>';
    return;
  }
  var html = '';
  for (var i = 0; i < results.length; i++) {
    html += makeCard(results[i]);
  }
  document.getElementById('shopGrid').innerHTML = html;
}


// ── MODAL (Quick View) ────────────────────────
function openModal(id) {
  // Find the product by id
  var p = null;
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) { p = products[i]; break; }
  }
  if (!p) return;

  var oldHtml = p.old ? '<span class="old">$' + p.old + '</span> ' : '';

  // Build modal HTML
  document.getElementById('modalBody').innerHTML =
    '<div class="modal-inner">'
    + '<img src="' + p.img + '" alt="' + p.name + '"/>'
    + '<div class="modal-detail">'
    + '<div class="md-cat">' + p.cat + '</div>'
    + '<div class="md-name">' + p.name + '</div>'
    + '<div class="md-stars">' + makeStars(p.rating) + ' <span style="color:var(--muted);font-size:.85rem">' + p.rating + ' · ' + p.reviews + ' reviews</span></div>'
    + '<div class="md-desc">' + p.desc + '</div>'
    + '<div class="md-price">' + oldHtml + '$' + p.price + '</div>'
    + '<div style="display:flex;gap:.8rem;margin-bottom:1rem">'
    + '<button class="btn-dark btn-full" onclick="addToCart(' + p.id + ');closeModal()">Add to Cart</button>'
    + '<button class="btn-ghost" onclick="toggleWish(' + p.id + ', null);closeModal()">🤍</button>'
    + '</div>'
    + '<div class="md-policies">'
    + '<div>↩️ <b>10-Day Returns</b> — no questions asked</div>'
    + '<div>💳 <b>Pay on Delivery</b> — cash or card at door</div>'
    + '<div>🚚 <b>Free Shipping</b> — on orders over $99</div>'
    + '</div></div></div>';

  // Show modal and overlay
  document.getElementById('modalOverlay').classList.add('show');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('show');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}


// ── CART ──────────────────────────────────────

function addToCart(id) {
  // Find product
  var p = null;
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) { p = products[i]; break; }
  }
  if (!p) return;

  // Check if already in cart
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty++;   // increase quantity
      found = true;
      break;
    }
  }
  // If not found, add new item
  if (!found) {
    cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1, cat: p.cat });
  }

  saveCart();
  updateCartBadge();
  renderCartDrawer();
  showToast('"' + p.name + '" added to cart ✓');
}

function changeQty(id, delta) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty += delta;
      // Remove if qty goes to 0 or below
      if (cart[i].qty <= 0) {
        cart.splice(i, 1); // remove this item from array
      }
      break;
    }
  }
  saveCart();
  updateCartBadge();
  renderCartDrawer();
  renderCartPage(); // refresh cart page if open
}

function removeFromCart(id) {
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) { newCart.push(cart[i]); }
  }
  cart = newCart;
  saveCart();
  updateCartBadge();
  renderCartDrawer();
  renderCartPage();
}

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

// Count total items in cart
function cartCount() {
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count += cart[i].qty;
  }
  return count;
}

// Calculate total price
function cartTotal() {
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
  }
  return total;
}

function updateCartBadge() {
  document.getElementById('cartBadge').textContent = cartCount();
}

// Build cart drawer HTML
function renderCartDrawer() {
  var itemsEl  = document.getElementById('cartItems');
  var footEl   = document.getElementById('cartFoot');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="d-empty">Your bag is empty 🛍️</div>';
    footEl.style.display = 'none';
    return;
  }

  var html = '';
  for (var i = 0; i < cart.length; i++) {
    var c = cart[i];
    html += '<div class="d-item">'
      + '<img src="' + c.img + '" alt="' + c.name + '"/>'
      + '<div class="d-item-info">'
      + '<div class="d-name">' + c.name + '</div>'
      + '<div class="d-price">$' + (c.price * c.qty).toFixed(2) + '</div>'
      + '<div class="qty-row">'
      + '<button class="qty-btn" onclick="changeQty(' + c.id + ', -1)">−</button>'
      + '<span class="qty-num">' + c.qty + '</span>'
      + '<button class="qty-btn" onclick="changeQty(' + c.id + ', 1)">+</button>'
      + '</div></div>'
      + '<button class="d-del" onclick="removeFromCart(' + c.id + ')" title="Remove">✕</button>'
      + '</div>';
  }
  itemsEl.innerHTML = html;

  document.getElementById('cartTotal').textContent = '$' + cartTotal().toFixed(2);
  footEl.style.display = 'block';
}

function openCart() {
  renderCartDrawer();
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function goToCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  closeCart();
  renderCheckoutSummary();
  showPage('checkout');
}


// ── CART PAGE ─────────────────────────────────
function renderCartPage() {
  var itemsEl   = document.getElementById('cartPageItems');
  var summaryEl = document.getElementById('cartPageSummary');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<div class="empty-state"><div style="font-size:3rem">🛍️</div><h3>Your cart is empty</h3><p>Browse our shop and add items you love.</p><button class="btn-dark" onclick="showPage(\'shop\')">Start Shopping</button></div>';
    summaryEl.innerHTML = '';
    return;
  }

  // Build items HTML
  var html = '<h2 style="font-family:Playfair Display,serif;font-size:1.8rem;font-weight:700;padding-bottom:1rem;border-bottom:1px solid var(--border);margin-bottom:.5rem">Shopping Cart</h2>';
  for (var i = 0; i < cart.length; i++) {
    var c = cart[i];
    html += '<div class="cart-pg-item">'
      + '<img src="' + c.img + '" alt="' + c.name + '"/>'
      + '<div>'
      + '<div class="cpi-name">' + c.name + '</div>'
      + '<div style="color:var(--muted);font-size:.78rem;margin-bottom:.5rem">' + c.cat + '</div>'
      + '<div class="qty-row">'
      + '<button class="qty-btn" onclick="changeQty(' + c.id + ',-1)">−</button>'
      + '<span class="qty-num">' + c.qty + '</span>'
      + '<button class="qty-btn" onclick="changeQty(' + c.id + ',1)">+</button>'
      + '</div>'
      + '</div>'
      + '<div class="cpi-price">$' + (c.price * c.qty).toFixed(2) + '</div>'
      + '<button class="cpi-del" onclick="removeFromCart(' + c.id + ')">✕</button>'
      + '</div>';
  }
  itemsEl.innerHTML = html;

  // Build summary box
  var sub = cartTotal();
  var tax = sub * 0.08;
  var total = sub + tax;

  summaryEl.innerHTML = '<div class="sum-box">'
    + '<h3>Order Summary</h3>'
    + '<div class="sum-line"><span>Subtotal (' + cartCount() + ' items)</span><span>$' + sub.toFixed(2) + '</span></div>'
    + '<div class="sum-line"><span>Shipping</span><span class="free-tag">FREE</span></div>'
    + '<div class="sum-line"><span>Tax (8%)</span><span>$' + tax.toFixed(2) + '</span></div>'
    + '<div class="sum-line sum-total"><span>Total</span><span>$' + total.toFixed(2) + '</span></div>'
    + '<button class="btn-dark btn-full" style="margin-top:1.2rem" onclick="renderCheckoutSummary();showPage(\'checkout\')">Checkout →</button>'
    + '<button class="btn-ghost btn-full" style="margin-top:.6rem" onclick="showPage(\'shop\')">Continue Shopping</button>'
    + '<div style="margin-top:1rem;display:flex;flex-direction:column;gap:.4rem">'
    + '<div style="font-size:.76rem;color:var(--muted);background:var(--bg);padding:.45rem .7rem;border-radius:8px">↩️ 10-day hassle-free returns</div>'
    + '<div style="font-size:.76rem;color:var(--muted);background:var(--bg);padding:.45rem .7rem;border-radius:8px">💳 Pay on delivery available</div>'
    + '</div></div>';
}


// ── CHECKOUT ──────────────────────────────────
function renderCheckoutSummary() {
  var sub   = cartTotal();
  var tax   = sub * 0.08;
  var total = sub + tax;

  // Build items list for checkout
  var html = '';
  for (var i = 0; i < cart.length; i++) {
    var c = cart[i];
    html += '<div class="co-item">'
      + '<img src="' + c.img + '" alt="' + c.name + '"/>'
      + '<div class="co-item-info"><span>' + c.name + '</span><small>Qty: ' + c.qty + '</small></div>'
      + '<span class="co-item-price">$' + (c.price * c.qty).toFixed(2) + '</span>'
      + '</div>';
  }
  document.getElementById('coItems').innerHTML = html;
  document.getElementById('coSub').textContent   = '$' + sub.toFixed(2);
  document.getElementById('coTax').textContent   = '$' + tax.toFixed(2);
  document.getElementById('coTotal').textContent = '$' + total.toFixed(2);
}

// Show/hide card fields depending on payment method selected
function toggleCardFields() {
  var selected = document.querySelector('input[name="pay"]:checked');
  var cardDiv  = document.getElementById('cardFields');
  if (selected && selected.value === 'card') {
    cardDiv.style.display = 'block';
  } else {
    cardDiv.style.display = 'none';
  }
}

function applyPromo() {
  var code = document.getElementById('promoCode').value.toUpperCase();
  if (code === 'LUXE10')    { showToast('Promo applied! 10% discount added.'); }
  else if (code === 'FREE') { showToast('Free shipping applied!'); }
  else                      { showToast('Invalid promo code.'); }
}

function placeOrder() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }

  // Create order object
  var orderId = 'ORD' + Date.now().toString().slice(-6); // simple unique id
  var total   = (cartTotal() * 1.08).toFixed(2);
  var order   = { id: orderId, total: total, items: cart.length, date: new Date().toLocaleDateString() };

  orders.push(order);
  localStorage.setItem('luxe_orders', JSON.stringify(orders));

  // Show success info
  document.getElementById('successInfo').innerHTML =
    '<div style="display:flex;justify-content:space-between;margin-bottom:.6rem"><span style="color:var(--muted)">Order ID</span><b>' + orderId + '</b></div>'
    + '<div style="display:flex;justify-content:space-between;margin-bottom:.6rem"><span style="color:var(--muted)">Items</span><b>' + cart.length + ' items</b></div>'
    + '<div style="display:flex;justify-content:space-between"><span style="color:var(--muted)">Total</span><b>$' + total + '</b></div>';

  // Clear cart after order
  cart = [];
  saveCart();
  updateCartBadge();
  renderOrdersTab();
  showPage('success');
}


// ── WISHLIST ──────────────────────────────────
function toggleWish(id, btn) {
  var index = wishlist.indexOf(id);

  if (index !== -1) {
    // Remove from wishlist
    wishlist.splice(index, 1);
    showToast('Removed from wishlist');
  } else {
    // Add to wishlist
    wishlist.push(id);
    var p = null;
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === id) { p = products[i]; break; }
    }
    showToast('"' + (p ? p.name : 'Item') + '" saved to wishlist ♥');
  }

  localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
  updateWishCount();

  // Update button appearance if button element was passed
  if (btn) {
    var inWish = wishlist.indexOf(id) !== -1;
    btn.textContent = inWish ? '♥' : '♡';
    if (inWish) { btn.classList.add('wished'); }
    else        { btn.classList.remove('wished'); }
  }

  // Re-render grids to update heart icons
  renderFeatured();
  renderNewGrid();
  renderShopGrid();
  renderWishlist();
}

function updateWishCount() {
  document.getElementById('wishCount').textContent = wishlist.length;
  if (wishlist.length > 0) {
    document.getElementById('wishCount').style.display = 'flex';
  } else {
    document.getElementById('wishCount').style.display = 'none';
  }
}


// ── LOGIN / SIGNUP / LOGOUT ───────────────────

function doLogin() {
  var email = document.getElementById('loginEmail').value.trim();
  var pass  = document.getElementById('loginPass').value;

  // Simple validation
  if (email === '') { showToast('Please enter your email.'); return; }
  if (email.indexOf('@') === -1) { showToast('Please enter a valid email.'); return; }
  if (pass.length < 3)  { showToast('Incorrect password.'); return; }

  // Save user to localStorage
  user = { email: email, name: email.split('@')[0] };
  localStorage.setItem('luxe_user', JSON.stringify(user));
  isLoggedIn = true;

  updateAccountName();
  showToast('Welcome back, ' + user.name + '!');
  showPage('account');
}

function doSignup() {
  var fname  = document.getElementById('regFname').value.trim();
  var email  = document.getElementById('regEmail').value.trim();
  var pass   = document.getElementById('regPass').value;
  var agreed = document.getElementById('agreeTerms').checked;

  // Validation checks
  if (fname === '')          { showToast('Please enter your first name.'); return; }
  if (email === '' || email.indexOf('@') === -1) { showToast('Please enter a valid email.'); return; }
  if (pass.length < 6)       { showToast('Password must be at least 6 characters.'); return; }
  if (!agreed)               { showToast('Please agree to the Terms & Privacy Policy.'); return; }

  // Save new user
  user = { email: email, name: fname };
  localStorage.setItem('luxe_user', JSON.stringify(user));
  isLoggedIn = true;

  updateAccountName();
  showToast('Welcome to LUXE, ' + fname + '!');
  showPage('account');
}

function doLogout() {
  user = null;
  isLoggedIn = false;
  localStorage.removeItem('luxe_user');
  showToast('Signed out successfully.');
  showPage('home');
}

// Navigate to account or login depending on login state
function goAccount() {
  if (isLoggedIn) {
    showPage('account');
  } else {
    showPage('login');
  }
}

function updateAccountName() {
  if (user) {
    document.getElementById('accName').textContent = user.name || user.email;
    // Pre-fill profile form
    var pfEl = document.getElementById('pFname');
    if (pfEl) { pfEl.value = user.name || ''; }
    var peEl = document.getElementById('pEmail');
    if (peEl) { peEl.value = user.email || ''; }
    renderOrdersTab();
  }
}

function saveProfile() {
  if (!user) return;
  user.name  = document.getElementById('pFname').value;
  user.email = document.getElementById('pEmail').value;
  localStorage.setItem('luxe_user', JSON.stringify(user));
  document.getElementById('accName').textContent = user.name;
  showToast('Profile saved!');
}

// Password strength checker
function checkStrength(val) {
  var bar  = document.getElementById('strengthBar');
  var text = document.getElementById('strengthText');
  if (!bar) return;

  if (val.length === 0) {
    bar.style.width = '0'; bar.style.background = '';
    text.textContent = '';
  } else if (val.length < 4) {
    bar.style.width = '33%'; bar.style.background = '#e04444';
    text.textContent = 'Weak';
  } else if (val.length < 8) {
    bar.style.width = '66%'; bar.style.background = '#c8a96e';
    text.textContent = 'Medium';
  } else {
    bar.style.width = '100%'; bar.style.background = '#28a745';
    text.textContent = 'Strong';
  }
}

// Show/hide password
function toggleEye(inputId, btn) {
  var input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}


// ── ACCOUNT TABS ──────────────────────────────
function showTab(tabName, clickedLink) {
  // Hide all tabs
  var tabs = document.querySelectorAll('.acc-tab');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove('active');
  }
  // Remove active from all links
  var links = document.querySelectorAll('.acc-link');
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove('active');
  }
  // Show selected tab
  document.getElementById('tab-' + tabName).classList.add('active');
  // Set clicked link as active
  if (clickedLink) { clickedLink.classList.add('active'); }
}

function renderOrdersTab() {
  var el = document.getElementById('ordersContent');
  if (!el) return;

  if (orders.length === 0) {
    el.innerHTML = '<div class="empty-state"><div style="font-size:2.5rem">📦</div><h3>No orders yet</h3><p>Your orders will appear here after you make a purchase.</p><button class="btn-dark" onclick="showPage(\'shop\')">Start Shopping</button></div>';
    return;
  }

  var html = '';
  for (var i = orders.length - 1; i >= 0; i--) { // show newest first
    var o = orders[i];
    html += '<div style="border:1px solid var(--border);border-radius:var(--r);padding:1.2rem;margin-bottom:1rem">'
      + '<div style="display:flex;justify-content:space-between;margin-bottom:.5rem">'
      + '<b>' + o.id + '</b>'
      + '<span style="color:var(--green);font-weight:600;font-size:.84rem">Confirmed ✓</span>'
      + '</div>'
      + '<div style="color:var(--muted);font-size:.84rem">' + o.date + ' &nbsp;·&nbsp; ' + o.items + ' items &nbsp;·&nbsp; <b>$' + o.total + '</b></div>'
      + '</div>';
  }
  el.innerHTML = html;
}


// ── PAGE NAVIGATION ───────────────────────────
function showPage(id) {
  // Hide all pages
  var pages = document.querySelectorAll('.page');
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove('active');
  }

  // Show the requested page
  document.getElementById(id).classList.add('active');

  // Update nav link highlights
  var links = document.querySelectorAll('.nav-links a');
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove('nav-active');
  }
  var activeLink = document.getElementById('link-' + id);
  if (activeLink) { activeLink.classList.add('nav-active'); }

  // Close mobile menu if open
  closeMenu();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Page-specific actions
  if (id === 'wishlist')  { renderWishlist(); }
  if (id === 'cartpage')  { renderCartPage(); }
  if (id === 'checkout')  { renderCheckoutSummary(); }
  if (id === 'account')   { renderOrdersTab(); }
}


// ── MOBILE MENU ───────────────────────────────
function toggleMenu() {
  var nav     = document.getElementById('navLinks');
  var burger  = document.getElementById('hamburger');
  var overlay = document.getElementById('mobOverlay');

  // Toggle open class
  if (nav.classList.contains('open')) {
    nav.classList.remove('open');
    burger.classList.remove('open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  } else {
    nav.classList.add('open');
    burger.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function closeMenu() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

// Toggle filter sidebar on mobile
function toggleSidebar() {
  var sb = document.getElementById('sidebar');
  var ov = document.getElementById('mobOverlay');
  if (sb.classList.contains('open')) {
    sb.classList.remove('open');
    ov.classList.remove('show');
  } else {
    sb.classList.add('open');
    ov.classList.add('show');
  }
}


// ── TOAST NOTIFICATION ────────────────────────
function showToast(msg) {
  var toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');

  // Hide after 2.8 seconds
  clearTimeout(toast._timer); // cancel previous timer if any
  toast._timer = setTimeout(function() {
    toast.classList.remove('show');
  }, 2800);
}


// ── KEYBOARD SHORTCUTS ────────────────────────
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
    closeMenu();
    // Close sidebar if open
    document.getElementById('sidebar').classList.remove('open');
  }
});
