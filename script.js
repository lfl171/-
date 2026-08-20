// ===== 导航滚动效果 =====
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== 跑马灯：复制内容保证无缝循环 =====
const ribbon = document.getElementById('ribbonTrack');
if (ribbon) {
  ribbon.innerHTML = ribbon.innerHTML + ribbon.innerHTML;
}

// ===== 英雄区飘落花瓣 =====
const petalsBox = document.getElementById('petals');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function spawnPetals() {
  if (!petalsBox || reduceMotion) return;
  const colors = ['#e8b4b8', '#f3d9d6', '#c97b7b', '#e8a87c'];
  const count = 16;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[i % colors.length];
    p.style.width = p.style.height = (8 + Math.random() * 12) + 'px';
    p.style.animationDuration = (6 + Math.random() * 6) + 's';
    p.style.animationDelay = (Math.random() * 6) + 's';
    p.style.opacity = 0.4 + Math.random() * 0.4;
    petalsBox.appendChild(p);
  }
}
spawnPetals();

// ===== 订阅表单 =====
function subscribe(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = '✓ 已收到，我们会尽快联系你';
  btn.style.background = 'linear-gradient(135deg, #6e7d5a, #9ca886)';
  e.target.reset();
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
  }, 3200);
  return false;
}
window.subscribe = subscribe;

// ===== 滚入动画 =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(
  '.section-head, .story-copy, .story-img, .bouquet-card, .service-card, .subscribe-form, .subscribe-copy, .gallery-item, .review-card, .course-copy, .course-art, .cta-final-inner'
).forEach((el) => {
  el.classList.add('reveal');
  io.observe(el);
});

// ===== 平滑锚点 =====
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1) {
      const t = document.querySelector(id);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  });
});
