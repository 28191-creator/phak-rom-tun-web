// 1. Scroll Progress Bar & Header Effect
const header = document.getElementById('header');
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) {
    progressBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
  }
  if (header) {
    header.classList.toggle('scrolled', scrollTop > 40);
  }
});

// 2. Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// 3. Full-Width Hero Carousel (เลื่อนเองอัตโนมัติ + ปุ่ม + Dots + Swipe)
const track = document.getElementById('carouselTrack');
const slides = track ? Array.from(track.children) : [];
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');
const heroCarousel = document.getElementById('home');

if (track && slides.length > 0 && dotsContainer) {
  let currentIndex = 0;
  let autoSlideTimer;

  // สร้างจุดบอกตำแหน่งตามจำนวนสไลด์
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    dot.setAttribute('aria-label', `ไปที่สไลด์ที่ ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoSlide();
    });
  }

  // เลื่อนอัตโนมัติทุก 4 วินาที
  function startAutoSlide() {
    autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 4000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    heroCarousel.addEventListener('mouseleave', startAutoSlide);

    // รองรับการปัดซ้าย-ขวาบนมือถือ
    let touchStartX = 0;
    heroCarousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroCarousel.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        resetAutoSlide();
      }
    }, { passive: true });
  }

  startAutoSlide();
}

// 4. Policy Filter Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const policyCards = document.querySelectorAll('.policy-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    policyCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) card.classList.add('visible');
    });
  });
});

// 5. Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 6. Countdown Timer -> 20 January 2027 (08:00 AM ICT)
const electionDate = new Date('2027-01-20T08:00:00+07:00').getTime();

function updateCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const diff = electionDate - Date.now();
  if (diff <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    return;
  }

  daysEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
  hoursEl.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
  minutesEl.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  secondsEl.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 7. Interactive iPhone Mockup
const iosClock = document.getElementById('iosClock');
if (iosClock) {
  function updateIosClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    iosClock.textContent = `${hh}:${mm}`;
  }
  updateIosClock();
  setInterval(updateIosClock, 30000);
}

const iosViews = document.querySelectorAll('.ios-view');
const iosHome = document.getElementById('iosHome');
const homeIndicator = document.getElementById('homeIndicator');

function openIosApp(targetId) {
  iosViews.forEach(view => view.classList.remove('active'));
  const target = document.getElementById(targetId);
  if (target) target.classList.add('active');
}

document.querySelectorAll('[data-app]').forEach(btn => {
  btn.addEventListener('click', () => openIosApp(btn.dataset.app));
});

document.querySelectorAll('[data-back]').forEach(btn => {
  btn.addEventListener('click', () => openIosApp('iosHome'));
});

if (homeIndicator && iosHome) {
  homeIndicator.addEventListener('click', () => openIosApp('iosHome'));
}

// 8. Mini-Game: Fruit Ninja inside iPhone (สุ่ม 1-4 ลูก + Delta Time ความเร็วเท่ากันทุกจอ)
const fnCanvas = document.getElementById('fnCanvas');
const fnCtx = fnCanvas ? fnCanvas.getContext('2d') : null;
const fnScoreEl = document.getElementById('fnScore');
const fnBestEl = document.getElementById('fnBest');
const fnOverlay = document.getElementById('fnOverlay');
const fnTitle = document.getElementById('fnTitle');
const fnSub = document.getElementById('fnSub');
const fnStartBtn = document.getElementById('fnStartBtn');
const fnBackBtn = document.getElementById('fnBackBtn');

if (fnCanvas && fnCtx) {
  const FRUITS = ['🍉', '🍊', '🍎', '🍍', '🍓', '🥝'];
  let fruits = [];
  let particles = [];
  let trail = [];
  let score = 0;
  let best = Number(localStorage.getItem('phakrom_fn_best') || 0);
  let isPlaying = false;
  let isSlicing = false;
  let animId = null;
  let spawnTimer = null;
  let lastTime = 0;

  fnBestEl.textContent = best;

  function resizeFnCanvas() {
    const rect = fnCanvas.parentElement.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      fnCanvas.width = rect.width;
      fnCanvas.height = rect.height;
    }
  }

  function spawnFruit() {
    if (!isPlaying) return;

    // สุ่มจำนวนผลไม้ต่อรอบ 1 ถึง 4 ลูก
    const count = Math.floor(Math.random() * 2) + 1; //444

    for (let i = 0; i < count; i++) {
      const isBomb = Math.random() < 0.16;
      const x = 40 + Math.random() * (fnCanvas.width - 80);
      const y = fnCanvas.height + 30 + (i * 15);
      const vx = (fnCanvas.width / 2 - x) * 0.008 + (Math.random() - 0.5) * 1.1;
      const vy = -(7.6 + Math.random() * 1.8);

      fruits.push({
        x, y, vx, vy,
        r: 24,
        emoji: isBomb ? '💣' : FRUITS[Math.floor(Math.random() * FRUITS.length)],
        isBomb,
        sliced: false
      });
    }
  }

  function createSplash(x, y, isBomb) {
    const colors = isBomb ? ['#ef4444', '#f59e0b', '#ffffff'] : ['#fb7185', '#fde047', '#4ade80'];
    for (let i = 0; i < 10; i++) {
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function endGame() {
    isPlaying = false;
    clearInterval(spawnTimer);
    if (score > best) {
      best = score;
      localStorage.setItem('phakrom_fn_best', String(best));
    }
    fnBestEl.textContent = best;
    fnTitle.textContent = '💥 จบเกม!';
    fnSub.textContent = `คุณได้ ${score} คะแนน`;
    fnStartBtn.textContent = 'เล่นอีกครั้ง';
    fnOverlay.classList.remove('hidden');
  }

  function startGame() {
    resizeFnCanvas();
    fruits = [];
    particles = [];
    trail = [];
    score = 0;
    fnScoreEl.textContent = '0';
    isPlaying = true;
    fnOverlay.classList.add('hidden');
    clearInterval(spawnTimer);
    spawnFruit();
    spawnTimer = setInterval(spawnFruit, 500);
    lastTime = performance.now();
    if (!animId) animId = requestAnimationFrame(loop);
  }

  function stopGameIfClosed() {
    if (isPlaying) {
      isPlaying = false;
      clearInterval(spawnTimer);
      fnOverlay.classList.remove('hidden');
    }
  }

  function getPointerPos(e) {
    const rect = fnCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function handleSlice(e) {
    if (!isPlaying || !isSlicing) return;
    if (e.cancelable) e.preventDefault();
    const pos = getPointerPos(e);
    trail.push({ x: pos.x, y: pos.y, life: 1 });

    fruits.forEach(f => {
      if (f.sliced) return;
      const dist = Math.hypot(pos.x - f.x, pos.y - f.y);
      if (dist < f.r + 12) {
        f.sliced = true;
        createSplash(f.x, f.y, f.isBomb);
        if (f.isBomb) {
          endGame();
        } else {
          score += 1;
          fnScoreEl.textContent = String(score);
        }
      }
    });
  }

  fnCanvas.addEventListener('mousedown', (e) => { isSlicing = true; handleSlice(e); });
  fnCanvas.addEventListener('mousemove', handleSlice);
  window.addEventListener('mouseup', () => { isSlicing = false; });

  fnCanvas.addEventListener('touchstart', (e) => { isSlicing = true; handleSlice(e); }, { passive: false });
  fnCanvas.addEventListener('touchmove', handleSlice, { passive: false });
  fnCanvas.addEventListener('touchend', () => { isSlicing = false; });

  fnStartBtn.addEventListener('click', startGame);
  if (fnBackBtn) fnBackBtn.addEventListener('click', stopGameIfClosed);
  if (homeIndicator) homeIndicator.addEventListener('click', stopGameIfClosed);

  function loop(now = performance.now()) {
    // คำนวณตัวคูณเวลาเทียบกับฐาน 60fps (จำกัดไม่เกิน 3 กันเฟรมกระโดดตอนสลับแท็บ)
    const dt = Math.min((now - lastTime) / (1000 / 60), 3);
    lastTime = now;

    fnCtx.clearRect(0, 0, fnCanvas.width, fnCanvas.height);

    // วาดผลไม้ & ระเบิด
    fnCtx.font = '36px serif';
    fnCtx.textAlign = 'center';
    fnCtx.textBaseline = 'middle';

    fruits.forEach(f => {
      if (f.sliced) return;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.vy += 0.1 * dt; // ปรับแรงโน้มถ่วงให้เท่ากันทุกหน้าจอ
      fnCtx.fillText(f.emoji, f.x, f.y);
    });
    fruits = fruits.filter(f => !f.sliced && f.y < fnCanvas.height + 60);

    // วาดเอฟเฟกต์กระจาย
    particles.forEach(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= 0.04 * dt;
      fnCtx.globalAlpha = Math.max(0, p.life);
      fnCtx.fillStyle = p.color;
      fnCtx.beginPath();
      fnCtx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      fnCtx.fill();
    });
    fnCtx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);

    // วาดเส้นแสงใบมีด
    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1];
        const b = trail[i];
        fnCtx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0, b.life)})`;
        fnCtx.lineWidth = Math.max(1, b.life * 6);
        fnCtx.lineCap = 'round';
        fnCtx.beginPath();
        fnCtx.moveTo(a.x, a.y);
        fnCtx.lineTo(b.x, b.y);
        fnCtx.stroke();
      }
    }
    trail.forEach(t => { t.life -= 0.09 * dt; });
    trail = trail.filter(t => t.life > 0);

    animId = requestAnimationFrame(loop);
  }
}