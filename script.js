/* ---------- Data for "Why Choose Aberdeen" cards (edit here) ---------- */
const whyCards = Array.from({ length: 6 }, () => ({
  img: 'images/card.jpg',
  title: 'UK Degree in India',
  text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's ."
}));

document.addEventListener('DOMContentLoaded', () => {
  /* Render cards */
  document.getElementById('why-grid').innerHTML = whyCards.map(c => `
    <article class="card card-light">
      <img src="${c.img}" alt="" width="286" height="152" loading="lazy">
      <div class="card-body"><h3>${c.title}</h3><p>${c.text}</p></div>
    </article>`).join('');

  /* Mobile nav */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  /* Hero slider */
  const slides = [...document.querySelectorAll('.slide')];
  const dotsBox = document.querySelector('.dots');
  let index = 0, timer;
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot'; d.setAttribute('aria-label', `Go to slide ${i + 1}`);
    d.addEventListener('click', () => { go(i); restart(); });
    dotsBox.appendChild(d);
  });
  const dots = [...dotsBox.children];
  function go(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('is-active', n === index));
    dots.forEach((d, n) => d.classList.toggle('is-active', n === index));
  }
  const restart = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 5000); };
  document.querySelector('.prev').addEventListener('click', () => { go(index - 1); restart(); });
  document.querySelector('.next').addEventListener('click', () => { go(index + 1); restart(); });
  go(0); restart();

  /* Click-to-load YouTube (keeps page fast) */
  const video = document.querySelector('.video');
  video.querySelector('.play').addEventListener('click', () => {
    const id = video.dataset.videoId;
    video.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" title="Campus video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  });
});
