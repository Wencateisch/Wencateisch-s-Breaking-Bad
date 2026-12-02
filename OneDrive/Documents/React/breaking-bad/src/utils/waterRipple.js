// Water-drop ripple for every interactive surface.
//
// A ripple is injected at the pointer's position and expands to the farthest
// corner of the element, so the wave always floods the whole surface. Mouse
// hover starts one where the cursor enters; touch starts one under the finger.

const SURFACE_SELECTOR = '.character-card, button, .search__field, .app-icon';
const RIPPLE_CLASS = 'water-ripple';
const MIN_INTERVAL = 160;

const lastRipple = new WeakMap();

const shouldEmit = (surface) => {
  const now = performance.now();
  const previous = lastRipple.get(surface) || 0;
  if (now - previous < MIN_INTERVAL) return false;
  lastRipple.set(surface, now);
  return true;
};

const spawnRipple = (surface, clientX, clientY) => {
  if (!surface || !shouldEmit(surface)) return;

  const rect = surface.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
  const y = Math.min(Math.max(clientY - rect.top, 0), rect.height);

  // Reach the furthest corner from the drop point.
  const radius = Math.hypot(
    Math.max(x, rect.width - x),
    Math.max(y, rect.height - y)
  );

  const ripple = document.createElement('span');
  ripple.className = RIPPLE_CLASS;
  ripple.setAttribute('aria-hidden', 'true');
  ripple.style.setProperty('--ripple-x', `${x}px`);
  ripple.style.setProperty('--ripple-y', `${y}px`);
  ripple.style.setProperty('--ripple-size', `${radius * 2 + 4}px`);

  surface.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove(), {
    once: true,
  });
};

const surfaceFrom = (target) => {
  if (!(target instanceof Element)) return null;
  return target.closest(SURFACE_SELECTOR);
};

export const enableWaterRipple = () => {
  if (typeof window === 'undefined') return () => {};
  if (window.__bbWaterRippleEnabled) return () => {};
  window.__bbWaterRippleEnabled = true;

  const onPointerOver = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const surface = surfaceFrom(event.target);
    if (!surface) return;
    if (event.relatedTarget && surface.contains(event.relatedTarget)) return;
    spawnRipple(surface, event.clientX, event.clientY);
  };

  const onPointerDown = (event) => {
    const surface = surfaceFrom(event.target);
    if (!surface) return;
    spawnRipple(surface, event.clientX, event.clientY);
  };

  const onClick = (event) => {
    // Keyboard activation reports detail 0; mouse/touch clicks are covered by
    // the hover and pointerdown handlers.
    if (event.detail !== 0) return;
    const surface = surfaceFrom(event.target);
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    spawnRipple(surface, rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  const onFocusIn = (event) => {
    const surface = surfaceFrom(event.target);
    if (!surface || !surface.matches('.search__field')) return;
    if (!event.target.matches(':focus-visible')) return;
    const rect = surface.getBoundingClientRect();
    spawnRipple(surface, rect.left + rect.width / 2, rect.top + rect.height / 2);
  };

  document.addEventListener('pointerover', onPointerOver);
  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('click', onClick);
  document.addEventListener('focusin', onFocusIn);

  return () => {
    document.removeEventListener('pointerover', onPointerOver);
    document.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('click', onClick);
    document.removeEventListener('focusin', onFocusIn);
    window.__bbWaterRippleEnabled = false;
  };
};
