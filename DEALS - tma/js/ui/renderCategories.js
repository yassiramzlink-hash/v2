/**
 * js/ui/renderCategories.js
 *
 * Responsibility:
 *   Pure DOM rendering for the category grid.
 *   Knows nothing about Telegram, sendData, haptics, or app state.
 *   Receives data in, emits a DOM node (or populates a container) out.
 *
 * Exports:
 *   renderCategories(container, categories, onSelect)
 *     — Clears `container`, builds a card per category, attaches click handlers
 *       that call the `onSelect` callback with the card's tag.
 *
 * Rules:
 *   - Never import telegram.js or categories.js (no coupling upward).
 *   - Never call sendData() or any Telegram SDK method.
 *   - Class names used here must match css/categories.css exactly.
 *   - All DOM creation goes through _createCard() to keep markup centralised.
 *
 * @param {HTMLElement}  container   — the #categories-grid element
 * @param {Array}        categories  — array of category objects from config/categories.js
 * @param {Function}     onSelect    — callback(tag: string) fired on card tap
 */
export function renderCategories(container, categories, onSelect) {
  if (!container) {
    throw new Error('[renderCategories] container element not found.');
  }

  container.innerHTML = ''; // Clear any previous content / skeletons

  categories.forEach((category) => {
    const card = _createCard(category);

    card.addEventListener('click', () => {
      onSelect(category.tag);
    });

    container.appendChild(card);
  });
}

/**
 * _createCard (private)
 * Builds and returns a single category card element.
 * Class names must stay in sync with css/categories.css.
 *
 * @param {{ tag: string, label: string, icon: string, count: string }} category
 * @returns {HTMLElement}
 */
function _createCard({ tag, label, icon, count }) {
  const card = document.createElement('button');
  card.className   = 'category-card';
  card.type        = 'button';
  card.dataset.tag = tag;
  card.setAttribute('aria-label', `${label} — ${count}`);

  const iconEl = document.createElement('span');
  iconEl.className       = 'category-card__icon';
  iconEl.setAttribute('aria-hidden', 'true');
  iconEl.textContent     = icon;

  const labelEl = document.createElement('span');
  labelEl.className  = 'category-card__label';
  labelEl.textContent = label;

  const countEl = document.createElement('span');
  countEl.className  = 'category-card__count';
  countEl.textContent = count;

  card.appendChild(iconEl);
  card.appendChild(labelEl);
  card.appendChild(countEl);

  return card;
}
