'use strict';
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
function closeMenu() { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; nav.classList.toggle('is-open', open); menuToggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') { closeMenu(); menuToggle.focus(); } });
window.matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
const filters = [...document.querySelectorAll('[data-filter]')];
const figures = [...document.querySelectorAll('[data-category]')];
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  let count = 0;
  figures.forEach(figure => { figure.hidden = button.dataset.filter !== 'all' && figure.dataset.category !== button.dataset.filter; if (!figure.hidden) count++; });
  document.querySelector('#gallery-count').textContent = `${count} ${count === 1 ? 'imagem exibida' : 'imagens exibidas'}`;
}));
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
let lastTrigger;
document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => {
  lastTrigger = button;
  lightboxImage.src = button.dataset.full;
  document.querySelector('#lightbox-title').textContent = button.dataset.title;
  document.querySelector('#lightbox-kind').textContent = button.dataset.kind;
  lightboxImage.alt = button.querySelector('img').alt;
  lightboxImage.classList.toggle('pixel', button.querySelector('img').classList.contains('pixel'));
  document.querySelector('#lightbox-caption').textContent = button.dataset.caption;
  lightbox.showModal(); document.body.classList.add('modal-open');
}));
document.querySelector('#close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { const r = lightbox.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) lightbox.close(); });
lightbox.addEventListener('close', () => { document.body.classList.remove('modal-open'); lastTrigger?.focus(); lightboxImage.removeAttribute('src'); });
