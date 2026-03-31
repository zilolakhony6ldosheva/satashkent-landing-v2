/**
 * Student & Globe UI Logic - Part 02
 * Handles: Student Card populating, Modal opening, Country Pills, Teacher Carousel, and Globe UI interaction.
 */

function showStudentCard(code, sIdx) {
  const card = document.getElementById('studentCard');
  const def = document.getElementById('cardDefault');
  const content = document.getElementById('cardContent');
  const country = countryData[code];
  if (!country) return;

  const student = country.students[sIdx || 0];
  if (!student) return;

  card.classList.remove('visible');
  card.classList.add('entering');

  setTimeout(() => {
    def.style.display = 'none';
    content.classList.add('active');

    document.getElementById('cardFlag').textContent = country.flag;
    document.getElementById('cardCountryName').textContent = country.name;

    const avatarList = document.getElementById('avatarList');
    avatarList.innerHTML = '';
    country.students.forEach((s, i) => {
      const hasImg = !!s.photo;
      const pill = document.createElement('div');
      pill.className = 'avatar-pill' + (i === (sIdx || 0) ? ' active' : '') + (!hasImg ? ' pill-initials' : '');
      pill.innerHTML = hasImg
        ? `<img class="avatar-photo" src="${BASE}${s.photo}" style="display:block" onerror="handleImageFallback(this, 'flex')">
           <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">${getInitials(s.name)}</div>`
        : `<div style="display:flex; width:100%; height:100%; align-items:center; justify-content:center;">${getInitials(s.name)}</div>`;
      pill.onclick = () => showStudentCard(code, i);
      avatarList.appendChild(pill);
    });

    const photoEl = document.getElementById('studentPhoto');
    const hasMainImg = !!student.photo;
    photoEl.innerHTML = hasMainImg
      ? `<img class="main-photo" src="${BASE}${student.photo}" style="display:block" onerror="handleImageFallback(this, 'flex')">
         <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">${getInitials(student.name)}</div>`
      : `<div style="display:flex; width:100%; height:100%; align-items:center; justify-content:center;">${getInitials(student.name)}</div>`;

    document.getElementById('studentName').textContent = student.name;
    const scoreWrapper = document.getElementById('studentScoreWrapper');
    const scoreVal = document.getElementById('studentScore');
    if (student.score && student.score !== '—') {
      scoreWrapper.style.display = 'inline-flex';
      scoreVal.textContent = student.score.toString().replace('SAT ', '').trim();
    } else {
      scoreWrapper.style.display = 'none';
    }

    const uniNameRaw = student.uni || '';
    const uniSlug = uniNameRaw.toLowerCase().trim().replace(/\s+/g, '-');
    let logoUrl = student.uniLogo
      ? (student.uniLogo.startsWith('http') ? student.uniLogo : `${BASE}${student.uniLogo}`)
      : `/university-logos/${uniSlug}.png`;

    const scholarHtml = student.scholarship
      ? `<span class="uni-divider">·</span><span class="scholarship-pill">${student.scholarship}</span>`
      : '';

    document.getElementById('studentUni').innerHTML = `
      <div class="uni-info-compact">
        <img src="${logoUrl}" class="uni-logo-dynamic" onerror="this.style.display='none'">
        <span class="uni-name-text">${uniNameRaw}</span>
        ${scholarHtml}
      </div>`;

    const quoteSum = document.getElementById('studentQuoteSummary');
    const btnExp = document.getElementById('btnExpand');
    if (student.info || student.quote.length > 120) {
      quoteSum.textContent = '"' + student.quote.substring(0, 120) + (student.quote.length > 120 ? '...' : '') + '"';
      btnExp.style.display = 'inline-block';
      btnExp.innerHTML = "Read full story →";
      btnExp.onclick = (e) => {
        e.stopPropagation();
        openStoryModal();
      };
    } else {
      quoteSum.textContent = '"' + student.quote + '"';
      btnExp.style.display = 'none';
    }

    document.getElementById('studentState1').style.display = 'block';
    document.getElementById('studentState2').style.display = 'none';
    activeCountryCode = code;
    activeStudentIdx = sIdx || 0;

    requestAnimationFrame(() => {
      card.classList.remove('entering');
      card.classList.add('visible');
    });
  }, 200);
}

function nextStudent() {
  if (!activeCountryCode) return;
  const country = countryData[activeCountryCode];
  activeStudentIdx = (activeStudentIdx + 1) % country.students.length;
  showStudentCard(activeCountryCode, activeStudentIdx);
}

function prevStudent() {
  if (!activeCountryCode) return;
  const country = countryData[activeCountryCode];
  activeStudentIdx = (activeStudentIdx - 1 + country.students.length) % country.students.length;
  showStudentCard(activeCountryCode, activeStudentIdx);
}

function toggleBio(expand) {
  const state1 = document.getElementById('studentState1');
  const state2 = document.getElementById('studentState2');
  const overlay = document.getElementById('globeOverlay');
  if (expand) {
    state1.style.display = 'none';
    state2.style.display = 'block';
    overlay.classList.add('active');
  } else {
    state1.style.display = 'block';
    state2.style.display = 'none';
    overlay.classList.remove('active');
  }
}

function openStoryModal() {
  if (!activeCountryCode) return;
  const country = countryData[activeCountryCode];
  const student = country.students[activeStudentIdx];
  const modalPhoto = document.getElementById('modalPhoto');
  const hasImg = !!student.photo;

  modalPhoto.innerHTML = hasImg
    ? `<img class="main-photo" src="${BASE}${student.photo}" style="display:block" onerror="handleImageFallback(this, 'flex')">
     <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">${getInitials(student.name)}</div>`
    : `<div style="display:flex; width:100%; height:100%; align-items:center; justify-content:center;">${getInitials(student.name)}</div>`;

  document.getElementById('modalName').textContent = student.name;
  const scoreBadge = document.getElementById('modalScoreBadge');
  if (student.score && student.score !== '—') {
    scoreBadge.style.display = 'inline-flex';
    scoreBadge.textContent = 'SAT ' + student.score.toString().replace('SAT ', '').trim();
  } else {
    scoreBadge.style.display = 'none';
  }

  const scholar = document.getElementById('modalScholarshipBadge');
  if (student.scholarship) {
    scholar.style.display = 'inline-flex';
    scholar.textContent = student.scholarship;
  } else {
    scholar.style.display = 'none';
  }

  const uniLogo = document.getElementById('modalUniLogo');
  if (student.uniLogo) {
    uniLogo.src = `${BASE}${student.uniLogo}`;
    uniLogo.style.display = 'block';
  } else {
    uniLogo.style.display = 'none';
  }

  document.getElementById('modalFullStory').textContent = student.info || student.quote;
  document.getElementById('modalCountryBottom').textContent = country.flag + ' ' + country.name;
  document.getElementById('storyModalOverlay').classList.add('open');
}

function closeStoryModal() {
  document.getElementById('storyModalOverlay').classList.remove('open');
}

// Live Feed System
const feedMessages = [
  "🇺🇸 Munisa — UChicago Full Ride",
  "🇰🇷 Doniyor — Seoul National University",
  "🔴 24 students on platform right now",
  "🇨🇳 11 students at Duke Kunshan — half from SATashkent",
  "🇦🇪 Zafar — NYU Abu Dhabi Full Ride",
  "🇨🇦 Najmitdin — U of Toronto #21 world",
  "📊 March Prediction Test — LIVE now",
  "🎓 7 spots left in April cohort",
  "🇶🇦 Iroda — Carnegie Mellon Qatar Full Ride",
  "🇺🇸 Oleh — Dartmouth Full Ride"
];
let feedIndex = 0;
setInterval(() => {
  const msg = feedMessages[feedIndex];
  feedIndex = (feedIndex + 1) % feedMessages.length;
  showToast(msg);
}, 4000);

function showToast(msg) {
  const toastContainer = document.getElementById('liveFeed');
  if (!toastContainer) return;
  const toast = document.createElement('div');
  toast.className = 'live-toast';
  toast.textContent = msg;
  toastContainer.appendChild(toast);
  setTimeout(() => toast.classList.add('visible'), 50);
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

// Country Pills Initialization
const pillOrderKeys = ['US', 'CN', 'KR', 'CA', 'AE', 'QA', 'EU', 'SG'];
const pillContainer = document.getElementById('countryPillRow');
const pillElements = {};

if (pillContainer) {
  pillOrderKeys.forEach(code => {
    const c = countryData[code];
    if (!c) return;
    const pill = document.createElement('div');
    pill.className = 'country-pill';
    pill.innerHTML = `<span class="pill-flag">${c.flag}</span> ${c.name}`;
    pill.onclick = () => selectCountryFromPill(code);
    pillContainer.appendChild(pill);
    pillElements[code] = pill;
  });
}

// Globe Animation Context
let targetRotX = null;
let targetRotY = null;

function animateGlobeTo(tX, tY) {
  if (typeof autoRotate !== 'undefined') autoRotate = false;
  targetRotX = Math.max(-1.3, Math.min(1.3, tX));
  targetRotY = tY;
}

function selectCountryFromPill(code) {
  const c = countryData[code];
  if (!c) return;
  const targetY = -Math.PI / 2 - (c.lng * Math.PI / 180);
  const targetX = c.lat * Math.PI / 180;
  animateGlobeTo(targetX, targetY);
  Object.values(pillElements).forEach(p => p.classList.remove('active'));
  if (pillElements[code]) pillElements[code].classList.add('active');
  if (c.students && c.students.length > 0) {
    showStudentCard(code, 0);
  }
}

// Teacher Carousel Logic
let teacherIdx = 0;

function getVisibleTeacherCards() {
  if (window.innerWidth <= 768) return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function moveTeachers(dir) {
  const track = document.getElementById('teacherTrack');
  const cards = track.querySelectorAll('.teacher-card');
  const visible = getVisibleTeacherCards();
  const maxIdx = Math.max(0, cards.length - visible);
  teacherIdx += dir;
  if (teacherIdx < 0) teacherIdx = 0;
  if (teacherIdx > maxIdx) teacherIdx = maxIdx;
  updateTeacherCarousel();
}

function goToTeacherSlide(slideIdx) {
  const visible = getVisibleTeacherCards();
  teacherIdx = slideIdx * visible;
  const track = document.getElementById('teacherTrack');
  const cards = track.querySelectorAll('.teacher-card');
  const maxIdx = Math.max(0, cards.length - visible);
  if (teacherIdx > maxIdx) teacherIdx = maxIdx;
  updateTeacherCarousel();
}

function updateTeacherCarousel() {
  const track = document.getElementById('teacherTrack');
  const cards = track.querySelectorAll('.teacher-card');
  if (!track || cards.length === 0) return;
  const cardWidth = cards[0].getBoundingClientRect().width;
  const gap = 24;
  const offset = teacherIdx * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;
  const visible = getVisibleTeacherCards();
  const activeDotIdx = Math.round(teacherIdx / visible);
  const dots = document.querySelectorAll('.carousel-dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === activeDotIdx);
  });
}

function initTeacherCarousel() {
  const dotsContainer = document.getElementById('teacherDots');
  const track = document.getElementById('teacherTrack');
  if (!dotsContainer || !track) return;
  const cards = track.querySelectorAll('.teacher-card');
  const visible = getVisibleTeacherCards();
  const slideCount = Math.ceil(cards.length / visible);
  dotsContainer.innerHTML = '';
  for (let i = 0; i < slideCount; i++) {
    const dot = document.createElement('div');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('onclick', `goToTeacherSlide(${i})`);
    dotsContainer.appendChild(dot);
  }
  updateTeacherCarousel();
}

window.addEventListener('resize', () => {
  initTeacherCarousel();
  updateTeacherCarousel();
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTeacherCarousel);
} else {
  initTeacherCarousel();
}

// Self-invoking Globe Initialization Placeholder
(function initGlobe() {
  const viewport = document.getElementById('globeViewport');
  const canvas = document.getElementById('globeCanvas');
  if (!canvas || typeof THREE === 'undefined') return;
  const w = viewport.clientWidth || 600;
  const h = viewport.clientHeight || 580;
  const scene = new THREE.Scene();
