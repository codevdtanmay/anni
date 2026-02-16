// SCROLL
document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("globalMusic");
  if (!music) return;

  const savedTime = localStorage.getItem("musicTime");
  const wasPlaying = localStorage.getItem("musicWasPlaying") === "true";

  if (savedTime) {
    music.currentTime = parseFloat(savedTime);
  }

  if (wasPlaying) {
    // resume immediately on first interaction
    document.body.addEventListener("click", () => {
      music.volume = 0.4;
      music.play().catch(() => {});
    }, { once: true });
  }
});
function scrollGallery() {
  document.querySelector('.gallery-section').scrollIntoView({ behavior: 'smooth' });
}

function goForever() {
  window.location.href = "forever.html";
}

// TYPEWRITER LETTER
const letter = `
Dear TUKU😘,

Three years ago, love slowly found its way into my life.
Not loudly. Not dramatically.
But gently… the way you always do.

You became my calm in chaos,
my laughter on hard days,
and my favorite place to exist.

I don’t know what the future looks like,
but I know who I want beside me.

I choose you.
Again. Always.

— Yours, forever ❤️
`;

let i = 0;
function typeWriter() {
  if (document.getElementById("typewriter") && i < letter.length) {
    document.getElementById("typewriter").innerHTML += letter.charAt(i);
    i++;
    setTimeout(typeWriter, 40);
  }
}

window.onload = typeWriter;

// FOREVER BUTTONS
function yesAnswer() {
  document.getElementById("finalMessage").style.display = "block";
}

function moveNo() {
  const btn = document.getElementById("noBtn");
  btn.style.position = "absolute";
  btn.style.top = Math.random() * 80 + "%";
  btn.style.left = Math.random() * 80 + "%";
}
// SLIDESHOW LOGIC
const slides = [
  "media/slide1.jpg",
  "media/slide2.jpg",
  "media/slide3.jpg",
  "media/slide4.jpg",
  "media/slide5.jpg",
  "media/slide6.jpg",
  "media/slide7.jpg",
  "media/slide8.jpg",
  "media/slide9.jpg",
  "media/slide10.jpg",
  "media/slide11.jpg",
  "media/slide12.jpg",
  "media/slide13.jpg",
];

let currentSlide = 0;
let canClick = true;
let touchStartX = 0;
let touchEndX = 0;
// START SLIDESHOW + MUSIC
function startSlideshow() {
  const slideshow = document.getElementById("slideshow");
  const music = document.getElementById("bgMusic");

  if (!slideshow) return;

  slideshow.style.display = "flex";

  if (music) {
    music.volume = 0.5;
    music.play().catch(() => {});
  }

  startSlideshowHearts();

  currentSlide = 0;
  showSlide();

  // 🔥 enable click + swipe
  enableSlideInteraction();
}
function handleSwipe() {
  const swipeDistance = touchStartX - touchEndX;

  if (Math.abs(swipeDistance) < 50) return; // ignore small swipes

  if (swipeDistance > 0) {
    // Swipe left → next
    nextSlide();
  } else {
    // Swipe right → previous
    prevSlide();
  }
}
function prevSlide() {
  clearTimeout(slideTimeout);
  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = 0;
  }

  showSlide();
}
let slideTimeout;

function showSlide() {
  const img = document.getElementById("slideImage");
  const bg = document.getElementById("slideshowBg");

  const currentImage = slides[currentSlide];

  // Set foreground image
  img.src = currentImage;
  img.style.display = "block";

  // Set SAME image as blurred background
  bg.style.backgroundImage = `url("${currentImage}")`;

  clearTimeout(slideTimeout);
  slideTimeout = setTimeout(() => {
    nextSlide();
  }, 4000);
}

function nextSlide() {
  clearTimeout(slideTimeout);
  currentSlide++;

  if (currentSlide < slides.length) {
    showSlide();
  } else {
    // End slideshow → ending screen
    setTimeout(() => {
      document.getElementById("slideshow").style.display = "none";
      startEnding();
    }, 400);
  }
}

// HEART BACKGROUND ANIMATION
const heartsContainer = document.querySelector(".hearts-container");

if (heartsContainer) {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 5 + Math.random() * 5 + "s";
    heart.style.opacity = Math.random();

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 10000);
  }, 300);
}
// SLIDESHOW HEARTS
function startSlideshowHearts() {
  const container = document.querySelector(".slideshow-hearts");

  if (!container) return;

  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    heart.style.opacity = Math.random();

    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 9000);
  }, 350);
}
function startSlideshow() {
  const slideshow = document.getElementById("slideshow");
  const music = document.getElementById("bgMusic");

  slideshow.style.display = "flex";

  if (music) {
    music.volume = 0.5;
    music.play().catch(() => {});
  }

  startSlideshowHearts(); // ❤️ start floating hearts

  currentSlide = 0;
  showSlide();
}
// ENDING TYPEWRITER TEXT
const endingText = `And this is only the beginning…
a lifetime of memories still waiting for us ❤️`;

let endIndex = 0;

function startEnding() {
  const endScreen = document.getElementById("endScreen");
  const endText = document.getElementById("endTypewriter");

  endScreen.style.display = "flex";
  endText.innerHTML = "";
  endIndex = 0;

  typeEnding();
}

function typeEnding() {
  const endText = document.getElementById("endTypewriter");

  if (endIndex < endingText.length) {
    endText.innerHTML += endingText.charAt(endIndex);
    endIndex++;
    setTimeout(typeEnding, 50);
  }
}
let startX = 0;

function enableSlideInteraction() {
  const img = document.getElementById("slideImage");

  if (!img) return;

  img.onpointerdown = (e) => {
    startX = e.clientX;
  };

  img.onpointerup = (e) => {
    const endX = e.clientX;
    const diff = startX - endX;

    // Swipe
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    } 
    // Click / Tap
    else {
      nextSlide();
    }
  };
}
const music = document.getElementById("globalMusic");

// Resume music across pages
if (music) {
  const savedTime = localStorage.getItem("musicTime");
  if (savedTime) {
    music.currentTime = parseFloat(savedTime);
  }

  // Save time continuously
  setInterval(() => {
    if (!music.paused) {
      localStorage.setItem("musicTime", music.currentTime);
    }
  }, 500);
}
function startMusic() {
  const music = document.getElementById("globalMusic");
  if (!music) return;

 music.volume = 0;
music.play().catch(() => {});

let fade = setInterval(() => {
  if (music.volume < 0.4) {
    music.volume += 0.02;
  } else {
    clearInterval(fade);
  }
}, 200);
}
function startExperience() {
  const music = document.getElementById("globalMusic");
  const overlay = document.getElementById("musicOverlay");

  if (music) {
    music.volume = 0;
    music.play().catch(() => {});
    
    // Smooth fade in
    let fade = setInterval(() => {
      if (music.volume < 0.4) {
        music.volume += 0.02;
      } else {
        clearInterval(fade);
      }
    }, 200);
  }

  if (overlay) {
    overlay.style.display = "none";
  }
}
function saveMusicTime() {
  const music = document.getElementById("globalMusic");
  if (music) {
    localStorage.setItem("musicTime", music.currentTime);
    localStorage.setItem("musicWasPlaying", !music.paused);
  }
}