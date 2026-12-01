const screens = [...document.querySelectorAll('.screen')];
const dots = [...document.querySelectorAll('.progress-dot')];
const celebration = document.getElementById('celebration');
const photos = [
  { src: 'assets/photos/IMG_0242.jpeg', caption: 'A little mirror selfie together' },
  { src: 'assets/photos/IMG_0165.jpeg', caption: 'Us, making another memory' },
  { src: 'assets/photos/IMG_1714.jpeg', caption: 'A throwback to the two of us' },
  { src: 'assets/photos/7ED4AB20-60C1-4F65-867C-41BBDFBC4EBD.jpeg', caption: 'A silly stop on an ordinary day' },
  { src: 'assets/photos/IMG_0864.jpeg', caption: 'One more favorite selfie' },
  { src: 'assets/photos/IMG_0613.jpeg', caption: 'A little sunshine by the sea' }
];
let currentPhoto = 0;
let themeIndex = 0;
const themes = ['', 'ocean', 'sunset', 'lavender'];

function showScreen(index) {
  screens.forEach((screen, i) => screen.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  document.getElementById('card').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function celebrate(count = 70) {
  const colors = ['#ff7990', '#ffd166', '#75c9b7', '#a58be7', '#ff9f68', '#74bce8'];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.setProperty('--x', `${Math.random() * 100}vw`);
    piece.style.setProperty('--size', `${5 + Math.random() * 7}px`);
    piece.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty('--duration', `${2.2 + Math.random() * 2.2}s`);
    piece.style.setProperty('--delay', `${Math.random() * 0.8}s`);
    piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    piece.style.setProperty('--spin', `${Math.random() * 900 - 450}deg`);
    celebration.append(piece);
    setTimeout(() => piece.remove(), 5600);
  }
}

function renderPhotos() {
  const grid = document.getElementById('photo-grid');
  photos.forEach((photo, index) => {
    const button = document.createElement('button');
    button.className = 'photo-card';
    button.style.animationDelay = `${index * 90}ms`;
    button.setAttribute('aria-label', `View photo ${index + 1}: ${photo.caption}`);
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.caption;
    image.loading = 'lazy';
    button.append(image);
    button.addEventListener('click', () => openPhoto(index));
    grid.append(button);
  });
}

const lightbox = document.getElementById('lightbox');
function openPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  document.getElementById('lightbox-image').src = photo.src;
  document.getElementById('lightbox-caption').textContent = `${currentPhoto + 1} of ${photos.length} · ${photo.caption}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.getElementById('lightbox-close').focus();
}
function closePhoto() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

renderPhotos();

document.getElementById('candle-button').addEventListener('click', (event) => {
  const candle = event.currentTarget;
  candle.classList.toggle('blown');
  candle.classList.add('dancing');
  setTimeout(() => candle.classList.remove('dancing'), 650);
  document.getElementById('wish-hint').textContent = candle.classList.contains('blown')
    ? 'Wish made! Tap the candle to light it again ✨'
    : 'The birthday magic is back ✨';
  if (candle.classList.contains('blown')) celebrate(22);
});

document.getElementById('wish-button').addEventListener('click', () => {
  showScreen(1);
  celebrate(45);
});

document.getElementById('gift-button').addEventListener('click', (event) => {
  const gift = event.currentTarget;
  if (gift.classList.contains('opening')) return;
  gift.classList.add('opening');
  setTimeout(() => {
    showScreen(2);
    celebrate(100);
  }, 430);
});

document.getElementById('memory-button').addEventListener('click', () => showScreen(3));
document.getElementById('restart-button').addEventListener('click', () => showScreen(0));
document.getElementById('palette-button').addEventListener('click', () => {
  themeIndex = (themeIndex + 1) % themes.length;
  if (themes[themeIndex]) document.body.dataset.theme = themes[themeIndex];
  else delete document.body.dataset.theme;
});

document.getElementById('lightbox-close').addEventListener('click', closePhoto);
document.getElementById('photo-previous').addEventListener('click', () => openPhoto(currentPhoto - 1));
document.getElementById('photo-next').addEventListener('click', () => openPhoto(currentPhoto + 1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closePhoto();
  if (event.key === 'ArrowLeft') openPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') openPhoto(currentPhoto + 1);
});

document.getElementById('card').addEventListener('pointerdown', (event) => {
  if (event.target.closest('button')) return;
  const heart = document.createElement('span');
  heart.className = 'heart-pop';
  heart.textContent = ['♥', '♡', '✦'][Math.floor(Math.random() * 3)];
  heart.style.left = `${event.clientX}px`;
  heart.style.top = `${event.clientY}px`;
  heart.style.setProperty('--drift', `${Math.random() * 70 - 35}px`);
  document.body.append(heart);
  setTimeout(() => heart.remove(), 1050);
});
