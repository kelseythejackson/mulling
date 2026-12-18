import { beforeEach } from 'vitest';

// happy-dom (from v18) has checkVisibility(), which Mulling uses to keep a hidden loader quiet, but two browser
// behaviors it relies on are missing. Add them back so these tests see what a browser would.

// 1. Browsers hide `[hidden]` elements with a built-in style rule, which checkVisibility() reads. Re-added before each
//    test, since some tests clear <head>.
beforeEach(() => {
  if (document.getElementById('browser-defaults')) return;
  const style = document.createElement('style');
  style.id = 'browser-defaults';
  style.textContent = '[hidden] { display: none }';
  document.head.appendChild(style);
});

// 2. In a browser, an element inside a shadow root is hidden when its host is. happy-dom stops at the shadow root.
const ownCheck = Element.prototype.checkVisibility;
Element.prototype.checkVisibility = function (this: Element, options?: CheckVisibilityOptions) {
  for (let el: Element | undefined = this; el; el = (el.getRootNode() as ShadowRoot).host) {
    if (!ownCheck.call(el, options)) return false;
  }
  return true;
};
