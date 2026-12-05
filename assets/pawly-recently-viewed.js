/**
 * PAWLY Recently Viewed Products — lightweight localStorage + Shopify /products/<handle>.js renderer.
 * Tracks viewed product handles on PDP and renders real live product cards without fabricated data.
 */
class PawlyRecentlyViewed extends HTMLElement {
  static STORAGE_KEY = 'pawly_recently_viewed_handles';
  static MAX_ITEMS = 8;

  async connectedCallback() {
    const currentHandle = this.dataset.currentHandle || '';
    const limit = Math.min(Number(this.dataset.limit || 4), 8);
    const currencyCode = this.dataset.currency || '';
    const isArabic = document.documentElement.lang?.toLowerCase().startsWith('ar');
    const soldOutLabel = this.dataset.soldOutLabel || 'Sold out';
    const rootUrl = (window.Shopify?.routes?.root || '/').replace(/\/$/, '');

    let handles = this.readHandles();
    if (currentHandle) {
      handles = [currentHandle, ...handles.filter((h) => h !== currentHandle)].slice(
        0,
        PawlyRecentlyViewed.MAX_ITEMS
      );
      this.writeHandles(handles);
    }

    const toRender = handles.filter((h) => h && h !== currentHandle).slice(0, limit);
    if (!toRender.length) return;

    this.abortController = new AbortController();
    const grid = this.querySelector('[data-pawly-rv-grid]');
    if (!grid) return;

    try {
      const results = await Promise.all(
        toRender.map(async (handle) => {
          const response = await fetch(`${rootUrl}/products/${encodeURIComponent(handle)}.js`, {
            signal: this.abortController.signal,
            headers: { Accept: 'application/json' },
          });
          if (!response.ok) return null;
          return response.json();
        })
      );

      const validProducts = results.filter(Boolean);
      if (!validProducts.length) return;

      const fragment = document.createDocumentFragment();
      for (const product of validProducts) {
        fragment.appendChild(this.buildCard(product, { currencyCode, isArabic, soldOutLabel }));
      }
      grid.replaceChildren(fragment);
      this.hidden = false;
    } catch {
      // Abort or network error: leave section hidden gracefully
    }
  }

  disconnectedCallback() {
    this.abortController?.abort();
  }

  readHandles() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PawlyRecentlyViewed.STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }

  /** @param {string[]} handles */
  writeHandles(handles) {
    try {
      localStorage.setItem(PawlyRecentlyViewed.STORAGE_KEY, JSON.stringify(handles));
    } catch {
      // Ignore storage quota / private mode restrictions
    }
  }

  /**
   * @param {number} cents
   * @param {string} currencyCode
   * @param {boolean} isArabic
   */
  formatMoney(cents, currencyCode, isArabic) {
    const amount = (Number(cents || 0) / 100).toFixed(2);
    if (currencyCode === 'SAR') {
      return isArabic ? `${amount} ر.س` : `SAR ${amount}`;
    }
    return currencyCode ? `${amount} ${currencyCode}` : amount;
  }

  buildCard(product, { currencyCode, isArabic, soldOutLabel }) {
    const article = document.createElement('article');
    article.className = 'pawly-product-card';

    const mediaLink = document.createElement('a');
    mediaLink.className = 'pawly-product-card__media';
    mediaLink.href = product.url;
    mediaLink.setAttribute('aria-label', product.title);

    if (!product.available) {
      const badges = document.createElement('div');
      badges.className = 'pawly-product-card__badges';
      const badge = document.createElement('span');
      badge.className = 'pawly-badge pawly-badge--soldout';
      badge.textContent = soldOutLabel;
      badges.appendChild(badge);
      mediaLink.appendChild(badges);
    }

    if (product.featured_image) {
      const img = document.createElement('img');
      img.className = 'pawly-product-card__img';
      img.src = product.featured_image;
      img.alt = product.title;
      img.loading = 'lazy';
      img.width = 540;
      img.height = 540;
      mediaLink.appendChild(img);
    }

    const body = document.createElement('div');
    body.className = 'pawly-product-card__body';

    if (product.vendor) {
      const vendor = document.createElement('span');
      vendor.className = 'pawly-product-card__vendor';
      vendor.textContent = product.vendor;
      body.appendChild(vendor);
    }

    const title = document.createElement('h3');
    title.className = 'pawly-product-card__title';
    const titleLink = document.createElement('a');
    titleLink.href = product.url;
    const bdiTitle = document.createElement('bdi');
    bdiTitle.textContent = product.title;
    titleLink.appendChild(bdiTitle);
    title.appendChild(titleLink);
    body.appendChild(title);

    const footer = document.createElement('div');
    footer.className = 'pawly-product-card__footer';
    const priceWrap = document.createElement('div');
    priceWrap.className = 'pawly-price-group';
    const priceSpan = document.createElement('span');
    priceSpan.className = 'pawly-price';
    const priceBdi = document.createElement('bdi');
    priceBdi.textContent = this.formatMoney(product.price, currencyCode, isArabic);
    priceSpan.appendChild(priceBdi);
    priceWrap.appendChild(priceSpan);
    footer.appendChild(priceWrap);
    body.appendChild(footer);

    article.append(mediaLink, body);
    return article;
  }
}

if (!customElements.get('pawly-recently-viewed')) {
  customElements.define('pawly-recently-viewed', PawlyRecentlyViewed);
}

