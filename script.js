const revealButton = document.getElementById('revealButton');
const revealText = document.getElementById('revealText');
revealButton?.addEventListener('click', () => {
  const isOpen = revealButton.getAttribute('aria-expanded') === 'true';
  revealButton.setAttribute('aria-expanded', String(!isOpen));
  revealText.hidden = isOpen;
  revealButton.innerHTML = isOpen ? 'Ok, dove vuoi arrivare? <span>↓</span>' : 'Ah, ecco. Continua <span>↓</span>';
});
