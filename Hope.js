const track = document.getElementById('ticker-bg');

const images = [
  'Pics/meme1.png',
  'Pics/meme2.png',
  'Pics/meme3.png',
  'Pics/meme4.png',
  'Pics/meme5.png',
  'Pics/meme6.png',
  'Pics/meme7.png',
];

for (let r = 0; r < 3; r++) {
  const row = document.createElement('div');
  row.className = `ticker-row row${r + 1}`;

  [...images, ...images].forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    row.appendChild(img);
  });

  track.appendChild(row);
}