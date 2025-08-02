// ✅ 7 Realistic Supercar Images
const images = [
  "https://cdn.pixabay.com/photo/2022/06/07/16/22/drift-7248723_1280.jpg",
  "https://cdn.pixabay.com/photo/2018/08/30/17/20/drift-3642771_1280.jpg",
  "https://cdn.pixabay.com/photo/2018/07/26/03/00/drift-3562689_1280.jpg",
  "https://cdn.pixabay.com/photo/2015/11/16/00/58/bmw-1045051_1280.jpg",
  "https://cdn.pixabay.com/photo/2021/12/18/15/51/car-6879134_1280.jpg",
  "https://cdn.pixabay.com/photo/2020/02/04/08/00/drift-4817537_1280.jpg",
  "https://cdn.pixabay.com/photo/2015/11/16/00/58/bmw-1045050_1280.jpg"
];

let currentIndex = 0;

window.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("slider");

  function showImage(index) {
    slider.style.opacity = 0;
    setTimeout(() => {
      slider.src = images[index];
      slider.style.opacity = 1;
    }, 300);
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  }

  // ✅ Expose functions globally
  window.nextImage = nextImage;
  window.prevImage = prevImage;

  // ✅ Show first image immediately
  showImage(currentIndex);

  // ✅ Auto-slide
  setInterval(nextImage, 12000);
});
