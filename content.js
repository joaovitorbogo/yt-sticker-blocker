// YT Sticker Blocker - content script
// Remove dynamically injected product sticker overlays

const SELECTORS = [
  '.ytOverlayProductStickerHost',
  'ytd-product-sticker-renderer',
  '[class*="productSticker"]',
  '[class*="product-sticker"]',
];

function removeStickers() {
  SELECTORS.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.remove();
    });
  });
}

// Run immediately
removeStickers();

// Watch for dynamically added elements (YouTube is a SPA)
const observer = new MutationObserver(() => {
  removeStickers();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
});
