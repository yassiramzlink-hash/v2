/**
 * js/telegram.js
 *
 * Responsibility:
 *   Single, authoritative gateway to the Telegram WebApp SDK.
 *   Every other module that needs the SDK must import from here —
 *   no other file may reference window.Telegram.WebApp directly.
 *
 * Exports:
 *   initTelegram()  — validates SDK presence, calls WebApp.ready()
 *   sendCategory()  — builds the JSON payload and calls WebApp.sendData(),
 *                     then closes the Mini App immediately
 *   triggerHaptic() — thin wrapper around HapticFeedback; centralises
 *                     all haptic calls so they can be toggled in one place
 *
 * Rules:
 *   - Never import UI modules here (no circular deps).
 *   - Never contain category data or rendering logic.
 *   - Throw a descriptive error if the SDK is missing so main.js can handle it.
 */

/** @returns {TelegramWebApp} */
function getWebAppOrNull() {
  return window.Telegram?.WebApp ?? null;
}

export function initTelegram() {
  const tg = getWebAppOrNull();
  if (!tg) {
    throw new Error(
      '[telegram.js] Telegram WebApp SDK not found. ' +
      'Open this app inside Telegram and ensure telegram-web-app.js is loaded first.'
    );
  }
  tg.ready();
  tg.expand();
}

export function sendCategory(tag) {
  if (!tag || typeof tag !== 'string') {
    throw new Error('[telegram.js] sendCategory() requires a non-empty string tag.');
  }

  const tg = getWebAppOrNull();
  const payload = { action: "GET_DEALS", tag }; // ✅ matches your contract
  const data = JSON.stringify(payload);

  if (!tg) {
    // ✅ allows local testing without Telegram
    console.log('[telegram.js] (Local mode) Would sendData:', data);
    return;
  }

  tg.sendData(data);
  tg.close();
}

export function triggerHaptic(type, style) {
  const tg = getWebAppOrNull();
  if (!tg?.HapticFeedback) return;

  const haptic = tg.HapticFeedback;

  switch (type) {
    case 'impact':
      haptic.impactOccurred(style ?? 'light'); // ✅ default light
      break;
    case 'notification':
      haptic.notificationOccurred(style ?? 'success');
      break;
    case 'selection_change':
      haptic.selectionChanged();
      break;
    default:
      console.warn(`[telegram.js] Unknown haptic type: "${type}"`);
  }
}