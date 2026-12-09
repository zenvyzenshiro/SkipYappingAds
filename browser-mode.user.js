// ==UserScript==
// @name         SkipYappingAds — Browser Mode
// @namespace    https://github.com/zenvyzenshiro/SkipYappingAds
// @version      1.0.0
// @description  Continue through exe.io's normal flow after the provider enables each button.
// @match        https://exe.io/*
// @match        https://exeygo.com/*
// @grant        none
// @noframes
// ==/UserScript==
(() => {
  'use strict';
  const labels = new Set(['Continue', 'Go to your link']);
  const attempted = new WeakMap();
  function advance() {
    const button = document.querySelector('button#submit-button');
    if (!button || button.disabled || !button.getClientRects().length) return;
    const label = button.textContent.trim();
    if (!labels.has(label) || attempted.get(button) === label) return;
    attempted.set(button, label);
    button.click();
  }
  new MutationObserver(advance).observe(document.body, { subtree: true, attributes: true, childList: true, characterData: true });
  advance();
})();