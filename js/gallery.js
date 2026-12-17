// ЛР №7, завдання 1. Галерея зображень з модальним вікном basicLightbox.
// Умова: у JS-файлі масив images; розмітку елементів створити в JS і додати
// всередину ul.gallery; на ul.gallery використати делегування кліку; при кліку
// відкривати модальне вікно бібліотеки basicLightbox зі збільшеним зображенням.
const images = [
  { preview: 'images/sunrise-small.jpg', original: 'images/sunrise-large.jpg', description: 'Схід сонця над пагорбами' },
  { preview: 'images/ocean-small.jpg', original: 'images/ocean-large.jpg', description: 'Глибокий океан на світанку' },
  { preview: 'images/forest-small.jpg', original: 'images/forest-large.jpg', description: 'Зелений ліс у тумані' },
  { preview: 'images/berry-small.jpg', original: 'images/berry-large.jpg', description: 'Ягідний захід сонця' },
  { preview: 'images/desert-small.jpg', original: 'images/desert-large.jpg', description: 'Піщані дюни пустелі' },
  { preview: 'images/night-small.jpg', original: 'images/night-large.jpg', description: 'Нічне небо над горами' },
  { preview: 'images/mint-small.jpg', original: 'images/mint-large.jpg', description: 'М’ятна лагуна' },
  { preview: 'images/sunset-small.jpg', original: 'images/sunset-large.jpg', description: 'Червоний захід над долиною' },
  { preview: 'images/aurora-small.jpg', original: 'images/aurora-large.jpg', description: 'Північне сяйво' },
];

const gallery = document.querySelector('.gallery');

// розмітка всіх елементів галереї одним рядком
const markup = images
  .map(
    ({ preview, original, description }) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${original}">
      <img class="gallery-image" src="${preview}" data-source="${original}" alt="${description}">
      <div class="gallery-caption">${description}</div>
    </a>
  </li>`
  )
  .join('');

gallery.innerHTML = markup;

// делегування: один слухач на ul.gallery
gallery.addEventListener('click', (event) => {
  event.preventDefault();                        // не переходити за посиланням

  if (event.target.nodeName !== 'IMG') {         // клік між елементами — нічого
    return;
  }

  const source = event.target.dataset.source;
  console.log(source);

  const instance = basicLightbox.create(`
    <img src="${source}" alt="${event.target.alt}" width="800" height="533">
    <p style="color:#fff;text-align:center;margin:8px 0 0">${event.target.alt}</p>
  `);
  instance.show();
});
