const menu = document.querySelector('#menu');
const toggle = document.querySelector('[aria-controls="menu"]');
const compact = matchMedia('(max-width:1120px)');

function displayMenu(open = false) {
  toggle.hidden = !compact.matches;
  menu.hidden = compact.matches && !open;
  toggle.setAttribute('aria-expanded', String(!menu.hidden));
  toggle.querySelector('span').textContent = open ? '×' : '☰';
}
displayMenu();
compact.addEventListener('change', () => displayMenu());
toggle.addEventListener('click', () => displayMenu(menu.hidden));
menu.addEventListener('click', () => displayMenu());
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !menu.hidden) {
    displayMenu();
    toggle.focus();
  }
});

// Curvas de nível decorativas, sem dados geográficos.
const terrain = document.querySelector('.terrain');
for (let i = 0; terrain && i < 44; i++) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M -150 560 C 220 600 250 255 440 270 S 700 490 835 195 S 1010 200 1240 85');
  path.setAttribute('transform', 'translate(' + (i - 20) * 9 + ' ' + (i - 20) * 15 + ')');
  terrain.append(path);
}
