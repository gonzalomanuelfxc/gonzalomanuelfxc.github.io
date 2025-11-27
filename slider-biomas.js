document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector('.carousel-track');
  const prev = document.querySelector('.prev');
  const next = document.querySelector('.next');
  const container = document.querySelector('.carousel-container');

  function getCards() {
    return Array.from(track.querySelectorAll('.card'));
  }

  let index = 0;
  let visibleCount = 3;
  let cardWidth = 0;
  let gap = 30;

  function recalc() {
    const cards = getCards();
    if (!cards.length) return;

    cardWidth = Math.round(cards[0].getBoundingClientRect().width + gap);

    const containerWidth = container.getBoundingClientRect().width;
    visibleCount = Math.max(1, Math.floor((containerWidth + gap) / cardWidth));

    if (index > cards.length - visibleCount) {
      index = Math.max(0, cards.length - visibleCount);
    }

    updateTrack();
  }

  function updateTrack() {
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  next.addEventListener('click', () => {
    const cards = getCards();
    if (!cards.length) return;
    index++;
    if (index > cards.length - visibleCount) index = 0;
    updateTrack();
  }); 

  prev.addEventListener('click', () => {
    const cards = getCards();
    if (!cards.length) return;
    index--;
    if (index < 0) index = Math.max(0, cards.length - visibleCount);
    updateTrack();
  });

  window.addEventListener('resize', () => {
    clearTimeout(window._carouselResize);
    window._carouselResize = setTimeout(recalc, 120);
  });

  recalc();
});


