/* Shared by every page: menu, light/dark switch, logo link, footer year */
{
const $ = id => document.getElementById(id);
const root = document.documentElement;
const menu = $('menu'), nav = $('nav'), tb = $('theme');
const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); };
menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });

// The logo always goes to the home page; on the home page it scrolls back to the top
document.querySelector('.brand').addEventListener('click', e => {
  if (!document.getElementById('home')) return;
  e.preventDefault(); closeMenu();
  history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

// Light/dark: light by default; a visitor's choice is saved and shared by every page
let saved = null; try { saved = localStorage.getItem('fcc-theme'); } catch (e) {}
const setMode = m => {
  root.setAttribute('data-mode', m);
  tb.setAttribute('aria-label', m === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  tb.setAttribute('aria-pressed', m === 'dark');
};
tb.addEventListener('click', () => {
  const m = root.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
  saved = m; try { localStorage.setItem('fcc-theme', m); } catch (e) {}
  setMode(m);
});
addEventListener('storage', e => { if (e.key === 'fcc-theme' && (e.newValue === 'dark' || e.newValue === 'light')) { saved = e.newValue; setMode(saved); } });
setMode(root.getAttribute('data-mode') || 'light');

const yr = $('yr'); if (yr) yr.textContent = new Date().getFullYear();
}
