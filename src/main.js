import catalog from '../products.json';

const rawNumber = String(catalog?.whatsappNumber || '').replace(/\D/g, '');
const products = Array.isArray(catalog?.products) ? catalog.products : [];

function buildWhatsAppUrl(message) {
  if (!rawNumber) {
    return '#contact';
  }
  return `https://wa.me/${rawNumber}?text=${encodeURIComponent(message)}`;
}

function initGreetingButtons() {
  const greeting =
    "Hi Krishna Kuchela, I'd like to enquire about ordering aval. Please share availability and delivery details.";
  const url = buildWhatsAppUrl(greeting);

  document.querySelectorAll('[data-whatsapp-greeting]').forEach((link) => {
    link.setAttribute('href', url);
    if (rawNumber) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

function createOrderMessage(product, size) {
  return `Hi Krishna Kuchela, I'd like to order: ${product.nameEn} (${product.nameTa}), ${size.label}, ₹${size.price}. Please confirm availability.`;
}

function createProductCard(product) {
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  let selectedIndex = 0;

  const card = document.createElement('article');
  card.className = 'product-card';

  const media = document.createElement('div');
  media.className = 'product-media';

  const img = document.createElement('img');
  img.src = product.image;
  img.alt = `${product.nameEn} (${product.nameTa}) in a traditional bowl`;
  img.loading = 'lazy';
  img.decoding = 'async';
  img.width = 600;
  img.height = 450;
  media.appendChild(img);

  const body = document.createElement('div');
  body.className = 'product-body';

  const title = document.createElement('h3');
  title.className = 'product-title';
  title.appendChild(document.createTextNode(`${product.nameEn} `));

  const tamilSpan = document.createElement('span');
  tamilSpan.className = 'product-tamil';
  tamilSpan.lang = 'ta';
  tamilSpan.textContent = `(${product.nameTa})`;
  title.appendChild(tamilSpan);

  const desc = document.createElement('p');
  desc.className = 'product-desc';
  desc.textContent = product.description;

  const sizeLabel = document.createElement('span');
  sizeLabel.className = 'size-label';
  sizeLabel.id = `size-label-${product.id}`;
  sizeLabel.textContent = 'Pack Size';

  const sizeGroup = document.createElement('div');
  sizeGroup.className = 'size-options';
  sizeGroup.setAttribute('role', 'radiogroup');
  sizeGroup.setAttribute('aria-labelledby', sizeLabel.id);

  const footer = document.createElement('div');
  footer.className = 'product-footer';

  const priceWrap = document.createElement('div');
  priceWrap.className = 'product-price';

  const priceCaption = document.createElement('span');
  priceCaption.className = 'price-caption';
  priceCaption.textContent = 'Sample price';

  const priceValue = document.createElement('span');
  priceValue.className = 'price-value';
  priceValue.setAttribute('aria-live', 'polite');

  priceWrap.append(priceCaption, priceValue);

  const orderBtn = document.createElement('a');
  orderBtn.className = 'btn btn-whatsapp btn-md';
  if (rawNumber) {
    orderBtn.target = '_blank';
    orderBtn.rel = 'noopener noreferrer';
  }

  const waIcon = document.createElement('span');
  waIcon.className = 'wa-icon';
  waIcon.setAttribute('aria-hidden', 'true');

  const orderText = document.createElement('span');
  orderText.textContent = 'Order';
  orderBtn.append(waIcon, orderText);

  const sizeButtons = [];

  function updateSelection(nextIndex) {
    if (!sizes.length) return;
    selectedIndex = nextIndex;
    const activeSize = sizes[selectedIndex];

    sizeButtons.forEach((btn, idx) => {
      const isSelected = idx === selectedIndex;
      btn.setAttribute('aria-checked', String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;
    });

    priceValue.textContent = `₹${activeSize.price}`;
    orderBtn.href = buildWhatsAppUrl(createOrderMessage(product, activeSize));
    orderBtn.setAttribute(
      'aria-label',
      `Order ${product.nameEn} ${activeSize.label} for ₹${activeSize.price} on WhatsApp`
    );
  }

  sizes.forEach((size, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'size-btn';
    btn.setAttribute('role', 'radio');
    btn.textContent = size.label;

    btn.addEventListener('click', () => updateSelection(idx));
    btn.addEventListener('keydown', (event) => {
      let targetIdx = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        targetIdx = (idx + 1) % sizes.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        targetIdx = (idx - 1 + sizes.length) % sizes.length;
      }
      if (targetIdx !== null) {
        event.preventDefault();
        updateSelection(targetIdx);
        sizeButtons[targetIdx].focus();
      }
    });

    sizeButtons.push(btn);
    sizeGroup.appendChild(btn);
  });

  if (sizes.length > 0) {
    updateSelection(0);
  } else {
    priceValue.textContent = '—';
    orderBtn.href = '#contact';
  }

  footer.append(priceWrap, orderBtn);
  body.append(title, desc, sizeLabel, sizeGroup, footer);
  card.append(media, body);
  return card;
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.innerHTML = '';

  if (products.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'Products are being updated. Please check back soon.';
    grid.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  products.forEach((product) => {
    fragment.appendChild(createProductCard(product));
  });
  grid.appendChild(fragment);
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  function setMenuOpen(isOpen) {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.hidden = !isOpen;
  }

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      toggle.getAttribute('aria-expanded') === 'true'
    ) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

initGreetingButtons();
renderProducts();
initMobileMenu();
initFaqAccordion();
initFooterYear();
