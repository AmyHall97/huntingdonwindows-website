// Page 2 – guide-price cards.
// Every "Book My Call" button is a plain #calendar anchor (smooth scroll via CSS).
// The calendar section is ALWAYS visible – this script never hides or reveals it.

const label = document.getElementById('selected-tier');

document.querySelectorAll('.tier').forEach((card) => {
  const btn = card.querySelector('a[href="#calendar"]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const tier = card.dataset.tier || '';
    try { sessionStorage.setItem('selectedTier', tier); } catch (e) { /* storage unavailable */ }
    if (label && tier) {
      label.textContent = 'You picked: ' + tier;
      label.classList.add('is-set');
    }
    // TODO: pass selected tier into the GHL calendar embed (e.g. a hidden/custom
    // field on the booking form) once the field is set up in GoHighLevel.
  });
});
