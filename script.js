// NAV SCROLL
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// MOBILE NAV
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '70px';
  navLinks.style.right = '6%';
  navLinks.style.background = '#12121a';
  navLinks.style.padding = '1.5rem';
  navLinks.style.borderRadius = '12px';
  navLinks.style.border = '1px solid rgba(124,58,237,0.2)';
  navLinks.style.gap = '1rem';
});

// SMOOTH NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    if (navLinks.style.display === 'flex' && navLinks.style.flexDirection === 'column') {
      navLinks.style.display = 'none';
    }
  });
});

// REVEAL ON SCROLL
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => observer.observe(el));

// TYPED EFFECT
const roles = ['Full-Stack Developer', 'MERN Stack Engineer', 'Computer Science Graduate', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typed-role');

function typeEffect() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  if (!deleting) {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, deleting ? 60 : 90);
}
typeEffect();

// PARTICLES
function createParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 15) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
    p.style.opacity = (0.1 + Math.random() * 0.3).toString();
    container.appendChild(p);
  }
}
createParticles();

// SKILL BAR ANIMATION
const skillFills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.getAttribute('data-width');
    }
  });
}, { threshold: 0.5 });
skillFills.forEach(f => skillObserver.observe(f));

// CONTACT FORM — submits to Formspree
const form = document.getElementById('contact-form');
form?.addEventListener('submit', async e => {
  e.preventDefault();

  const btn = form.querySelector('.form-submit');
  const originalHTML = btn.innerHTML;

  // Show loading state
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; Sending...';
  btn.style.opacity = '0.8';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (response.ok) {
      btn.innerHTML = '<i class="fas fa-check-circle"></i>&nbsp; Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #059669, #047857)';
      btn.style.opacity = '1';
      form.reset();
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    } else {
      const data = await response.json();
      const errMsg = data?.errors?.map(err => err.message).join(', ') || 'Submission failed.';
      btn.innerHTML = '<i class="fas fa-times-circle"></i>&nbsp; ' + errMsg;
      btn.style.background = 'linear-gradient(135deg, #dc2626, #991b1b)';
      btn.style.opacity = '1';
      btn.disabled = false;
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
      }, 4000);
    }
  } catch (err) {
    btn.innerHTML = '<i class="fas fa-times-circle"></i>&nbsp; Network error. Try again.';
    btn.style.background = 'linear-gradient(135deg, #dc2626, #991b1b)';
    btn.style.opacity = '1';
    btn.disabled = false;
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
    }, 4000);
  }
});

// COUNTER ANIMATION
function animateCount(el, target) {
  let count = 0;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(interval); }
    el.textContent = count + (el.dataset.suffix || '');
  }, 40);
}
const counters = document.querySelectorAll('.stat-num[data-target]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target, +entry.target.dataset.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));
