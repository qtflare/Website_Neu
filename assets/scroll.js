// Smooth scrolling for links within the page (menu and "Back to top").
// Browsers ignore the CSS "scroll-behavior: smooth" when animations are
// switched off in the operating system, so the page does it itself.
const SCROLL_TIME = 800; // milliseconds

function scrollToSection(target, onArrival) {
  const start = window.scrollY;
  const startTime = performance.now();
  const stopEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let stopped = false;

  // Never fight against the visitor's own scrolling
  const stop = () => {
    stopped = true;
    stopEvents.forEach((name) => window.removeEventListener(name, stop));
  };
  stopEvents.forEach((name) => window.addEventListener(name, stop, { passive: true }));

  function step(now) {
    if (stopped) return;
    const progress = Math.min(Math.max((now - startTime) / SCROLL_TIME, 0), 1);
    const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (2 - 2 * progress) ** 3 / 2;
    // Measured on every step, because images may still load on the way
    const end = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: start + (end - start) * eased, behavior: 'instant' });
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      stop();
      onArrival();
    }
  }
  requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  const target = document.querySelector(link.getAttribute('href'));
  link.addEventListener('click', (event) => {
    // Leave "open in new tab" and similar clicks to the browser
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Setting the address last keeps the back button and keyboard navigation working
    scrollToSection(target, () => { window.location.hash = link.hash; });
  });
});
