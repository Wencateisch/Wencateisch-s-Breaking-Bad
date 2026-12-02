// Horizontal swipe navigation between the app's two sections.
//
// Touch-only: the gesture must clearly dominate the vertical axis, so normal
// scrolling is untouched. Swipes that start on a control, an open sheet, or a
// horizontally scrolling strip are ignored, and the click that would otherwise
// fire at the end of a swipe is suppressed.

const MIN_DISTANCE = 64;
const DOMINANCE = 1.6;
const MAX_DURATION = 900;
const SUPPRESS_CLICK_MS = 450;

const IGNORE_SELECTOR = [
  'input',
  'textarea',
  'select',
  '[contenteditable="true"]',
  '.sheet',
  '.player-sheet',
  '.season-tabs',
  '.segmented',
].join(', ');

export const enableSectionSwipe = (onSwipe) => {
  if (typeof window === 'undefined' || typeof onSwipe !== 'function') {
    return () => {};
  }

  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let tracking = false;
  let suppressClickUntil = 0;

  const onTouchStart = (event) => {
    tracking = false;
    if (event.touches.length !== 1) return;

    const target = event.target;
    if (!(target instanceof Element) || target.closest(IGNORE_SELECTOR)) return;

    const touch = event.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    startTime = performance.now();
    tracking = true;
  };

  const onTouchMove = (event) => {
    if (!tracking || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = Math.abs(touch.clientX - startX);
    const dy = Math.abs(touch.clientY - startY);
    // The page is scrolling vertically; hand the gesture back to the browser.
    if (dy > dx * DOMINANCE) tracking = false;
  };

  const onTouchEnd = (event) => {
    if (!tracking) return;
    tracking = false;
    if (event.changedTouches.length !== 1) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX < MIN_DISTANCE) return;
    if (absX <= absY * DOMINANCE) return;
    if (performance.now() - startTime > MAX_DURATION) return;

    suppressClickUntil = performance.now() + SUPPRESS_CLICK_MS;
    onSwipe(dx < 0 ? 'left' : 'right');
  };

  const onTouchCancel = () => {
    tracking = false;
  };

  const onClick = (event) => {
    if (performance.now() >= suppressClickUntil) return;
    event.stopPropagation();
    event.preventDefault();
  };

  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: true });
  document.addEventListener('touchend', onTouchEnd, { passive: true });
  document.addEventListener('touchcancel', onTouchCancel, { passive: true });
  window.addEventListener('click', onClick, true);

  return () => {
    document.removeEventListener('touchstart', onTouchStart);
    document.removeEventListener('touchmove', onTouchMove);
    document.removeEventListener('touchend', onTouchEnd);
    document.removeEventListener('touchcancel', onTouchCancel);
    window.removeEventListener('click', onClick, true);
  };
};
