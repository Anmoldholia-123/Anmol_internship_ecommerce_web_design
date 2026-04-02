// Mock saved items (these could also be in localStorage)
const dummySavedItems = [
  { img: 'assets/Layout/Image/tech/saved/ipad.png', price: '$99.50', name: 'Premium Tablet - Silver', description: 'GoPro HERO6 4K Action Camera - Black' },
  { img: 'assets/Layout/Image/tech/saved/iphone.png', price: '$99.50', name: 'Modern Smartphone - Blue', description: 'GoPro HERO6 4K Action Camera - Black' },
  { img: 'assets/Layout/Image/tech/saved/watch.png', price: '$99.50', name: 'Smart Watch - Gray', description: 'GoPro HERO6 4K Action Camera - Black' },
  { img: 'assets/Layout/Image/tech/saved/macbook.png', price: '$99.50', name: 'Pro Laptop - Space Gray', description: 'GoPro HERO6 4K Action Camera - Black' }
];

function renderCartSub() {
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTitle = document.getElementById('cart-title');
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');

  if (cartTitle) cartTitle.textContent = `My cart (${cart.length})`;

  if (cart.length === 0) {
    if (cartItemsList) cartItemsList.innerHTML = '<div class="empty-cart"><h2>Your cart is empty!</h2></div>';
    calculateSummary([]);
    return;
  }

  if (cartItemsList) {
    cartItemsList.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-meta">
            Size: medium, Color: blue, Material: Plastic<br>
            Seller: Artel Market
          </div>
          <div class="cart-item-btns">
            <button class="btn-small btn-remove" onclick="removeFromCart(${index})">Remove</button>
            <button class="btn-small btn-save" onclick="saveForLater(${index})">Save for later</button>
          </div>
        </div>
        <div class="cart-item-right">
          <div class="cart-item-price">${item.price}</div>
          <select class="qty-select">
            <option>Qty: 1</option>
            <option>Qty: 2</option>
            <option>Qty: 3</option>
          </select>
        </div>
      </div>
    `).join('');
  }

  calculateSummary(cart);
}

function renderSavedItems() {
  const savedGrid = document.getElementById('saved-items-grid');
  if (!savedGrid) return;

  savedGrid.innerHTML = dummySavedItems.map((item, index) => `
    <div class="saved-card">
      <img src="${item.img}" alt="${item.name}">
      <div class="saved-info">
        <p class="price">${item.price}</p>
        <p class="desc">${item.description}</p>
        <button class="move-btn" onclick="moveToCart(${index})">🛒 Move to cart</button>
      </div>
    </div>
  `).join('');
}

function moveToCart(index) {
  const item = dummySavedItems[index];
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push(item);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCartSub();
  if (typeof updateCartCount === 'function') updateCartCount();
}

function calculateSummary(cart) {
  let subtotal = 0;
  cart.forEach(item => {
    const priceStr = item.price.replace('$', '').replace(',', '');
    const price = parseFloat(priceStr);
    if (!isNaN(price)) subtotal += price;
  });

  const discount = subtotal > 100 ? 50 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal - discount + tax;

  const subtotalEl = document.getElementById('subtotal');
  const discountEl = document.getElementById('discount');
  const taxEl = document.getElementById('tax');
  const totalPriceEl = document.getElementById('total-price');

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (discountEl) discountEl.textContent = `-$${discount.toFixed(2)}`;
  if (taxEl) taxEl.textContent = `+$${tax.toFixed(2)}`;
  if (totalPriceEl) totalPriceEl.textContent = `$${total.toFixed(2)}`;
}

function removeFromCart(index) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCartSub();
  if (typeof updateCartCount === 'function') updateCartCount();
}

function saveForLater(index) {
  // Just show feedback for now, as dummy items are fixed
  alert('Item saved for later!');
  removeFromCart(index);
}

function removeAll() {
  localStorage.setItem('cart', '[]');
  renderCartSub();
  if (typeof updateCartCount === 'function') updateCartCount();
}

document.addEventListener('DOMContentLoaded', () => {
  renderCartSub();
  renderSavedItems();
});
