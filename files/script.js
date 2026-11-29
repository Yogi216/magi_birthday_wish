// ✨ Personalise the page by editing the message text in index.html.
const modal = document.getElementById("surpriseModal");
const surpriseBtn = document.getElementById("surpriseBtn");
const closeModal = document.getElementById("closeModal");
const wishBtn = document.getElementById("wishBtn");
const toast = document.getElementById("toast");

function openSurprise() {
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  launchConfetti(85);
}
function hideSurprise() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
surpriseBtn.addEventListener("click", openSurprise);
closeModal.addEventListener("click", hideSurprise);
modal.addEventListener("click", (event) => {
  if (event.target === modal) hideSurprise();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideSurprise();
});

wishBtn.addEventListener("click", () => {
  launchConfetti(130);
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
});

function launchConfetti(amount = 70) {
  const colours = ["#f3a6cb", "#c8b5ff", "#f7dba0", "#ffffff", "#a8e6cf"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background =
      colours[Math.floor(Math.random() * colours.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 240}px`);
    piece.style.animationDuration = `${2.4 + Math.random() * 2.6}s`;
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 5600);
  }
}

// A light starfield canvas that adapts to screen size and device pixel ratio.
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from(
    { length: Math.min(130, Math.floor(window.innerWidth / 8)) },
    () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.35 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.018 + 0.004,
    }),
  );
}
let frame = 0;
function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  frame++;
  for (const star of stars) {
    const alpha = 0.22 + (Math.sin(frame * star.speed + star.phase) + 1) * 0.27;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(238, 222, 255, ${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeStars);
resizeStars();
drawStars();

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -45px 0px" },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Luminous progress line follows the page scroll.
const readingProgress = document.getElementById("readingProgress");
function updateReadingProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  readingProgress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
}
window.addEventListener("scroll", updateReadingProgress, { passive: true });
updateReadingProgress();
