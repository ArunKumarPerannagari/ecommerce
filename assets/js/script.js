'use strict';

// modal variables
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');

// modal function
const modalCloseFunc = function () { modal.classList.add('closed') }

// modal eventListener
modalCloseOverlay.addEventListener('click', modalCloseFunc);
modalCloseBtn.addEventListener('click', modalCloseFunc);





// notification toast variables
const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');

// notification toast eventListener
toastCloseBtn.addEventListener('click', function () {
  notificationToast.classList.add('closed');
});





// mobile menu variables
const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {

  // mobile menu function
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }

  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });

  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);

}





// accordion variables
const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');

for (let i = 0; i < accordionBtn.length; i++) {

  accordionBtn[i].addEventListener('click', function () {

    const clickedBtn = this.nextElementSibling.classList.contains('active');

    for (let i = 0; i < accordion.length; i++) {

      if (clickedBtn) break;

      if (accordion[i].classList.contains('active')) {

        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');

      }

    }

    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');

  });

}

// Nova Shop interactions
const authModal = document.querySelector('[data-auth-modal]');
const authOpenBtn = document.querySelector('[data-auth-open]');
const authCloseBtn = document.querySelector('[data-auth-close]');
const authTabs = document.querySelectorAll('[data-auth-tab]');
const authPanels = document.querySelectorAll('[data-auth-panel]');
const cartDrawer = document.querySelector('[data-cart-drawer]');
const cartOpenBtn = document.querySelector('.cart-btn');
const cartCloseBtn = document.querySelector('[data-cart-close]');
const cartCheckoutBtn = document.querySelector('[data-cart-checkout]');
const cartItemsContainer = document.querySelector('[data-cart-items]');
const cartTotal = document.querySelector('[data-cart-total]');
const checkoutItemsContainer = document.querySelector('[data-checkout-items]');
const checkoutTotal = document.querySelector('[data-checkout-total]');
const checkoutForm = document.querySelector('[data-checkout-form]');
const themeToggleBtn = document.querySelector('[data-theme-toggle]');
const searchInput = document.querySelector('#searchInput');
const searchButton = document.querySelector('#searchButton');
const productQuickSearch = document.querySelector('#productQuickSearch');
const filterButtons = document.querySelectorAll('.filter-btn');
const wishlistCountEl = document.querySelector('#wishlistCount');
const cartCountEl = document.querySelector('#cartCount');

const productCards = Array.from(document.querySelectorAll('.product-grid .showcase'));
const wishlist = new Set();
const cart = {};
let activeCategory = 'all';

const formatMoney = value => `$${value.toFixed(2)}`;

const renderCartItems = items => {
  if (!items.length) {
    const empty = '<p class="empty-cart">Your cart is empty. Add items to start shopping.</p>';
    cartItemsContainer.innerHTML = empty;
    checkoutItemsContainer.innerHTML = empty;
    return;
  }

  const rows = items.map(item => `
    <div class="cart-item">
      <div>
        <p class="cart-item-name">${item.title}</p>
        <p class="cart-item-qty">Qty: ${item.qty}</p>
      </div>
      <div>
        <p>${formatMoney(item.price * item.qty)}</p>
        <button class="remove-cart-item" data-product="${item.id}" aria-label="Remove item">×</button>
      </div>
    </div>
  `).join('');

  cartItemsContainer.innerHTML = rows;
  checkoutItemsContainer.innerHTML = rows;
};

const updateCartSummary = () => {
  const items = Object.values(cart);
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = formatMoney(total);
  checkoutTotal.textContent = formatMoney(total);
  cartCountEl.textContent = items.reduce((sum, item) => sum + item.qty, 0);
  renderCartItems(items);
};

const addToCart = productCard => {
  if (!productCard) return;
  const titleEl = productCard.querySelector('.showcase-title');
  const priceEl = productCard.querySelector('.price');
  const title = titleEl ? titleEl.textContent.trim() : 'Product';
  const price = priceEl ? parseFloat(priceEl.textContent.replace(/[^0-9.]/g, '')) : 0;
  const id = title.toLowerCase().replace(/\s+/g, '-');

  if (!cart[id]) {
    cart[id] = { id, title, price, qty: 0 };
  }

  cart[id].qty += 1;
  updateCartSummary();
  cartDrawer.classList.add('active');
};

const toggleWishlist = productCard => {
  if (!productCard) return;
  const titleEl = productCard.querySelector('.showcase-title');
  const title = titleEl ? titleEl.textContent.trim() : null;
  if (!title) return;
  const key = title.toLowerCase();

  if (wishlist.has(key)) {
    wishlist.delete(key);
  } else {
    wishlist.add(key);
  }

  wishlistCountEl.textContent = wishlist.size;
};

const filterProducts = () => {
  const query = (searchInput?.value || productQuickSearch?.value || '').trim().toLowerCase();

  productCards.forEach(card => {
    const title = card.querySelector('.showcase-title')?.textContent.toLowerCase() || '';
    const category = card.querySelector('.showcase-category')?.textContent.toLowerCase() || '';
    const matchesSearch = !query || title.includes(query) || category.includes(query);
    const matchesCategory = activeCategory === 'all' || category.includes(activeCategory);
    card.style.display = matchesSearch && matchesCategory ? 'block' : 'none';
  });
};

const updateFilterButtons = selected => {
  filterButtons.forEach(button => {
    button.classList.toggle('active', button.dataset.filter === selected);
  });
};

const toggleTheme = () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('novaTheme', isDark ? 'dark' : 'light');
  themeToggleBtn.querySelector('ion-icon').setAttribute('name', isDark ? 'sunny-outline' : 'moon-outline');
};

const restoreTheme = () => {
  const saved = localStorage.getItem('novaTheme');
  if (saved === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggleBtn.querySelector('ion-icon').setAttribute('name', 'sunny-outline');
  }
};

if (authOpenBtn) {
  authOpenBtn.addEventListener('click', () => authModal.classList.add('active'));
}

if (authCloseBtn) {
  authCloseBtn.addEventListener('click', () => authModal.classList.remove('active'));
}

authTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    authTabs.forEach(btn => btn.classList.toggle('active', btn === tab));
    authPanels.forEach(panel => panel.classList.toggle('active', panel.dataset.authPanel === tab.dataset.authTab));
  });
});

if (cartOpenBtn) {
  cartOpenBtn.addEventListener('click', () => cartDrawer.classList.toggle('active'));
}

if (cartCloseBtn) {
  cartCloseBtn.addEventListener('click', () => cartDrawer.classList.remove('active'));
}

if (cartCheckoutBtn) {
  cartCheckoutBtn.addEventListener('click', () => {
    document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' });
    cartDrawer.classList.remove('active');
  });
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', toggleTheme);
}

if (searchButton) {
  searchButton.addEventListener('click', event => {
    event.preventDefault();
    filterProducts();
  });
}

[searchInput, productQuickSearch].forEach(input => {
  if (input) {
    input.addEventListener('input', filterProducts);
  }
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.filter;
    updateFilterButtons(activeCategory);
    filterProducts();
  });
});

cartItemsContainer.addEventListener('click', event => {
  const removeBtn = event.target.closest('.remove-cart-item');
  if (!removeBtn) return;
  const id = removeBtn.dataset.product;
  if (!cart[id]) return;
  delete cart[id];
  updateCartSummary();
});

checkoutForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!Object.keys(cart).length) {
    alert('Add items to your cart before placing an order.');
    return;
  }
  alert('Thank you! Your order has been placed successfully.');
  Object.keys(cart).forEach(key => delete cart[key]);
  updateCartSummary();
});

document.addEventListener('click', event => {
  const clicked = event.target;
  const actionBtn = clicked.closest('.btn-action');

  if (actionBtn && actionBtn.querySelector('ion-icon[name="heart-outline"]')) {
    const card = actionBtn.closest('.showcase');
    actionBtn.classList.toggle('active');
    toggleWishlist(card);
    return;
  }

  const addCartButton = clicked.closest('.add-cart-btn');
  if (addCartButton) {
    const card = addCartButton.closest('.showcase');
    addToCart(card);
    return;
  }

  if (actionBtn && actionBtn.querySelector('ion-icon[name="bag-add-outline"]')) {
    const card = actionBtn.closest('.showcase');
    addToCart(card);
  }
});

window.addEventListener('load', () => {
  restoreTheme();
  updateFilterButtons(activeCategory);
  updateCartSummary();
  filterProducts();
});
