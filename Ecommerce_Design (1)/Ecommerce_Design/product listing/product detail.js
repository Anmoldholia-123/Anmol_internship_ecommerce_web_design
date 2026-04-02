const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

const products = {
  // 1: {
  //   id: 1,
  //   name: "Mens Long Sleeve T-shirt Cotton",
  //   price: "$13.99",
  //   img: "assets/Layout/alibaba/Image/cloth/Bitmap.png",
  //   description: "High quality cotton shirt perfect for daily wear."
  // },
  2: {
    id: 2,
    // name: "Jeans shorts for men blue color",
    // price: "$10.30",
    img: "assets/assets/Layout/alibaba/Image/cloth/2 1.png",
    // description: "Comfortable and stylish denim shorts for summer."
  },
  3: {
    id: 3,
    // name: "Brown winter coat medium size",
    // price: "$34.00",
    img: "assets/assets/Layout/alibaba/Image/cloth/image 30.png",
    // description: "Warm and cozy winter coat for cold weather."
  },
  4: {
    id: 4,
    // name: "Leather Wallet",
    // price: "$12.50",
    img: "assets/assets/Layout/alibaba/Image/cloth/image 24.png",
    // description: "Premium leather wallet with multiple compartments."
  },
  5: {
    id: 5,
    // name: "Jeans bag for travel for men",
    // price: "$13.05",
    img: "assets/assets/Layout/alibaba/Image/cloth/image 26.png",
    // description: "Durable denim bag for your travel needs."
  }
 };

const product = products[productId];

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const countElement = document.getElementById('cart-count');
  if (countElement) {
    countElement.textContent = cart.length;
  }
}

if (product) {
  document.getElementById("product-name").textContent = product.name;
  // There are two places for product-price in the HTML
  document.querySelectorAll("#product-price").forEach(el => el.textContent = product.price);
  
  const imgElement = document.getElementById("product-img");
  if (imgElement) imgElement.src = product.img;
  
  const detailElement = document.getElementById("product-details");
  if (detailElement) detailElement.textContent = product.description;

  // Update big image and thumbs
  const mainImg = document.querySelector('.product-left > img');
  if (mainImg) mainImg.src = product.img;
  
  const thumbImg = document.querySelector('.thumbs img');
  if (thumbImg) thumbImg.src = product.img;

  // Update center title
  const centerTitle = document.querySelector('.product-center h3');
  if (centerTitle) centerTitle.textContent = product.name;
}

// Add to Cart Logic
document.getElementById('add-to-cart')?.addEventListener('click', () => {
  if (product) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Simple feedback
    const btn = document.getElementById('add-to-cart');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Added!';
    btn.style.backgroundColor = '#d4edda';
    btn.style.color = '#155724';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.backgroundColor = '';
      btn.style.color = '';
    }, 2000);
  }
});

// Save for Later Logic
document.getElementById('save-for-later')?.addEventListener('click', function() {
  this.querySelector('img').style.filter = 'invert(15%) sepia(95%) saturate(6932%) hue-rotate(358deg) brightness(95%) contrast(112%)';
  // simple visual feedback
});

// Initial count update
document.addEventListener('DOMContentLoaded', updateCartCount);
