/**
 * js/categories.js
 *
 * Responsibility:
 *   Controller for the categories feature.
 *   The only module allowed to import from BOTH the UI layer and the
 *   Telegram layer — this is the deliberate integration point.
 *
 *   Wires together:
 *     config/categories.js  → source of truth for category data
 *     ui/renderCategories.js → DOM rendering
 *     telegram.js            → sendCategory() + triggerHaptic()
 *
 * Exports:
 *   initCategories() — mounts the category grid and binds the tap handler
 *
 * Flow (single-tap, no multi-select):
 *   User taps card
 *     → triggerHaptic('impact', 'medium')   (immediate tactile feedback)
 *     → sendCategory(tag)                   (sends JSON, closes Mini App)
 *
 * Rules:
 *   - No direct DOM manipulation here — delegate to renderCategories.
 *   - No direct SDK calls here — delegate to telegram.js.
 *   - No styling concerns.
 */

import { CATEGORIES }       from './config/categories.js';
import { renderCategories } from './ui/renderCategories.js';
import { sendCategory, triggerHaptic } from './telegram.js';

/**
 * initCategories
 * Entry point for this feature module. Called once by main.js during boot.
 */
export function initCategories() {
  const container = document.getElementById('categories-grid');

  renderCategories(container, CATEGORIES, _handleCategorySelect);
}

/**
 * _handleCategorySelect (private)
 * Called by renderCategories when the user taps a card.
 * Sequences haptic → send → close.
 *
 * @param {string} tag — the category tag from config/categories.js
 */
function _handleCategorySelect(tag) {
  triggerHaptic('impact', 'medium'); // Fire-and-forget; non-blocking
  sendCategory(tag);                 // Sends JSON payload, then closes app
}
