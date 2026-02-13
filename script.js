const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const card = document.getElementById("card");
const surprise = document.getElementById("surprise");
const playBtn = document.getElementById("playBtn");
const surpriseBox = document.getElementById("surpriseBox");
const heartsLayer = document.getElementById("hearts-layer");
const surpriseTitle = document.querySelector("#surprise .header h1");
const surpriseIntro = surprise.querySelector(".content .muted");

let noMode = false;
let noLabelIndex = 0;
const noLabels = [
  "No",
  "Think again",
  "Last chance",
  "I'll make khailmag",
  "I'm gonna cry",
  "Please?",
  "Are you sure?",
  "One more try"
];

// Floating hearts background
const heartChars = ["❤️","💖","💘","💝","💕","💗","🌸","🌹","🌺","🌻","🌷","🍦","📷","📓","🖊️"];
function spawnHeart() {
  const el = document.createElement("div");
  el.className = "heart";
  el.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
  const left = Math.random() * 100;
  const dur = 4 + Math.random() * 5;
  const drift = (Math.random() * 140 - 70) + "px";
  const scale = (0.8 + Math.random() * 1.3).toFixed(2);

  el.style.left = left + "vw";
  el.style.animationDuration = dur + "s";
  el.style.setProperty("--x", drift);
  el.style.setProperty("--s", scale);

  heartsLayer.appendChild(el);
  setTimeout(() => el.remove(), (dur + 0.3) * 1000);
}
setInterval(spawnHeart, 450);
for (let i = 0; i < 10; i++) setTimeout(spawnHeart, i * 120);

// Runaway "No" button
function enableNoRunaway() {
  if (noMode) return;
  noMode = true;

  // Make noBtn absolute inside btn-row
  const row = noBtn.parentElement;
  row.style.position = "relative";

  const rect = noBtn.getBoundingClientRect();
  const rowRect = row.getBoundingClientRect();

  noBtn.style.position = "absolute";
  noBtn.style.left = `${rect.left - rowRect.left}px`;
  noBtn.style.top  = `${rect.top - rowRect.top}px`;
}

function cycleNoLabel() {
  noLabelIndex = (noLabelIndex + 1) % noLabels.length;
  noBtn.textContent = noLabels[noLabelIndex];
}

function moveNoButton() {
  const row = noBtn.parentElement;
  const rowRect = row.getBoundingClientRect();

  const pad = 6;
  const maxX = Math.max(pad, rowRect.width - noBtn.offsetWidth - pad);
  const maxY = Math.max(pad, rowRect.height - noBtn.offsetHeight - pad);

  const x = pad + Math.random() * (maxX - pad);
  const y = pad + Math.random() * (maxY - pad);

  noBtn.style.left = `${x}px`;
  noBtn.style.top  = `${y}px`;
  cycleNoLabel();
}

noBtn.addEventListener("pointerenter", () => {
  enableNoRunaway();
  moveNoButton();
});
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  enableNoRunaway();
  moveNoButton();
});

// YES flow
function burstConfetti() {
  const pop = document.createElement("div");
  pop.className = "pop";

  // Use emojis as "confetti pieces" by coloring via background is limited;
  // instead use little squares and randomize them.
  const pieces = 70;
  for (let i = 0; i < pieces; i++) {
    const p = document.createElement("div");
    p.className = "piece";

    // random colors via hsl without hardcoding palettes
    const hue = Math.floor(Math.random() * 360);
    p.style.background = `hsl(${hue} 90% 60%)`;

    const dx = (Math.random() * 900 - 450).toFixed(0) + "px";
    const dy = (Math.random() * 700 - 350).toFixed(0) + "px";
    p.style.setProperty("--dx", dx);
    p.style.setProperty("--dy", dy);

    pop.appendChild(p);
  }

  document.body.appendChild(pop);
  setTimeout(() => pop.remove(), 950);
}

yesBtn.addEventListener("click", () => {
  burstConfetti();

  // Swap to surprise card
  card.style.display = "none";
  surprise.style.display = "block";
  surpriseTitle.textContent = "One More Thing...";
  surpriseIntro.textContent = "Go to the bedroom for a surprise. ❤️";
  playBtn.style.display = "none";
  surpriseBox.hidden = true;

  // More hearts for celebration
  for (let i = 0; i < 16; i++) setTimeout(spawnHeart, i * 60);
});

playBtn.addEventListener("click", () => {
  surpriseBox.hidden = false;
  playBtn.disabled = true;
  playBtn.textContent = "Surprise Revealed 💖";
});
