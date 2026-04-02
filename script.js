
const fairyWrap = document.getElementById('fairies');
for (let i = 0; i < 26; i++) {
  const fairy = document.createElement('span');
  fairy.className = 'fairy';
  fairy.style.left = `${Math.random() * 100}%`;
  fairy.style.bottom = `${-10 - Math.random() * 30}px`;
  fairy.style.animationDuration = `${12 + Math.random() * 16}s`;
  fairy.style.animationDelay = `${Math.random() * 14}s`;
  fairy.style.opacity = `${0.25 + Math.random() * 0.55}`;
  fairy.style.transform = `scale(${0.7 + Math.random() * 0.9})`;
  fairyWrap.appendChild(fairy);
}

const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.16 });
reveals.forEach(el => observer.observe(el));

const cart = [];
const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartItemsWrap = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const whatsappOrderBtn = document.getElementById('whatsappOrderBtn');

cartToggle.addEventListener('click', () => cartPanel.classList.toggle('open'));
closeCart.addEventListener('click', () => cartPanel.classList.remove('open'));

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    const name = card.dataset.name;
    const price = Number(card.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price, qty: 1 });
    renderCart();
    cartPanel.classList.add('open');
  });
});

function formatNaira(value){
  return `₦${value.toLocaleString('en-NG')}`;
}

function updateWhatsappLinks(total){
  const baseMessage = cart.length
    ? `Hello Blackboy Production, I want to place an order.%0A%0AItems:%0A${cart.map(item => `- ${item.name} x${item.qty} = ${formatNaira(item.price * item.qty)}`).join('%0A')}%0A%0ATotal: ${formatNaira(total)}`
    : 'Hello Blackboy Production, I want to place an order.';
  const url = `https://wa.me/+2349037945474?text=${baseMessage}`;
  checkoutBtn.href = url;
  whatsappOrderBtn.href = url;
}

function renderCart(){
  cartItemsWrap.innerHTML = '';
  if (!cart.length) {
    cartItemsWrap.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  } else {
    cart.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <span>${formatNaira(item.price)} each</span>
        </div>
        <div class="qty-controls">
          <button data-action="decrease" data-index="${index}">−</button>
          <strong>${item.qty}</strong>
          <button data-action="increase" data-index="${index}">+</button>
        </div>
        <button class="remove-btn" data-action="remove" data-index="${index}">Remove</button>
      `;
      cartItemsWrap.appendChild(row);
    });
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = formatNaira(totalPrice);
  updateWhatsappLinks(totalPrice);

  cartItemsWrap.querySelectorAll('[data-action]').forEach(control => {
    control.addEventListener('click', () => {
      const index = Number(control.dataset.index);
      const action = control.dataset.action;
      if (action === 'increase') cart[index].qty += 1;
      if (action === 'decrease') {
        cart[index].qty -= 1;
        if (cart[index].qty <= 0) cart.splice(index, 1);
      }
      if (action === 'remove') cart.splice(index, 1);
      renderCart();
    });
  });
}

renderCart();
