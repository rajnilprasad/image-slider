const input = document.querySelector('input[type="file"]');
const track = document.getElementById('track');
const thumbs = document.getElementById('thumbs');
const prev = document.getElementById('prev');
const next = document.getElementById('next');

let idx = 0;
let images = [];

function render() {
  track.innerHTML = '';
  thumbs.innerHTML = '';

  if (!images.length) {
    track.innerHTML = '<div class="slide empty">Upload images to start</div>';
    thumbs.style.display = 'none';
    prev.disabled = next.disabled = true;
    return;
  }

  thumbs.style.display = 'flex';
  prev.disabled = next.disabled = false;

  images.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.innerHTML = '<img src="' + src + '" alt="slide ' + (i + 1) + '">';
    track.append(slide);

    const thumb = document.createElement('div');
    thumb.className = 'thumb' + (i === idx ? ' active' : '');
    thumb.innerHTML = '<img src="' + src + '" alt="thumb ' + (i + 1) + '">';
    thumb.onclick = () => { idx = i; update(); };
    thumbs.append(thumb);
  });

  update();
}

function update() {
  if (!images.length) return;
  idx = (idx + images.length) % images.length;
  track.style.transform = 'translateX(-' + (idx * 100) + '%)';
  [...thumbs.children].forEach((t, i) => t.classList.toggle('active', i === idx));
}

prev.onclick = () => { idx--; update(); };
next.onclick = () => { idx++; update(); };

input.addEventListener('change', (e) => {
  const files = [...e.target.files].filter(f => f.type.startsWith('image/'));
  if (!files.length) return;
  Promise.all(files.map(f => new Promise(res => {
    const reader = new FileReader();
    reader.onload = () => res(reader.result);
    reader.readAsDataURL(f);
  }))).then(urls => {
    images = urls;
    idx = 0;
    render();
  });
});

render();

