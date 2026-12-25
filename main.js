const root = document.documentElement;
const toggle = document.querySelector('#theme');
function updateTheme() {
  const next = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
  toggle.querySelector('span').textContent = next;
  toggle.setAttribute('aria-label', 'Switch to ' + next.toLowerCase());
}
toggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  updateTheme();
});
updateTheme();
toggle.hidden = false;

const dialog = document.querySelector('dialog');
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-figure]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const img = dialog.querySelector('img');
      img.src = link.href;
      img.alt = link.dataset.alt || link.querySelector('img')?.alt || link.textContent.trim();
      dialog.querySelector('#caption').textContent = link.dataset.figure;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
}
