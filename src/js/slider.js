const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".dot");
let currentIndex = 0;
const totalSlides = slider.children.length;

function showSlide(index) {
  slider.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle("bg-darkRed", i === index);
    dot.classList.toggle("bg-lightBrownTextColor", i !== index);
  });
}

// دعم السحب
let startX = 0;
let isDragging = false;

slider.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
slider.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
});

slider.addEventListener("touchend", (e) =>
  handleSwipe(e.changedTouches[0].clientX)
);
slider.addEventListener("mouseup", (e) => {
  if (isDragging) handleSwipe(e.clientX);
  isDragging = false;
});
slider.addEventListener("mouseleave", () => (isDragging = false));

function handleSwipe(endX) {
  const diff = endX - startX;
  const threshold = 50;

  if (diff > threshold && currentIndex > 0) currentIndex--;
  else if (diff < -threshold && currentIndex < totalSlides - 1) currentIndex++;

  showSlide(currentIndex);
}

// النقاط عند الضغط
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    showSlide(currentIndex);
  });
});

showSlide(currentIndex);
