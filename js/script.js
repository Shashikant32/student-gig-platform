/* ============================================================
   Funngro — Main JavaScript
   ============================================================ */

// ---- Navbar Scroll Effect --------------------------------
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  // Navbar
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }
  // Scroll-to-top button
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }
});

// ---- Scroll To Top ---------------------------------------
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- Hamburger Mobile Menu --------------------------------
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ---- AOS — Animate on Scroll ----------------------------
function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ---- Counter Animation -----------------------------------
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    const value = Math.floor(eased * target);
    el.textContent = (value >= 1000 ? (value / 1000).toFixed(value % 1000 === 0 ? 0 : 1) + 'k' : value) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ---- Tab Switcher (Services page) -----------------------
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const content = document.getElementById(target);
      if (content) content.classList.add('active');
    });
  });
}

// ---- FAQ Accordion ---------------------------------------
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ---- Search Filter (Projects page) ----------------------
function initSearchFilter() {
  const searchInput = document.querySelector('.filter-search input');
  const gigCards = document.querySelectorAll('.gig-card[data-search]');
  if (!searchInput || !gigCards.length) return;

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    gigCards.forEach(card => {
      const text = card.getAttribute('data-search').toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

// ---- Category Filter (Projects page) --------------------
function initCategoryFilter() {
  const checkboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
  if (!checkboxes.length) return;

  checkboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      const checked = [...checkboxes].filter(c => c.checked).map(c => c.value);
      const gigCards = document.querySelectorAll('.gig-card[data-category]');
      gigCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        card.style.display = (checked.length === 0 || checked.includes(cat)) ? '' : 'none';
      });
    });
  });
}

// ---- Toast Notification ----------------------------------
function showToast(message = 'Done!') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- Apply to Gig ----------------------------------------
document.addEventListener('click', (e) => {
  const applyBtn = e.target.closest('[data-apply]');
  if (applyBtn) {
    e.preventDefault();
    const gigName = applyBtn.getAttribute('data-apply') || 'this gig';
    showToast(`✅ Applied to "${gigName}" successfully!`);
  }
});

// ---- Newsletter Form ------------------------------------
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('🎉 You\'re subscribed! Check your email.');
    newsletterForm.reset();
  });
}

// ---- Contact / Get Started Form -------------------------
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Message sent! We\'ll get back to you shortly.');
    contactForm.reset();
  });
}

// ---- Smooth Scroll for anchor links ----------------------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- Sticky Active Nav Link ----------------------------
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href*="#"]');
  if (!sections.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.style.color = link.href.includes(current) ? 'var(--orange)' : '';
    });
  });
}

// ---- Gig Card Thumbnail Hover Effect ---------------------
document.querySelectorAll('.gig-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-6px)';
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// ---- Init All -------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initAOS();
  initCounters();
  initTabs();
  initFAQ();
  initSearchFilter();
  initCategoryFilter();
  initActiveNav();
});
