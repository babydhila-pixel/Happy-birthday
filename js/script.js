// Alur pembuka: amplop surat cinta sebelum halaman ulang tahun.
const loveLetterGate = document.getElementById("loveLetterGate");
const envelopeButton = document.getElementById("envelopeButton");
const enterBirthdayButton = document.getElementById("enterBirthdayButton");
let envelopeOpened = false;
envelopeButton?.addEventListener("click", () => {
  if (envelopeOpened) return;
  envelopeOpened = true;
  envelopeButton.classList.add("opened");
  envelopeButton.setAttribute("aria-label", "Surat cinta terbuka");
  window.setTimeout(() => loveLetterGate?.classList.add("note-open"), 720);
});
enterBirthdayButton?.addEventListener("click", () => {
  document.body.classList.add("entered");
  document.body.classList.remove("before-birthday");
  loveLetterGate?.classList.add("leaving");
  window.setTimeout(() => { loveLetterGate?.remove(); window.scrollTo({top:0,behavior:"instant"}); }, 850);
});

// Personalisasi cepat: ubah nama di bagian CONFIG.
const CONFIG = { name: "Fadhillah qurrotu aini" };
document.getElementById("heroName").textContent = CONFIG.name;
document.getElementById("cardName").textContent = CONFIG.name;

// Efek kartu 3D: gunakan mousemove/pointermove dan transform inline
// agar tidak tertimpa aturan transform milik animasi reveal/hover.
const card = document.getElementById("photoCard");
function applyCardTilt(target, clientX, clientY, strength = 14) {
  if (!target) return;
  const rect = target.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = Math.max(-1, Math.min(1, (clientX - rect.left - rect.width / 2) / (rect.width / 2)));
  const y = Math.max(-1, Math.min(1, (clientY - rect.top - rect.height / 2) / (rect.height / 2)));
  const tiltX = (-y * strength).toFixed(2);
  const tiltY = (x * strength).toFixed(2);
  target.style.setProperty("transform", `perspective(1100px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px) scale3d(1.035,1.035,1.035)`, "important");
  target.style.setProperty("transition", "transform 80ms ease-out", "important");
  target.classList.add("is-tilting");
}
function resetCardTilt(target) {
  if (!target) return;
  target.classList.remove("is-tilting");
  target.style.removeProperty("transform");
  target.style.removeProperty("transition");
}
function enableTilt(target, strength) {
  if (!target || target.dataset.tiltReady === "true") return;
  target.dataset.tiltReady = "true";
  target.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse" || event.pointerType === "pen" || !event.pointerType) {
      applyCardTilt(target, event.clientX, event.clientY, strength);
    }
  });
  target.addEventListener("mousemove", event => applyCardTilt(target, event.clientX, event.clientY, strength));
  target.addEventListener("pointerleave", () => resetCardTilt(target));
  target.addEventListener("mouseleave", () => resetCardTilt(target));
  target.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") {
      const rect = target.getBoundingClientRect();
      applyCardTilt(target, rect.left + rect.width * .68, rect.top + rect.height * .28, strength);
      window.setTimeout(() => resetCardTilt(target), 650);
    }
  }, {passive:true});
}
enableTilt(card, 16);
document.querySelectorAll(".memory-card").forEach(memoryCard => enableTilt(memoryCard, 13));

// Reveal saat elemen masuk ke layar.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Partikel hati dan bintang yang melayang perlahan.
const floatingLayer = document.getElementById("floatingLayer");
const symbols = ["♡", "✦", "♥", "✧"];
function createFloatingParticle() {
  const particle = document.createElement("span");
  particle.className = "float-particle";
  particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  particle.style.left = `${Math.random() * 100}%`;
  particle.style.fontSize = `${10 + Math.random() * 15}px`;
  particle.style.animationDuration = `${9 + Math.random() * 9}s`;
  particle.style.color = Math.random() > .5 ? "#ff9fbe" : "#d4b7ff";
  floatingLayer.appendChild(particle);
  particle.addEventListener("animationend", () => particle.remove());
}
for (let i = 0; i < 13; i++) setTimeout(createFloatingParticle, i * 550);
setInterval(createFloatingParticle, 1250);

// Galeri foto dengan tampilan lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
function closeLightbox() { lightbox.classList.remove("open"); lightboxImage.src = ""; }
document.querySelectorAll(".memory-card").forEach(button => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    if (!image) return;
    lightboxImage.src = image.src;
    lightbox.classList.add("open");
  });
});
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

// Tombol harapan: hujan hati dan kilau.
const wishButton = document.getElementById("wishButton");
const wishResult = document.getElementById("wishResult");
wishButton.addEventListener("click", () => {
  wishResult.classList.add("show");
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = ["#ff9fbe", "#d8b6ff", "#ffe2a8", "#b8e5ff"][Math.floor(Math.random() * 4)];
    piece.style.animationDuration = `${2.4 + Math.random() * 2.8}s`;
    piece.style.fontSize = `${10 + Math.random() * 17}px`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
});



// MUSIK DARI FOLDER: ganti assets/music/background.mp3 untuk mengganti lagu.
// Browser meminta interaksi pengguna sebelum audio boleh mulai diputar.
const backgroundMusic = document.getElementById("backgroundMusic");
let musicStarted = false;
async function startBackgroundMusic() {
  if (musicStarted || !backgroundMusic) return;
  musicStarted = true;
  backgroundMusic.volume = 0.45;
  try { await backgroundMusic.play(); }
  catch (error) { musicStarted = false; console.info("Musik belum dapat diputar. Periksa assets/music/background.mp3", error); }
}
["pointerdown", "keydown", "touchstart"].forEach(eventName => {
  document.addEventListener(eventName, startBackgroundMusic, { once: true, passive: true });
});

// Kejutan pengganti LOVE BOOM: buka pesan rahasia dalam kartu.
const secretSurpriseButton = document.getElementById("secretSurpriseButton");
const secretMessageOverlay = document.getElementById("secretMessageOverlay");
const secretMessageClose = document.getElementById("secretMessageClose");

function openSecretMessage() {
  if (!secretMessageOverlay) return;
  secretMessageOverlay.classList.add("open");
  secretMessageOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  secretMessageClose?.focus();
}
function closeSecretMessage() {
  if (!secretMessageOverlay) return;
  secretMessageOverlay.classList.remove("open");
  secretMessageOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  secretSurpriseButton?.focus();
}
secretSurpriseButton?.addEventListener("click", openSecretMessage);
secretMessageClose?.addEventListener("click", closeSecretMessage);
secretMessageOverlay?.addEventListener("click", event => {
  if (event.target === secretMessageOverlay) closeSecretMessage();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && secretMessageOverlay?.classList.contains("open")) closeSecretMessage();
});
