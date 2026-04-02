function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const countElement = document.getElementById('cart-count');
  if (countElement) {
    countElement.textContent = cart.length;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      window.location.href = `product detailpage.html?id=${id}`;
    });
  });

  // Navigate to Cart
  document.getElementById('cart-nav-btn')?.addEventListener('click', () => {
    window.location.href = 'cart.html';
  });
});



