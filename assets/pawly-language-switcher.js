/**
 * PAWLY Globe Language Switcher Dropdown
 * Accessible dropdown wrapping Shopify's native {% form 'localization' %}.
 * Supports pointer toggle, outside click dismissal, Escape focus restore,
 * and ArrowUp/ArrowDown/Home/End keyboard menu navigation.
 */
class PawlyLanguageSwitcher extends HTMLElement {
  connectedCallback() {
    this.trigger = this.querySelector('[data-pawly-lang-trigger]');
    this.menu = this.querySelector('[data-pawly-lang-menu]');
    this.options = Array.from(this.querySelectorAll('[data-pawly-lang-option]'));
    this.hiddenInput = this.querySelector('[data-pawly-lang-input]');
    this.form = this.querySelector('form');

    if (!this.trigger || !this.menu) return;

    this.abortController = new AbortController();
    const { signal } = this.abortController;

    this.trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      this.toggle();
    }, { signal });

    this.trigger.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        if (!this.isOpen) {
          event.preventDefault();
          this.open(true);
        }
      } else if (event.key === 'Escape' && this.isOpen) {
        event.preventDefault();
        this.close(true);
      }
    }, { signal });

    this.menu.addEventListener('keydown', (event) => this.handleMenuKeydown(event), { signal });

    this.options.forEach((option) => {
      option.addEventListener('click', () => {
        if (this.hiddenInput && option.value) {
          this.hiddenInput.value = option.value;
        }
        this.close(false);
      }, { signal });
    });

    document.addEventListener('click', (event) => {
      if (this.isOpen && !this.contains(event.target)) {
        this.close(false);
      }
    }, { signal });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.isOpen) {
        event.preventDefault();
        this.close(true);
      }
    }, { signal });
  }

  disconnectedCallback() {
    this.abortController?.abort();
  }

  get isOpen() {
    return this.trigger?.getAttribute('aria-expanded') === 'true';
  }

  toggle() {
    if (this.isOpen) {
      this.close(false);
    } else {
      this.open(false);
    }
  }

  /** @param {boolean} focusFirst */
  open(focusFirst) {
    this.trigger.setAttribute('aria-expanded', 'true');
    this.menu.hidden = false;
    this.classList.add('is-open');

    if (focusFirst && this.options.length > 0) {
      const activeIndex = this.options.findIndex((o) => o.getAttribute('aria-checked') === 'true');
      const target = this.options[activeIndex >= 0 ? activeIndex : 0];
      target?.focus();
    }
  }

  /** @param {boolean} restoreFocus */
  close(restoreFocus) {
    this.trigger.setAttribute('aria-expanded', 'false');
    this.menu.hidden = true;
    this.classList.remove('is-open');
    if (restoreFocus) {
      this.trigger.focus();
    }
  }

  /** @param {KeyboardEvent} event */
  handleMenuKeydown(event) {
    if (!this.options.length) return;
    const currentIndex = this.options.indexOf(document.activeElement);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = currentIndex >= 0 ? (currentIndex + 1) % this.options.length : 0;
      this.options[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = currentIndex >= 0
        ? (currentIndex - 1 + this.options.length) % this.options.length
        : this.options.length - 1;
      this.options[prev]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.options[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      this.options[this.options.length - 1]?.focus();
    } else if (event.key === 'Tab') {
      this.close(false);
    }
  }
}

if (!customElements.get('pawly-language-switcher')) {
  customElements.define('pawly-language-switcher', PawlyLanguageSwitcher);
}
