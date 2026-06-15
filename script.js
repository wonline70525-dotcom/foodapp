// Helper Functions - JS
function formatPrice(price) {
  return `Rs ${price}`;
}

function validatePhone(phone) {
  const regex = /^[0-9]{11}$/;
  return regex.test(phone);
}

function saveToLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
}

function updateCartStorage(cart) {
  saveToLocalStorage('foodiehub_cart', cart);
}

// Page load par cart load karo
window.addEventListener('load', () => {
  console.log('FoodieHub App Loaded');
});