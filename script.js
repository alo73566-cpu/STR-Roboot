/* STR — Robot Trading Website */

/* ===== Counter Animation ===== */
function animateCounter(element, target, duration = 2000, suffix = '') {
  const start = 0;
  const increment = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + suffix;
  }, 16);
}

const stats = [
  { el: document.getElementById('stat-profit'), target: 24, suffix: '%' },
  { el: document.getElementById('stat-winrate'), target: 78, suffix: '%' },
  { el: document.getElementById('stat-users'), target: 12, suffix: 'k+' }
];

const observerOptions = { threshold: 0.5 };
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      stats.forEach(({ el, target, suffix }) => animateCounter(el, target, 2000, suffix));
      statsObserver.disconnect();
    }
  });
}, observerOptions);

const robotCard = document.querySelector('.robot-card');
if (robotCard) statsObserver.observe(robotCard);

/* ===== Navbar Scroll Effect ===== */
const navbar = document.querySelector('.navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 100) {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.8)';
    navbar.style.boxShadow = 'none';
  }
  lastScroll = currentScroll;
});

/* ===== Mobile Menu Toggle ===== */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

/* ===== Pricing Card Selection & Modal ===== */
const buyButtons = document.querySelectorAll('.btn-buy');
const modal = document.getElementById('checkout-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalPackage = document.getElementById('modal-package');
const modalPrice = document.getElementById('modal-price');
const checkoutForm = document.getElementById('checkout-form');

let selectedPackage = { name: '', price: 0 };

buyButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedPackage.name = btn.dataset.package;
    selectedPackage.price = parseInt(btn.dataset.price, 10);

    if (modalPackage) modalPackage.textContent = `الباقة المختارة: ${selectedPackage.name}`;
    if (modalPrice) modalPrice.textContent = `المبلغ: $${selectedPackage.price}`;
    if (modal) modal.style.display = 'flex';
  });
});

function closeModal() {
  if (modal) modal.style.display = 'none';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

/* Close modal with Escape key */
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* Checkout Form Submit */
if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(checkoutForm);
    const data = Object.fromEntries(formData.entries());

    const btn = checkoutForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'جاري المعالجة...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'تم الدفع بنجاح ✓';
      btn.style.background = '#34c759';

      setTimeout(() => {
        closeModal();
        checkoutForm.reset();
        btn.textContent = originalText;
        btn.style.background = '#1d1d1f';
        btn.disabled = false;
        alert(`شكراً لشرائك باقة ${selectedPackage.name}! سيتم إرسال مفتاح التفعيل إلى بريدك الإلكتروني ${data.email}.`);
      }, 1200);
    }, 1500);
  });
}

/* ===== Smooth Scroll for Anchor Links ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});