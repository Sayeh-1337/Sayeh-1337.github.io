const menu = document.querySelector('header button');
const nav = document.querySelector('nav');
const narrow = matchMedia('(max-width: 1020px)');

function setMenu(open) {
  menu.hidden = !narrow.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = narrow.matches && !open;
}

menu.addEventListener('click', () => {
  setMenu(nav.hidden);
  if (!nav.hidden) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && narrow.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
narrow.addEventListener('change', () => setMenu(false));
document.documentElement.classList.add('js');
setMenu(false);
