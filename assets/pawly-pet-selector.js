/**
 * PAWLY Pet Profile Selector — accessible tablist interaction.
 * Supports pointer clicks, ArrowLeft/ArrowRight (RTL-aware), Home, and End keys.
 */
class PawlyPetSelector extends HTMLElement {
  connectedCallback() {
    this.tabs = Array.from(this.querySelectorAll('[role="tab"]'));
    this.panels = Array.from(this.querySelectorAll('[role="tabpanel"]'));
    if (!this.tabs.length) return;

    this.abortController = new AbortController();
    const { signal } = this.abortController;

    this.tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => this.activateTab(index, false), { signal });
      tab.addEventListener('keydown', (event) => this.handleKeydown(event, index), { signal });
    });
  }

  disconnectedCallback() {
    this.abortController?.abort();
  }

  /**
   * @param {KeyboardEvent} event
   * @param {number} index
   */
  handleKeydown(event, index) {
    const isRtl = document.documentElement.dir === 'rtl';
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = isRtl ? index - 1 : index + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = isRtl ? index + 1 : index - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = this.tabs.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const wrapped = (nextIndex + this.tabs.length) % this.tabs.length;
    this.activateTab(wrapped, true);
  }

  /**
   * @param {number} targetIndex
   * @param {boolean} shouldFocus
   */
  activateTab(targetIndex, shouldFocus) {
    this.tabs.forEach((tab, idx) => {
      const active = idx === targetIndex;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('tabindex', active ? '0' : '-1');
      if (active && shouldFocus) tab.focus();
    });

    this.panels.forEach((panel, idx) => {
      const active = idx === targetIndex;
      panel.hidden = !active;
    });
  }
}

if (!customElements.get('pawly-pet-selector')) {
  customElements.define('pawly-pet-selector', PawlyPetSelector);
}

