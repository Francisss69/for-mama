// Play music automatically on interaction (for mobile browsers)
document.body.addEventListener('click', () => {
  const music = document.getElementById('bgMusic');
  music.play().catch(() => {});
}, { once: true });

// Heart rain generator
document.getElementById('heartBtn').addEventListener('click', () => {
  const heartRain = document.getElementById('heartRain');
  const forgiveSection = document.getElementById('forgiveSection');
  heartRain.innerHTML = '';

  for (let i = 0; i < 40; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerText = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heartRain.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }

  setTimeout(() => forgiveSection.classList.remove('hidden'), 1000);
});

// “Yes” button
document.getElementById('yesBtn').addEventListener('click', () => {
  document.getElementById('forgiveSection').classList.add('hidden');
  document.getElementById('finalMessage').classList.remove('hidden');
});

// “No” button – playful logic
document.getElementById('noBtn').addEventListener('mouseover', (e) => {
  const btn = e.target;
  btn.style.position = 'absolute';
  btn.style.top = Math.random() * 80 + 'vh';
  btn.style.left = Math.random() * 80 + 'vw';
});
