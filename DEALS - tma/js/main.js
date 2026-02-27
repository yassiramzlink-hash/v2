/**
 * js/main.js
 *
 * Responsibility:
 *   Application entry point. Orchestrates boot sequence only.
 *   Contains zero business logic, zero UI code, zero Telegram API calls.
 *
 * Boot order (must not be changed):
 *   1. telegram.js   — initialise & validate the Telegram WebApp context
 *   2. theme.js      — apply ThemeParams to the document before first paint
 *   3. categories.js — render the category grid
 *
 * Rule:
 *   If a boot step throws, the error propagates and the app stays blank rather
 *   than showing a broken partial state. Add a global error boundary here if
 *   needed in future.
 */

import { initTelegram } from './telegram.js';
import { applyTheme }   from './theme.js';
import { initCategories } from './categories.js';

(function boot() {
  initTelegram();
  applyTheme();
  initCategories();
})();
