// =========================================
// 1. PHOTO LIGHTBOX: click a gallery photo to see it big, click again to close
// =========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.gallery img').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('open');
  });
});
lightbox.addEventListener('click', () => lightbox.classList.remove('open'));

// =========================================
// 2. CONTACT FORM: shows a thank-you message
// (doesn't send email yet; we'll hook that up later)
// =========================================
const form = document.getElementById('contact-form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stops the page from reloading
  const name = document.getElementById('name').value;
  document.getElementById('form-message').textContent =
    `Thanks, ${name}! Your message was received.`;
  form.reset();
});

// =========================================
// 3. SMOOTH SCROLLING: one section per mouse scroll
// =========================================
const SCROLL_SPEED = 900; // milliseconds per move: bigger = slower and smoother
const header = document.querySelector('.site-header');
const stops = [document.querySelector('.hero'), ...document.querySelectorAll('.section')];
let isScrolling = false;

// Where the page should stop for a section (just under the header)
function stopPosition(el) {
  return el.offsetTop - header.offsetHeight;
}

// Which section we're on right now
function currentIndex() {
  let index = 0;
  stops.forEach((el, i) => {
    if (stopPosition(el) <= window.scrollY + 5) index = i;
  });
  return index;
}

// Glide to a spot: starts slow, speeds up, then slows down
function glideTo(targetY) {
  isScrolling = true;
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / SCROLL_SPEED, 1);
    const ease = progress < 0.5
      ? 4 * progress ** 3
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    window.scrollTo({ top: startY + distance * ease, behavior: 'instant' });

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      setTimeout(() => { isScrolling = false; }, 200); // short pause before the next move
    }
  }
  requestAnimationFrame(step);
}

// Mouse wheel: move one section up or down
window.addEventListener('wheel', (event) => {
  event.preventDefault();
  if (isScrolling) return;
  const i = currentIndex();
  const next = event.deltaY > 0
    ? Math.min(i + 1, stops.length - 1)
    : Math.max(i - 1, 0);
  if (next !== i) glideTo(stopPosition(stops[next]));
}, { passive: false });

// Nav links and the Book a Tour button glide too
document.querySelectorAll('nav a, .cta-btn').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return; // if the section doesn't exist, do nothing instead of breaking
    event.preventDefault();
    glideTo(stopPosition(target));
  });
});

// =========================================
// 4. HOURS: highlight today's row in the hours table
// =========================================
const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, and so on
const todayRow = document.querySelector(`.hours-table tr[data-day="${today}"]`);
if (todayRow) todayRow.classList.add('today');