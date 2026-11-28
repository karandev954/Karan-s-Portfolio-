// js/script.js
// Two small features:
//   1. Open and close the menu on phones.
//   2. Tick sections off in the menu while you scroll, like a to-do list.

const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');


/* 1. PHONE MENU ------------------------------------------------ */

// Show or hide the menu, and tell screen readers which state it is in
function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

// Clicking the Menu button flips the state
toggle.addEventListener('click', () => {
  setMenu(!nav.classList.contains('is-open'));
});

// Close the menu after you pick a link
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

// Close the menu with the Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});


/* 2. TICK SECTIONS OFF AS YOU SCROLL --------------------------- */

// Every menu link, and the section it points to (same order)
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links.map((link) => document.querySelector(link.getAttribute('href')));

// Sections above the current one are "done", the current one is highlighted
function markCurrent(index) {
  links.forEach((link, i) => {
    link.classList.toggle('is-done', i < index);
    link.classList.toggle('is-current', i === index);

    if (i === index) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

// The last section is short, so it may never reach the middle of the screen.
// At the very bottom of the page we treat it as the current one.
function atPageBottom() {
  return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
}

// A section counts as "current" while it crosses a thin line near the middle of the screen
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      markCurrent(atPageBottom() ? sections.length - 1 : sections.indexOf(entry.target));
    });
  },
  { rootMargin: '-45% 0px -54% 0px' }
);

sections.forEach((section) => observer.observe(section));

window.addEventListener(
  'scroll',
  () => {
    if (atPageBottom()) markCurrent(sections.length - 1);
  },
  { passive: true }
);
