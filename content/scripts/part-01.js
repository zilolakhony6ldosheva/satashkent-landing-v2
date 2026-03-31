function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('satashkent-theme', next);
}
(function () {
  const saved = localStorage.getItem('satashkent-theme');
  const initial = saved === 'dark' || saved === 'light' ? saved : 'light';
  document.documentElement.setAttribute('data-theme', initial);
})();
function switchLanguage(lang) {
  document.querySelectorAll('[data-en]').forEach(el => {
    const val = el.dataset[lang] || el.dataset.en;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
    else el.textContent = val;
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.lang-btn').forEach(b => { if (b.textContent.trim() === lang.toUpperCase()) b.classList.add('active'); });
  localStorage.setItem('satashkent-lang', lang);
  document.documentElement.lang = lang === 'uz' ? 'uz' : 'en';
}
(function () {
  const saved = localStorage.getItem('satashkent-lang');
  if (saved) switchLanguage(saved);
})();
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('hamburgerBtn');
  menu.classList.toggle('open');
  btn.classList.toggle('open');
}
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  const scrollDown = document.getElementById('scrollDown');
  const progress = document.getElementById('progressBar');
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollTop > 80) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  if (scrollDown && scrollTop > 100) scrollDown.style.opacity = '0';
  progress.style.width = (scrollTop / docHeight * 100) + '%';
  const finalCta = document.getElementById('enroll-form');
  const mobileEnroll = document.getElementById('mobileEnroll');
  if (finalCta && mobileEnroll) {
    const rect = finalCta.getBoundingClientRect();
    mobileEnroll.style.display = (rect.top < window.innerHeight) ? 'none' : '';
  }
  lastScroll = scrollTop;
});
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = (parseInt(getComputedStyle(el).getPropertyValue('--i')) || 0) * 60;
      setTimeout(() => el.classList.add('is-visible'), delay);
      animObserver.unobserve(el);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-animate]').forEach(el => animObserver.observe(el));
function countUp(el, target, duration = 1500) {
  let start = 0;
  const suffix = el.dataset.suffix || '';
  const step = ts => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString() + suffix;
  };
  requestAnimationFrame(step);
}
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      countUp(el, parseInt(el.dataset.count), 1500);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));
(function () {
  const canvas = document.getElementById('heroParticles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h;
  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  const particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vy: -(0.2 + Math.random() * 0.5),
    r: 1 + Math.random() * 1.5,
    o: 0.05 + Math.random() * 0.12
  }));
  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245,240,232,' + p.o + ')';
      ctx.fill();
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();
function switchCourseTab(tab) {
  document.querySelectorAll('.course-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.course-panel').forEach(p => p.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById(tab + 'Panel').classList.add('active');
}
function toggleFaq(el) {
  el.closest('.faq-item').classList.toggle('open');
}
const BASE = '';
const countryData = {
  US: {
    lat: 38.9, lng: -77.0, name: 'USA', flag: '🇺🇸', type: 'A', students: [
      {
        name: 'Muhammadali', score: '1580', uni: 'Colby College', uniLogo: '/university-logos/colby.png', scholarship: 'Full Ride', photo: '/images/univeristy-students/muhammadali-colby.png', quote: 'Coming from Surkhandarya to Tashkent to study at SATashkent was one of the most important decisions I have ever made.', info: 'Hey, I’m Muhammadali. Coming from Surkhandarya to Tashkent to study at SATashkent was one of the most important decisions I have ever made. At the time, it felt like a huge risk, but it turned out to be completely worth it. That decision played a major role in helping me score a 1580 on the SAT and secure a full ride to Colby College. This fall, I will begin my first year at Colby College, where I plan to study computer science and psychology. I am deeply grateful for the opportunities I received at SATashkent and for the teachers who supported and guided me along the way. I wouldn’t have achieved any of these without the support I received at SATashkent'
      },
      { name: 'Jamshidbek Rasulov', score: '1560', uni: 'Connecticut College', uniLogo: '/images/universities/connecticut-university.png', scholarship: 'Full Ride', photo: '/images/univeristy-students/jamshidbek-conn.png', quote: 'SATashkent became my family. I lived there day and night. I owe you a lot.' },
      { name: 'Samandar', score: '1520', uni: 'Lafayette College', uniLogo: '/images/universities/lafayette_university.png', scholarship: 'Full Ride', photo: '/images/univeristy-students/samandar-lafayette.png', quote: 'SATashkent gave me not just knowledge but community, experience, and good friends.' },
      { name: 'Munisa', score: '1520', uni: 'UChicago', uniLogo: '/images/universities/uChicago_university.png', scholarship: 'Full Ride', photo: '/images/univeristy-students/munisa-uchicago.png', quote: 'Preparing for SAT gave me more than a 1520 — it gave me community, support, and belief in myself.' },
      { name: 'Oleh', score: '1520', uni: 'Dartmouth', uniLogo: '/images/universities/dartmouth_university.png', scholarship: 'Full Ride', photo: '/images/univeristy-students/oleh-darmouth.png', quote: 'I never thought online courses could give such amazing results. SATashkent proved me wrong.' },
      { name: 'Nia', score: '1500', uni: 'Cornell University', uniLogo: '/images/universities/cornell_university.png', scholarship: 'Full tuition', photo: '/images/univeristy-students/nia-cornell.png', quote: 'From Tajikistan, where SAT resources are limited — SATashkent made my dreams come true.' },
      {
        name: 'Ozodbek Eshboboev', score: '1500', uni: 'Amherst College', uniLogo: '/images/amherst_university.png', scholarship: 'Full Ride', photo: '/images/univeristy-students/ozodbek-amherst.png',
        quote: 'I grew up in Sergeli, Tashkent. This fall I begin at Amherst College — the journey with SATashkent gave me a community that never let me walk alone.',
        info: "I'm Ozodbek. I grew up in Sergeli, Tashkent, in a working-class family. In the summers, I helped my cousins raise cattle and enjoyed tandir go'sht in Kashkadarya. This fall (2025), I'll begin my first year at Amherst College, a well-known liberal arts college in Massachusetts, USA. I plan to study law, economics, and psychology. For the future, I'm considering corporate law, edtech, or management consulting. My journey with SATashkent began in 2023, when I studied with the legendary IVY Gang—where earning a 1500 on the SAT was just the beginning. I'm grateful to the SATashkent community for never letting me walk alone throughout the journey, and I hope to see more SATashkent students at Amherst. Cheers!"
      },
      { name: 'Oybek Akhmedov', score: '1510', uni: 'FLEX Program', uniLogo: '/images/universities/flex_programm.png', scholarship: 'Full tuition', photo: '/images/students/student_6.jpg', quote: 'Thanks to SATashkent I truly feel — You will never walk alone.' },
      { name: 'Behruz Ernazarov', score: '1400', uni: 'University of Arizona', uniLogo: '/images/universities/arizona_university.png', scholarship: 'Full Ride (EYUF)', photo: '/images/students/student_2.jpg', quote: 'From novice to expert in admissions in just three months.' },
      { name: 'Abdulaziz Sobirov', score: '1390', uni: 'Wabash College', uniLogo: '/images/universities/wabash_university.jpg', scholarship: 'Full tuition', photo: '/images/students/student_28.jpg', quote: 'SATashkent connected me with people who pushed me further.' }
    ]
  },
  CA: {
    lat: 43.65, lng: -79.38, name: 'Canada', flag: '🇨🇦', type: 'A', students: [
      { name: 'Najmitdin', score: '1510', uni: 'University of Toronto', uniLogo: '/images/universities/toronto_university.png', scholarship: 'Partial Scholarship', quote: 'Each time I visit, SATashkent welcomes me like home. I am now at U of Toronto, #21 in the world.' },
      { name: 'Ulugbek Boboqulov', score: 'Math 760', uni: 'University of Toronto', uniLogo: '/images/universities/toronto_university.png', scholarship: 'Partial tuition', quote: 'My mentors at SATashkent were more than team — they were friends and brothers.' }
    ]
  },
  KR: {
    lat: 37.57, lng: 126.98, name: 'South Korea', flag: '🇰🇷', type: 'A', students: [
      { name: 'Khurshid', score: '1530', uni: 'Yonsei University', uniLogo: '/images/universities/yonsei_university.png', scholarship: 'Partial Scholarship', quote: 'SATashkent is where I found my path to Korea.' },
      { name: 'Doniyor', score: '1500', uni: 'Seoul National University', uniLogo: '/images/universities/seoul-national_university.png', scholarship: 'Full tuition', quote: 'SATashkent pushed me to my limits and guided me through the application process.' },
      { name: 'Husan', score: '1480', uni: 'Korea University', uniLogo: '/images/universities/korea_university.png', scholarship: 'Full tuition', quote: 'Receiving the acceptance was one of the proudest moments of my life.' },
      { name: 'Javohir Yusupov', score: '1460', uni: 'Yonsei University', uniLogo: '/images/universities/yonsei_university.png', scholarship: 'Full tuition', quote: 'Since arriving in South Korea I have found far more opportunities than I ever expected.' },
      { name: 'Sherbek Astanov', score: '1450', uni: 'SKKU Samsung Scholarship', uniLogo: '/images/universities/skku_university.png', scholarship: 'Full Ride', quote: 'In less than 3 months my SAT was 1450. Teachers helped me apply to top Korean universities.' }
    ]
  },
  CN: {
    lat: 31.23, lng: 121.47, name: 'China/HK', flag: '🇨🇳', type: 'A', students: [
      { name: 'Adilkhan', score: '1520', uni: 'Lingnan University', uniLogo: '/images/universities/lingnan_university.png', scholarship: 'Full Ride', quote: 'SATashkent is one of the biggest contributors to everything I achieved.' },
      { name: 'Maftuna', score: '1500', uni: 'HKUST', uniLogo: '/images/universities/HKUST_university.png', scholarship: 'Full tuition', quote: 'I raised English from 640 to 710, Math 700 to 790. HKUST full tuition scholarship.' },
      { name: 'Dovudkhon Tojiev', score: '1500', uni: 'Duke Kunshan University', uniLogo: '/images/universities/dku_university.png', scholarship: 'Full tuition', quote: 'SATashkent turned uncertainty into confidence and success.' },
      { name: 'Avazbek Hamidov', score: '1490', uni: 'Duke Kunshan University', uniLogo: '/images/universities/dku_university.png', scholarship: 'Full tuition', quote: 'Despite two gap years and visa issues I never gave up — SATashkent never gave up on me.' },
      { name: 'Asalya', score: '1450', uni: 'Duke Kunshan University', uniLogo: '/images/universities/dku_university.png', scholarship: 'Full tuition', quote: 'Progress starts where comfort ends — SATashkent showed me that.' },
      { name: 'Fotima Murodova', score: '1420', uni: 'Duke Kunshan University', uniLogo: '/images/universities/dku_university.png', scholarship: 'Full tuition', quote: 'Our bond with SATashkent was so strong we celebrated its birthday together.' },
      { name: 'Shokhruh Muhiddinov', score: '1420', uni: 'NYU Shanghai', uniLogo: '/images/universities/nyu_university.png', scholarship: 'Full tuition', quote: 'I now teach SAT at SATashkent — giving back to the community that gave me so much.' },
      { name: 'Khojiakbar', score: '1420', uni: 'NYU Shanghai', uniLogo: '/images/universities/nyu_university.png', scholarship: 'Full tuition', quote: 'If you are ready to show up, SATashkent will meet you more than halfway.' },
      { name: 'Otabek Joraxonov', score: '1410', uni: 'NYU Shanghai', uniLogo: '/images/universities/nyu_university.png', scholarship: 'Full tuition', quote: 'SATashkent\'s global community connects us worldwide.' },
      { name: 'Ubaydulla Sunnatullaev', score: '1300', uni: 'Duke Kunshan University', uniLogo: '/images/universities/dku_university.png', scholarship: 'Full tuition', quote: 'Half the freshmen at DKU are from SATashkent. We used to study together.' },
      { name: 'Umidbek Nazarov', score: '—', uni: 'University of Hong Kong', uniLogo: '/images/universities/hku_university.png', scholarship: 'Full tuition', quote: 'I pursued AI and Data Science. SATashkent helped shape who I became.' }
    ]
  },
  AE: {
    lat: 25.20, lng: 55.27, name: 'UAE', flag: '🇦🇪', type: 'A', students: [
      { name: 'Zafar Khidoyatov', score: '1540', uni: 'NYU Abu Dhabi', uniLogo: '/images/universities/nyuad_university.png', scholarship: 'Full Ride', quote: 'SATashkent is a place where I made long-lasting connections.' },
      { name: 'Behruz Olimov', score: '1520', uni: 'NYU Abu Dhabi', uniLogo: '/images/universities/nyuad_university.png', scholarship: 'Full tuition', quote: 'Scored 1520, got IELTS 8.0, now studying Economics at NYUAD.' }
    ]
  },
  QA: {
    lat: 25.29, lng: 51.53, name: 'Qatar', flag: '🇶🇦', type: 'A', tooltip: 'Qatar — Carnegie Mellon Full Ride', students: [
      { name: 'Iroda', score: '1500', uni: 'Carnegie Mellon University', uniLogo: '/images/universities/carnegieMellon_university.avif', scholarship: 'Full Ride', quote: 'Accepted with a Full Ride to CMU Qatar.' },
      { name: 'Dayanch', score: '1500', uni: 'Lusail University', uniLogo: '/images/universities/lusail_university.png', scholarship: 'Full tuition', quote: 'Excited to start my journey in Qatar.' }
    ]
  },
  EU: {
    lat: 41.01, lng: 28.98, name: 'Europe', flag: '🌍', type: 'A', tooltip: 'Europe — Istanbul Technical University', students: [
      { name: 'Alsu', score: '1500', uni: 'Istanbul Technical University', uniLogo: '/images/universities/itu_university.png', scholarship: 'Full tuition', quote: 'Thanks to SATashkent, I am pursuing my dream in Istanbul.' }
    ]
  },
  SG: {
    lat: 1.35, lng: 103.82, name: 'Singapore', flag: '🇸🇬', type: 'A', tooltip: 'Singapore — UWC Full Ride', students: [
      { name: 'Shohjahon', score: '1300', uni: 'Singapore SPJ', uniLogo: '/images/universities/spj_university.jpg', scholarship: 'Full Ride', quote: 'Got accepted with Full Ride in Singapore!' }
    ]
  }
};
let activeCountryCode = null;
let activeStudentIdx = 0;
function getInitials(name) {
  if (name === 'Student' || name === 'Alumni') return name.slice(0, 2).toUpperCase();
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
function handleImageFallback(el, display) {
  if (!el) return;
  el.style.display = 'none';
  const sibling = el.nextElementSibling || el.nextSibling;
  if (sibling && sibling.style) sibling.style.display = display || 'block';
}
function showStudentCard(code, sIdx) {
  const card = document.getElementById('studentCard');
  const def = document.getElementById('cardDefault');
  const content = document.getElementById('cardContent');
  const country = countryData[code];
  const student = country.students[sIdx || 0];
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
    card.classList.remove('entering');
    card.classList.add('visible');
  }, 200);
}
