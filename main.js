// THEME TOGGLE
const themeBtn = document.getElementById('theme-toggle');
let isDark = true;

function setTheme(dark) {
  isDark = dark;
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  themeBtn.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

const saved = localStorage.getItem('theme');
if (saved) {
  setTheme(saved === 'dark');
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  setTheme(false);
} else {
  setTheme(true);
}

themeBtn.addEventListener('click', () => setTheme(!isDark));

// MOBILE MENU
const menuBtn = document.getElementById('menu-btn');
const mobileNav = document.getElementById('mobile-nav');
menuBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

// TYPED TEXT
const phrases = [
  'Software Engineer',
  'Java Full Stack Developer',
  'CS Student @ Navkis',
  'Problem Solver',
  'Open to Opportunities'
];
let pi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  if (!typedEl) return;
  const cur = phrases[pi];
  typedEl.textContent = deleting ? cur.slice(0, ci--) : cur.slice(0, ci++);
  
  if (!deleting && ci > cur.length) {
    deleting = true;
    setTimeout(type, 1500);
    return;
  }
  if (deleting && ci < 0) {
    deleting = false;
    pi = (pi + 1) % phrases.length;
    ci = 0;
  }
  setTimeout(type, deleting ? 40 : 80);
}
type();

// SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// NAV ACTIVE STATE
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) {
      cur = s.id;
    }
  });
  navLinks.forEach(a => {
    if (a.getAttribute('href') === '#' + cur) {
      a.style.color = 'var(--accent)';
      a.style.fontWeight = '700';
    } else {
      a.style.color = '';
      a.style.fontWeight = '';
    }
  });
});

// CONTACT FORM
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    
    if (!name || !email || !message) {
      formMsg.textContent = 'Please fill in all fields.';
      formMsg.style.color = '#ef4444';
      formMsg.style.display = 'block';
      return;
    }
    
    formMsg.textContent = `Thanks ${name}! Your message has been received. I'll get back to you soon!`;
    formMsg.style.color = 'var(--accent)';
    formMsg.style.display = 'block';
    form.reset();
    
    setTimeout(() => {
      formMsg.style.display = 'none';
    }, 5000);
  });
}
