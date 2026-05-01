// ============================================
//   MED AMINE AND RAZAN — Wach Katbghini
//   index.js
// ============================================

let appData = {};
let laCount = 0;
const AH_BASE = { pv: 16, ph: 44, fs: 24 };

// ---- Load Data ----
async function loadData() {
  try {
    const res = await fetch('data.json');
    appData = await res.json();
  } catch {
    appData = {
      signature: "med amine and razan",
      question: "Wach katbghini?",
      buttons: { yes: "ah", no: "la" },
      angryMessages: [
        "sure?","suure??","suuure???","suuuure????",
        "suuuuure?????","suuuuuure??????","suuuuuuure???????","suuuuuuuure????????"
      ],
      happyMessage: "kent 3aref bli katbghini a zwina dyali l7biba dyali ajmal we7da flkawn kanmuuut 3lik ana",
      hearts: ["❤️","💕","💖","💗","💓","💝","🌹","✨","💫","🌸","💞","🥰"]
    };
  }
  init();
}

// ---- Init DOM ----
function init() {
  document.querySelector('.signature').textContent = appData.signature;
  document.querySelector('.question-text').textContent = appData.question + ' 🌸';
  document.getElementById('btnAh').childNodes[0].textContent = appData.buttons.yes + ' ';
  document.getElementById('btnLa').textContent = appData.buttons.no;
  document.querySelector('.sig-overlay').textContent = '✦ ' + appData.signature + ' ✦';

  spawnPetals();
}

// ---- Handle LA ----
window.handleLa = function () {
  laCount++;

  // Angry bear
  triggerBear('angry');

  // Speech bubble
  const bubble = document.getElementById('bubble');
  const idx = Math.min(laCount - 1, appData.angryMessages.length - 1);
  const angerIcons = ['😅','😤','😠','😡','🤬','💢','🔥','👿'];
  const icon = angerIcons[Math.min(laCount - 1, angerIcons.length - 1)];
  bubble.textContent = appData.angryMessages[idx] + ' ' + icon;
  bubble.classList.add('visible');

  // Grow AH button
  const btnAh = document.getElementById('btnAh');
  const grow = Math.min(laCount, 10);
  const newPV = AH_BASE.pv + grow * 4;
  const newPH = AH_BASE.ph + grow * 10;
  const newFS = Math.min(AH_BASE.fs + grow * 4, 58);
  btnAh.style.padding = `${newPV}px ${newPH}px`;
  btnAh.style.fontSize = `${newFS}px`;
  btnAh.style.boxShadow = `0 ${6 + grow * 2}px ${24 + grow * 6}px rgba(233,30,140,${0.3 + grow * 0.04})`;

  // Shrink LA button
  const btnLa = document.getElementById('btnLa');
  const shrink = Math.max(0.5, 1 - laCount * 0.04);
  const fade = Math.max(0.2, 1 - laCount * 0.07);
  btnLa.style.transform = `scale(${shrink})`;
  btnLa.style.opacity = fade;
  btnLa.style.fontSize = Math.max(12, 20 - laCount * 1.2) + 'px';
};

// ---- Handle AH ----
window.handleAh = function () {
  triggerBear('happy');
  document.getElementById('bubble').classList.remove('visible');

  setTimeout(() => {
    document.getElementById('happy-overlay').classList.add('show');
    launchHearts();
  }, 450);
};

// ---- Bear Mood ----
function triggerBear(mood) {
  const svg = document.getElementById('bearSvg');
  svg.classList.remove('idle', 'angry', 'happy');
  void svg.offsetWidth; // reflow

  // Update face
  updateBearFace(mood);
  svg.classList.add(mood);

  if (mood !== 'angry') {
    setTimeout(() => {
      svg.classList.remove(mood);
      if (laCount === 0) updateBearFace('happy');
      svg.classList.add('idle');
    }, 900);
  } else {
    setTimeout(() => {
      svg.classList.remove('angry');
      svg.classList.add('idle');
    }, 600);
  }
}

function updateBearFace(mood) {
  const mouth = document.getElementById('bearMouth');
  const eyeL = document.getElementById('eyeL');
  const eyeR = document.getElementById('eyeR');
  const browL = document.getElementById('browL');
  const browR = document.getElementById('browR');
  const blushL = document.getElementById('blushL');
  const blushR = document.getElementById('blushR');

  if (mood === 'angry') {
    mouth.setAttribute('d', 'M71 98 Q80 91 89 98');
    browL.setAttribute('d', 'M60 67 Q68 62 74 66');
    browR.setAttribute('d', 'M86 66 Q92 62 100 67');
    browL.style.display = 'block';
    browR.style.display = 'block';
    blushL.setAttribute('opacity', '0');
    blushR.setAttribute('opacity', '0');
  } else {
    mouth.setAttribute('d', 'M71 95 Q80 104 89 95');
    browL.setAttribute('d', 'M60 67 Q68 64 74 67');
    browR.setAttribute('d', 'M86 67 Q92 64 100 67');
    browL.style.display = 'none';
    browR.style.display = 'none';
    blushL.setAttribute('opacity', '0.45');
    blushR.setAttribute('opacity', '0.45');
  }
}

// ---- Launch Hearts ----
function launchHearts() {
  const container = document.getElementById('heartsContainer');
  container.innerHTML = '';
  const hearts = appData.hearts || ['❤️','💕','💖','💗'];

  for (let i = 0; i < 35; i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.left = (Math.random() * 95 + 2) + '%';
    h.style.fontSize = (14 + Math.random() * 26) + 'px';
    const dur = 3.5 + Math.random() * 5;
    h.style.animationDuration = dur + 's';
    h.style.animationDelay = (Math.random() * 4) + 's';
    container.appendChild(h);
  }
}

// ---- Restart ----
window.restart = function () {
  laCount = 0;
  document.getElementById('happy-overlay').classList.remove('show');
  document.getElementById('heartsContainer').innerHTML = '';
  const bubble = document.getElementById('bubble');
  bubble.classList.remove('visible');
  bubble.textContent = 'sure?';

  const btnAh = document.getElementById('btnAh');
  btnAh.style.padding = `${AH_BASE.pv}px ${AH_BASE.ph}px`;
  btnAh.style.fontSize = `${AH_BASE.fs}px`;
  btnAh.style.boxShadow = '';

  const btnLa = document.getElementById('btnLa');
  btnLa.style.transform = 'scale(1)';
  btnLa.style.opacity = '1';
  btnLa.style.fontSize = '20px';

  updateBearFace('happy');
  const svg = document.getElementById('bearSvg');
  svg.classList.remove('angry', 'happy');
  svg.classList.add('idle');
};

// ---- Background Petals ----
function spawnPetals() {
  const colors = ['#f4a7b9','#e8c99a','#f9d5e1','#d4b896','#fce4ec'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.left = (Math.random() * 100) + '%';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (6 + Math.random() * 8) + 'px';
    p.style.height = (6 + Math.random() * 8) + 'px';
    p.style.animationDuration = (12 + Math.random() * 16) + 's';
    p.style.animationDelay = (Math.random() * 12) + 's';
    document.body.appendChild(p);
  }
}

// ---- Start ----
document.addEventListener('DOMContentLoaded', loadData);
