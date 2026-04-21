/* =============================================
   FELIZ ANIVERSÁRIO — ANA CLARA
   main.js  |  Rose & Gold · v4 (melhorado)
   ✅ Melhorias: Lightbox, Confetes, Animações
   ============================================= */


// ══════════════════════════════════════════════
// SCROLL REVEAL — IntersectionObserver
// ══════════════════════════════════════════════
function initScrollReveal() {
  const els = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-fade'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  els.forEach(el => observer.observe(el));
}


// ══════════════════════════════════════════════
// PARALLAX — pétalas de fundo no hero
// ══════════════════════════════════════════════
function initParallax() {
  if (window.innerWidth < 600) return;

  const bgPetals = document.querySelectorAll('.bg-petal');
  const hero = document.getElementById('hero-parallax');
  if (!hero || bgPetals.length === 0) return;

  const speeds = [0.12, -0.08, 0.18, -0.14, 0.1];

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    bgPetals.forEach((petal, i) => {
      const speed = speeds[i] || 0.1;
      petal.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });
}


// ══════════════════════════════════════════════
// ABRIR SITE
// ══════════════════════════════════════════════
function openSite() {
  const splash = document.getElementById('splash');
  splash.classList.add('hidden');

  setTimeout(() => {
    splash.style.display = 'none';
    document.getElementById('main-content').classList.add('visible');
    document.getElementById('music-btn').style.display = 'flex';

    initScrollReveal();
    initParallax();

    document.querySelectorAll('.hero .reveal-up, .hero .reveal-fade').forEach(el => {
      setTimeout(() => el.classList.add('revealed'), 100);
    });

    launchFireworks(5500);
    // ✅ MELHORIA 6: Confetes ao abrir
    launchConfetti(4000);
    tryAutoPlay();
  }, 1250);
}


// ══════════════════════════════════════════════
// MÚSICA
// ══════════════════════════════════════════════
const music = document.getElementById('bg-music');
let playing = false;

function updateMusicBtn() {
  const btn = document.getElementById('music-btn');
  if (playing) {
    btn.textContent = '🎵';
    btn.classList.add('playing');
    btn.classList.remove('muted');
    btn.title = 'Música tocando — toque para pausar';
  } else {
    btn.textContent = '🔇';
    btn.classList.remove('playing');
    btn.classList.add('muted');
    btn.title = 'Música pausada — toque para tocar';
  }
}

function tryAutoPlay() {
  music.volume = 0.40;
  music.play()
    .then(() => { playing = true;  updateMusicBtn(); })
    .catch(() => { playing = false; updateMusicBtn(); });
}

function toggleMusic() {
  playing ? music.pause() : music.play();
  playing = !playing;
  updateMusicBtn();
}


// ══════════════════════════════════════════════
// CARTA PROGRESSIVA
// ══════════════════════════════════════════════
let currentPara = 1;
const TOTAL_PARAS = 5;

function nextParagraph() {
  currentPara++;
  const para = document.getElementById('para-' + currentPara);
  if (para) {
    para.classList.add('visible');
    setTimeout(() => para.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  }
  if (currentPara >= TOTAL_PARAS) {
    document.getElementById('btn-continue').disabled = true;
  }
}


// ══════════════════════════════════════════════
// 6 COISAS QUE EU AMO EM VOCÊ
// ══════════════════════════════════════════════
let revealedCount = 0;
const TOTAL_LOVES = 6;

function revealLove(el) {
  if (el.classList.contains('revealed-card')) return;
  el.classList.add('revealed-card');
  revealedCount++;

  launchFireworks(1800);
  // ✅ MELHORIA 6: Confetes a cada revelação
  launchConfetti(1500);

  if (revealedCount >= TOTAL_LOVES) {
    setTimeout(() => {
      const final = document.getElementById('love-final');
      final.classList.add('visible');
      final.scrollIntoView({ behavior: 'smooth', block: 'center' });
      launchFireworks(4000);
      launchConfetti(4000);
    }, 700);
  }
}


// ══════════════════════════════════════════════
// BOLO
// ══════════════════════════════════════════════
let candlesBlown = false;

function blowCandles() {
  if (candlesBlown) return;
  candlesBlown = true;

  ['flame-1', 'flame-2', 'flame-3'].forEach((id, i) => {
    setTimeout(() => document.getElementById(id).classList.add('blown'), i * 260);
  });

  setTimeout(() => {
    document.getElementById('cake-hint').style.display = 'none';
    const wish = document.getElementById('birthday-wish');
    wish.classList.add('visible');
    setTimeout(() => wish.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    launchFireworks(5500);
    // ✅ MELHORIA 6: Confetes especiais ao soprar a vela
    launchConfetti(6000, true);
  }, 1050);
}


// ══════════════════════════════════════════════
// ✅ MELHORIA 6: CONFETES
// ══════════════════════════════════════════════
const confettiCanvas = document.createElement('canvas');
confettiCanvas.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9997;display:none;';
document.body.appendChild(confettiCanvas);
const confCtx = confettiCanvas.getContext('2d');

function resizeConfetti() {
  confettiCanvas.width  = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener('resize', resizeConfetti);

const CONFETTI_COLORS = [
  '#f472b6','#ec4899','#db2777','#fbcfe8','#fce7f3',
  '#fbbf24','#fde68a','#f9a8d4','#e879a0','#ffffff',
  '#ff6b9d','#ffb347','#ff69b4','#ffd700',
];

function launchConfetti(duration = 3000, burst = false) {
  confettiCanvas.style.display = 'block';
  const pieces = [];
  const count = burst ? 180 : 80;

  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * confettiCanvas.width,
      y: burst ? confettiCanvas.height * 0.4 + Math.random() * confettiCanvas.height * 0.3
               : -10 - Math.random() * confettiCanvas.height * 0.3,
      w: Math.random() * 10 + 5,
      h: Math.random() * 5 + 3,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      vx: (Math.random() - 0.5) * (burst ? 14 : 3),
      vy: burst ? -(Math.random() * 12 + 6) : (Math.random() * 3 + 1.5),
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      alpha: 1,
      gravity: 0.18,
    });
  }

  let t0 = null;

  function animConfetti(ts) {
    if (!t0) t0 = ts;
    const elapsed = ts - t0;

    confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    pieces.forEach(p => {
      confCtx.save();
      confCtx.globalAlpha = Math.max(0, p.alpha);
      confCtx.translate(p.x + p.w / 2, p.y + p.h / 2);
      confCtx.rotate(p.rot * Math.PI / 180);
      confCtx.fillStyle = p.color;
      confCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confCtx.restore();

      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rot += p.rotSpeed;

      if (elapsed > duration * 0.6) {
        p.alpha -= 0.012;
      }
    });

    if (elapsed < duration) {
      requestAnimationFrame(animConfetti);
    } else {
      confettiCanvas.style.display = 'none';
      confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  requestAnimationFrame(animConfetti);
}


// ══════════════════════════════════════════════
// ✅ MELHORIA 4: LIGHTBOX
// ══════════════════════════════════════════════
const lbImages = [
  { webp: 'imagens/foto-1.webp', jpeg: 'imagens/foto-1.jpeg' },
  { webp: 'imagens/foto-2.webp', jpeg: 'imagens/foto-2.jpeg' },
  { webp: 'imagens/foto-3.webp', jpeg: 'imagens/foto-3.jpeg' },
  { webp: 'imagens/foto-4.webp', jpeg: 'imagens/foto-4.jpeg' },
];
let lbCurrent = 0;

function openLightbox(index) {
  lbCurrent = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function lbNav(dir) {
  lbCurrent = (lbCurrent + dir + lbImages.length) % lbImages.length;
  updateLightbox();
}

function updateLightbox() {
  const img = lbImages[lbCurrent];
  document.getElementById('lb-webp').srcset = img.webp;
  document.getElementById('lb-img').src = img.jpeg;
  // Re-trigger zoom animation
  const wrap = document.querySelector('.lb-img-wrap');
  wrap.style.animation = 'none';
  wrap.offsetHeight; // reflow
  wrap.style.animation = '';
}

// Fechar com ESC ou swipe
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  lbNav(-1);
  if (e.key === 'ArrowRight') lbNav(1);
});

// Swipe touch no lightbox
let lbTouchX = null;
document.getElementById('lightbox') && (() => {
  const lb = document.getElementById('lightbox');
  lb.addEventListener('touchstart', e => { lbTouchX = e.touches[0].clientX; });
  lb.addEventListener('touchend', e => {
    if (lbTouchX === null) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 50) lbNav(dx < 0 ? 1 : -1);
    lbTouchX = null;
  });
})();


// ══════════════════════════════════════════════
// PARTÍCULAS DE FUNDO
// ══════════════════════════════════════════════
const pCanvas = document.getElementById('particles-canvas');
const pCtx    = pCanvas.getContext('2d');
let   parts   = [];

function resizeP() {
  pCanvas.width  = window.innerWidth;
  pCanvas.height = window.innerHeight;
}
resizeP();
window.addEventListener('resize', resizeP);

const P_COLORS = [
  '#f472b6','#ec4899','#fbcfe8','#fce7f3',
  '#fbbf24','#fde68a','#f9a8d4','#e879a0','#fef3c7',
];

function makeParticle() {
  return {
    x:     Math.random() * pCanvas.width,
    y:     Math.random() * pCanvas.height,
    size:  Math.random() * 1.8 + 0.5,
    vx:    (Math.random() - 0.5) * 0.26,
    vy:    -(Math.random() * 0.36 + 0.1),
    alpha: Math.random() * 0.28 + 0.05,
    color: P_COLORS[Math.floor(Math.random() * P_COLORS.length)],
  };
}

for (let i = 0; i < 65; i++) parts.push(makeParticle());

function animateParticles() {
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  parts.forEach((p, i) => {
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    pCtx.fillStyle   = p.color;
    pCtx.globalAlpha = p.alpha;
    pCtx.fill();
    p.x += p.vx; p.y += p.vy; p.alpha -= 0.00055;
    if (p.y < -10 || p.alpha <= 0) parts[i] = makeParticle();
  });
  pCtx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}
animateParticles();


// ══════════════════════════════════════════════
// FOGOS DE ARTIFÍCIO
// ══════════════════════════════════════════════
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx    = fwCanvas.getContext('2d');

function resizeFW() {
  fwCanvas.width  = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}
resizeFW();
window.addEventListener('resize', resizeFW);

const FW_COLORS = [
  '#f472b6','#ec4899','#db2777','#fbcfe8',
  '#fbbf24','#fde68a','#f9a8d4',
  '#e879a0','#fff1f5','#ffffff',
];

function launchFireworks(duration = 5000) {
  fwCanvas.style.display = 'block';
  const particles = [];
  let t0 = null;

  function burst() {
    const x = 0.1  * fwCanvas.width  + Math.random() * 0.8  * fwCanvas.width;
    const y = 0.08 * fwCanvas.height + Math.random() * 0.48 * fwCanvas.height;
    const n = 40 + Math.floor(Math.random() * 28);
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 / n) * i;
      const speed = Math.random() * 5 + 2;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
        size:  Math.random() * 2.8 + 0.8,
      });
    }
  }

  function animate(ts) {
    if (!t0) t0 = ts;
    const elapsed = ts - t0;
    fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    particles.forEach(p => {
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fillStyle   = p.color;
      fwCtx.globalAlpha = Math.max(0, p.alpha);
      fwCtx.fill();
      p.x += p.vx; p.y += p.vy; p.vy += 0.062; p.alpha -= 0.0145;
    });
    fwCtx.globalAlpha = 1;
    if (elapsed < duration) {
      if (Math.random() < 0.075) burst();
      requestAnimationFrame(animate);
    } else {
      fwCanvas.style.display = 'none';
    }
  }

  burst(); burst(); burst();
  requestAnimationFrame(animate);
}
