const images = [
  "file:///C:/Users/geils/Downloads/11.jpg",
  "file:///C:/Users/geils/Downloads/13.jpg",
  "file:///C:/Users/geils/Downloads/10.jpg",
    "file:///C:/Users/geils/Downloads/17.jpg",
      "file:///C:/Users/geils/Downloads/5.jpg",
];

const slideshow = document.getElementById("slideshow");
const playBtn = document.getElementById("playBtn");
const sweetMessage = document.getElementById("sweetMessage");
const heartsContainer = document.getElementById("hearts");

let index = 0;
let playing = false;
let interval;
let heartInterval;

function startSlideshow() {
  if (playing) return;
  playing = true;

  // Show message
  sweetMessage.classList.remove("hidden");
  setTimeout(() => sweetMessage.classList.add("show"), 100);

  playBtn.textContent = "Playing...";

  // Start image slideshow
  interval = setInterval(() => {
    index = (index + 1) % images.length;
    slideshow.style.opacity = 0;
    setTimeout(() => {
      slideshow.src = images[index];
      slideshow.style.opacity = 1;
    }, 500);
  }, 4000);

  // Start cute hearts animation
  heartInterval = setInterval(createHeart, 800);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💙"; 
  heart.style.left = Math.random() * 90 + "%";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2000); // match animation time
}

playBtn.addEventListener("click", startSlideshow);
