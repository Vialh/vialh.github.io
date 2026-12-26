// Loaded in <head> so the saved theme applies before the page is drawn.
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('vialh-theme') === 'light' ? 'light' : 'dark'; } catch {}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#theme');
  function label() {
    const dark = root.dataset.theme === 'dark';
    button.textContent = dark ? '☀' : '☾';
    button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
  }
  label();
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    label();
    try { localStorage.setItem('vialh-theme', root.dataset.theme); } catch {}
  });
});
