// Initialize AOS when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }
});

// Render products from localStorage

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, '&#039;');
}

function safeJsonParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function formatPrice(product) {
  const priceNum = Number(product?.price);
  return Number.isFinite(priceNum) ? priceNum.toFixed(2) : 'Prix sur demande';
}

function productMessage(product) {
  const priceNum = Number(product?.price);
  const priceText = Number.isFinite(priceNum) ? priceNum.toFixed(2) : 'Prix sur demande';
  return `Bonjour, je souhaite commander le produit: ${String(product?.name ?? '')}${Number.isFinite(priceNum) ? ` (Prix: ${priceText})` : ''}`;
}

function closeProductDetails() {
  const modal = document.getElementById('productModal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function openProductDetails(product) {
  const modal = document.getElementById('productModal');
  if (!modal) return;

  const imgEl = document.getElementById('productModalImage');
  const titleEl = document.getElementById('productModalTitle');
  const priceEl = document.getElementById('productModalPrice');
  const descEl = document.getElementById('productModalDescription');
  const orderBtn = document.getElementById('productModalOrderBtn');

  const name = String(product?.name ?? 'Produit');
  const image = String(product?.image ?? '');
  const descriptionRaw = String(product?.description ?? '').trim();
  const priceText = formatPrice(product);

  if (imgEl) {
    imgEl.src = image || 'https://via.placeholder.com/600?text=Image+Non+Disponible';
    imgEl.alt = name;
  }
  if (titleEl) titleEl.textContent = name;
  if (priceEl) priceEl.textContent = `${priceText}$`;
  if (descEl) descEl.textContent = descriptionRaw; // preserves multi-line via white-space: pre-line in CSS

  if (orderBtn) {
    const msg = productMessage(product);
    orderBtn.onclick = () => openWhatsApp(msg);
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function renderProductsFromData(products) {
  const grid = document.querySelector('.products-grid');
  if (!grid) return;

  if (!Array.isArray(products) || products.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:#888;grid-column:1/-1;padding:40px;">Aucun produit disponible pour le moment.</p>';
    return;
  }

  grid.innerHTML = products.map((p) => {
    const name = escapeHtml(p?.name ?? 'Produit');
    const image = escapeHtml(p?.image ?? '');
    const priceText = escapeHtml(formatPrice(p));


    // Payload used for inline onclick without breaking JS when special chars exist
    const productPayload = JSON.stringify(p)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');

    const message = escapeHtml(productMessage(p));

    return `
      <div class="product-card">
        <button
          class="product-card__media-btn"
          type="button"
          aria-label="Voir les détails de ${name}"
          onclick='openProductDetails(${productPayload})'
        >
          <img
            src="${image}"
            alt="${name}"
            loading="lazy"
            decoding="async"
            onerror="this.onerror=null;this.src='https://via.placeholder.com/150?text=Image+Non+Disponible';"
          >
        </button>

        <h3 class="product-card__title">
          <button
            class="product-card__title-btn"
            type="button"
            aria-label="Voir les détails de ${name}"
            onclick='openProductDetails(${productPayload})'
          >${name}</button>
        </h3>

        <p class="product-price">${priceText}$</p>

        <button class="product-details-btn" type="button" onclick='openProductDetails(${productPayload})'>View Details</button>

        <button class="order-btn" type="button" onclick="openWhatsApp('${message}')">
          Commander
        </button>
      </div>
    `;
  }).join('');
}

// Initialize products when page loads (Firestore)
window.addEventListener('load', async function() {
  try {
    const mod = await import('./firestoreRuntime.js');
    const products = await mod.fetchAllProducts();
    renderProductsFromData(products);
  } catch (err) {
    // Fallback to localStorage to avoid blank UI if Firestore not configured
    const raw = localStorage.getItem('inkglow_products');
    const parsed = safeJsonParse(raw);
    const products = Array.isArray(parsed) ? parsed : [];
    renderProductsFromData(products);
    console.error('Failed to load products from Firestore:', err);
  }
});



// Modal wiring
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('productModal');
  if (!modal) return;

  modal.addEventListener('click', (e) => {
    const closeEl = e.target && e.target.closest && e.target.closest('[data-modal-close="true"]');
    if (closeEl) closeProductDetails();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductDetails();
  });
});

// Modal is controlled by openProductDetails/closeProductDetails (declared globally)
window.openProductDetails = openProductDetails;
window.closeProductDetails = closeProductDetails;

