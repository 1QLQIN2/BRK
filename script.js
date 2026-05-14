/* ─── Custom Cursor ─────────────────────────────────── */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    ring.style.width = '50px';
    ring.style.height = '50px';
    ring.style.borderColor = 'rgba(139,92,246,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '12px';
    cursor.style.height = '12px';
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.borderColor = 'rgba(255,255,255,0.4)';
  });
});

/* ─── Typing Animation ──────────────────────────────── */
const words = ['Crafting', 'Building', 'Designing', 'Shipping'];
let wi = 0, ci = 0, deleting = false;

function typeLoop() {
  const word = words[wi];
  if (!deleting) {
    if (ci < word.length) {
      document.getElementById('typed').textContent = word.slice(0, ++ci);
      setTimeout(typeLoop, 90);
    } else {
      deleting = true;
      setTimeout(typeLoop, 1800);
    }
  } else {
    if (ci > 0) {
      document.getElementById('typed').textContent = word.slice(0, --ci);
      setTimeout(typeLoop, 50);
    } else {
      deleting = false;
      wi = (wi + 1) % words.length;
      setTimeout(typeLoop, 300);
    }
  }
}
typeLoop();

/* ─── Scroll: Header + Reveal + Skill Bars ──────────── */
function onScroll() {
  // Sticky header style
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);

  // Scroll reveal
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('active');
    }
  });

  // Animate skill bars when visible
  document.querySelectorAll('.skill-fill').forEach(el => {
    if (el.closest('.reveal').classList.contains('active')) {
      el.style.width = el.dataset.width + '%';
    }
  });
}

window.addEventListener('scroll', onScroll);
onScroll(); // run once on load

/* ─── Mobile Menu ───────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const backdrop = document.getElementById('mobile-menu-backdrop');
const closeBtn = document.getElementById('mobile-menu-close');

function openMenu() {
  mobileMenu.classList.add('open');
  backdrop.classList.add('open');
  hamburger.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  backdrop.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
backdrop.addEventListener('click', closeMenu);

// Close menu when a nav link is clicked
document.querySelectorAll('.mobile-nav-link, .mobile-hire').forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ─── Contact Form ──────────────────────────────────── */
const form = document.getElementById('contact-form');
const btnText = document.getElementById('btn-text');
const submitBtn = document.getElementById('form-submit');
const successMsg = document.getElementById('form-success');
const errorMsg = document.getElementById('form-error');

form.addEventListener('submit', async e => {
  e.preventDefault();

  // Loading state
  btnText.textContent = 'Sending...';
  submitBtn.disabled = true;
  successMsg.style.display = 'none';
  errorMsg.style.display = 'none';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      btnText.textContent = 'Message sent ✓';
      successMsg.style.display = 'block';
      form.reset();
      setTimeout(() => {
        btnText.textContent = 'Send message →';
        submitBtn.disabled = false;
      }, 4000);
    } else {
      throw new Error('Failed');
    }
  } catch {
    btnText.textContent = 'Send message →';
    submitBtn.disabled = false;
    errorMsg.style.display = 'block';
  }
});

/* ─── Loading Screen ────────────────────────────────── */
(function () {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loader-bar');

  // Lock scroll during load
  document.body.classList.add('loading');

  let progress = 0;

  // Smoothly animate the bar to 100% over ~2 seconds
  const interval = setInterval(() => {
    // Accelerate slowly then finish fast
    const step = progress < 70 ? 1.8 : progress < 90 ? 0.8 : 1.5;
    progress = Math.min(progress + step, 100);
    bar.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(interval);
      // Short pause at 100% then fade out
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
      }, 400);
    }
  }, 30);

  // Safety net — hide after 4s no matter what
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 4000);
})();

/* ─── Theme Toggle ──────────────────────────────────── */
const themeToggle = document.getElementById('theme-toggle');
const mobileThemeToggle = document.getElementById('mobile-theme-toggle');

// Always default to dark mode — only go light if user explicitly chose it
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
  document.body.classList.add('light');
} else {
  // Dark mode is the default — clear any stale value and mark as dark
  localStorage.setItem('theme', 'dark');
  themeToggle.classList.add('dark');
  mobileThemeToggle.classList.add('dark');
}

function toggleTheme() {
  const isLight = document.body.classList.contains('light');
  if (isLight) {
    document.body.classList.remove('light');
    themeToggle.classList.add('dark');
    mobileThemeToggle.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.classList.add('light');
    themeToggle.classList.remove('dark');
    mobileThemeToggle.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}

themeToggle.addEventListener('click', toggleTheme);
mobileThemeToggle.addEventListener('click', toggleTheme);
