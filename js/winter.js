// ================================================================
//  WINTER THEME (v10.27) — runtime companion to css/winter.css
//
//  Purely cosmetic and fully optional: it only toggles two classes on
//  <html>. It reads nothing from the app, writes nothing to storage and
//  never throws into the app (everything is guarded).
//
//   .winter-paused  stop the snow while the app is hidden / deactivated,
//                   so no animation work is scheduled in the background.
//   .winter-lite    two snow layers and a still glow on weak devices
//                   (<= 2 GB RAM, <= 2 CPU cores, or data-saver on).
// ================================================================
(function () {
    'use strict';
    try {
        var root = document.documentElement;
        if (!root.classList.contains('winter')) return; // theme switched off

        // 1. Pause while hidden (page visibility) or deactivated (Telegram Bot API 8.0+).
        var setPaused = function (paused) { root.classList.toggle('winter-paused', !!paused); };
        setPaused(document.visibilityState === 'hidden');
        document.addEventListener('visibilitychange', function () { setPaused(document.visibilityState === 'hidden'); });
        var wa = window.Telegram && window.Telegram.WebApp;
        if (wa && typeof wa.onEvent === 'function') {
            wa.onEvent('deactivated', function () { setPaused(true); });
            wa.onEvent('activated',   function () { setPaused(document.visibilityState === 'hidden'); });
        }

        // 2. Lite mode for weak devices. Missing APIs (Safari/iOS) simply mean "full".
        var mem = navigator.deviceMemory, cores = navigator.hardwareConcurrency;
        var conn = navigator.connection || {};
        if ((mem && mem <= 2) || (cores && cores <= 2) || conn.saveData === true) root.classList.add('winter-lite');
    } catch (e) { /* decoration only: ignore */ }
})();
