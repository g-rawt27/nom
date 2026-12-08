const track = document.getElementById('serviceTrack');
const cards = [...document.querySelectorAll('.service-card')];
const progress = document.getElementById('progress');
const slideCount = document.getElementById('slideCount');
const modal = document.getElementById('serviceModal');
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
function updateCarousel() {
  const max = track.scrollWidth - track.clientWidth;
  const pct = max > 0 ? (track.scrollLeft / max) * 75 + 25 : 100;
  progress.style.width = `${pct}%`;
  const active = Math.min(4, Math.max(1, Math.round(track.scrollLeft / (cards[0].offsetWidth + 16)) + 1));
  slideCount.textContent = `${String(active).padStart(2, '0')} — 04`;
}
document.querySelector('.carousel-btn.next').addEventListener('click', () => track.scrollBy({ left: cards[0].offsetWidth + 16, behavior: 'smooth' }));
document.querySelector('.carousel-btn.prev').addEventListener('click', () => track.scrollBy({ left: -(cards[0].offsetWidth + 16), behavior: 'smooth' }));
track.addEventListener('scroll', updateCarousel);
cards.forEach(card => card.addEventListener('click', () => {
  document.getElementById('modalTitle').textContent = card.dataset.title;
  document.getElementById('modalDesc').textContent = card.dataset.desc;
  document.getElementById('modalIcon').textContent = card.dataset.icon;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
}));
document.querySelector('.modal-close').addEventListener('click', closeModal);
document.querySelector('.modal-backdrop').addEventListener('click', closeModal);
document.getElementById('modalOrder').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
document.querySelector('.menu-toggle').addEventListener('click', () => document.querySelector('.nav').classList.toggle('show'));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.querySelector('.nav').classList.remove('show')));
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();
  const text = `Assalomu alaykum! Usta Kvadrat saytiga murojaat.%0AIsm: ${encodeURIComponent(name)}%0ATelefon: ${encodeURIComponent(phone)}%0AXizmat: ${encodeURIComponent(service)}%0AMa'lumot: ${encodeURIComponent(message)}`;
  // Telegram username'ni o'zingiznikiga almashtiring.
  window.open(`https://t.me/your_username?text=${text}`, '_blank');
});
updateCarousel();