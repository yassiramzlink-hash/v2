/**
 * js/theme.js
 *
 * Responsibility:
 *   Read Telegram's ThemeParams and synchronise the document's color-scheme
 *   attribute so native form controls and scrollbars match the user's theme.
 *   Also registers the themeChanged event listener so the app reacts if the
 *   user switches system theme while the Mini App is open.
 *
 * Why this is needed:
 *   CSS already maps --tg-theme-* variables (set by the SDK) onto our own
 *   tokens in theme.css. This module's job is the `color-scheme` meta value,
 *   which the SDK does NOT set automatically.
 *
 * Exports:
 *   applyTheme() — call once during boot (before first paint)
 *
 * Rules:
 *   - No rendering logic here.
 *   - No Telegram.WebApp calls beyond ThemeParams & onEvent.
 *   - Import telegram.js if direct SDK access is ever needed — never use
 *     window.Telegram.WebApp directly in this file.
 */

/**
 * applyTheme
 * Sets document `data-theme` attribute and `color-scheme` meta tag based on
 * Telegram's reported colorScheme ('dark' | 'light').
 * Registers a listener to re-apply on live theme changes.
 */
export function applyTheme() {
  _apply();
  window.Telegram.WebApp.onEvent('themeChanged', _apply);
}

/**
 * _apply (private)
 * Reads the current colorScheme from ThemeParams and writes it to the DOM.
 */
function _apply() {
  const scheme = window.Telegram.WebApp.colorScheme ?? 'light'; // 'dark' | 'light'

  // Drives CSS `color-scheme` so native controls (scrollbars, inputs) match
  document.documentElement.setAttribute('data-theme', scheme);

  // Update the meta color-scheme tag for browser chrome consistency
  let meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme);
  }
}
