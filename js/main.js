const video = document.getElementById("promoVideo");
const playButton = document.getElementById("playButton");

playButton.addEventListener("click", () => {
  video.play();
  playButton.style.display = "none";
});

video.addEventListener("click", () => {
  if (!video.paused) {
    video.pause();
    playButton.style.display = "flex";
  }
});

const slides = document.querySelectorAll(".testimonial-slide");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    showSlide(currentIndex);
  });
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}, 5000);

const contactForm = document.getElementById("contactForm");
const modal = document.getElementById("successModal");
const closeModalBtn = document.getElementById("closeModal");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
});

closeModalBtn.addEventListener("click", function () {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  }
});

const themeToggle = document.createElement('div');
themeToggle.className = 'theme-toggle';
themeToggle.innerHTML = '<span id="themeIcon">🌙</span>';
document.body.appendChild(themeToggle);

const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
  let newTheme = theme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  updateThemeIcon(newTheme);
  
  createRipple(themeToggle);
});

function updateThemeIcon(theme) {
  const icon = document.getElementById('themeIcon');
  icon.textContent = theme === 'light' ? '🌙' : '☀️';
}

function createRipple(element) {
  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    width: 20px;
    height: 20px;
    animation: ripple 0.6s ease-out;
    pointer-events: none;
  `;
  element.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

document.querySelectorAll('.feature, .pricing-card, .testimonial-slide').forEach(el => {
  el.classList.add('scroll-reveal');
  observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

let lastScrollY = window.scrollY;
let ticking = false;

function updateParallax() {
  const scrolled = window.scrollY;
  const hero = document.querySelector('.hero');
  
  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
  
  ticking = false;
}

window.addEventListener('scroll', () => {
  lastScrollY = window.scrollY;
  
  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }
});

const animateCounter = (element, target, duration = 2000) => {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start);
    }
  }, 16);
};

const pricingObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const amounts = entry.target.querySelectorAll('.amount');
      amounts.forEach(amount => {
        const target = parseInt(amount.textContent);
        if (target > 0) {
          animateCounter(amount, target);
        }
      });
      pricingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const pricingSection = document.querySelector('.pricing');
if (pricingSection) {
  pricingObserver.observe(pricingSection);
}

function addTiltEffect(elements) {
  elements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    element.addEventListener('mouseleave', () => {
      element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
}

const featureCards = document.querySelectorAll('.feature');
const pricingCards = document.querySelectorAll('.pricing-card:not(.featured)');
addTiltEffect([...featureCards, ...pricingCards]);

const cursor = document.createElement('div');

const trail1 = document.createElement('div');
const trail2 = document.createElement('div');

[cursor, trail1, trail2].forEach((el, i) => {
  el.style.cssText = `
    position: fixed;
    width: ${20 + i * 20}px;
    height: ${20 + i * 20}px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(32,145,249,${0.6 - i * 0.15}), transparent);
    pointer-events: none;
    z-index: ${9998 - i};
    display: none;
  `;
  document.body.appendChild(el);
});

let mouseX = 0;
let mouseY = 0;

let t1X = 0, t1Y = 0;
let t2X = 0, t2Y = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.display = 'block';
  trail1.style.display = 'block';
  trail2.style.display = 'block';

  cursor.style.left = mouseX - 10 + 'px';
  cursor.style.top  = mouseY - 10 + 'px';
});

function animateTrail() {
  t1X += (mouseX - t1X) * 0.15;
  t1Y += (mouseY - t1Y) * 0.15;

  trail1.style.left = t1X - 20 + 'px';
  trail1.style.top  = t1Y - 20 + 'px';

  t2X += (mouseX - t2X) * 0.08;
  t2Y += (mouseY - t2Y) * 0.08;

  trail2.style.left = t2X - 30 + 'px';
  trail2.style.top  = t2Y - 30 + 'px';

  requestAnimationFrame(animateTrail);
}

animateTrail();

document.querySelectorAll('a, button, .dot').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
  });
});

window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        imageObserver.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);
  
  if (konamiCode.join('') === konamiSequence.join('')) {
    document.body.style.animation = 'rainbow 2s linear infinite';
    setTimeout(() => {
      document.body.style.animation = '';
    }, 5000);
  }
});

const style = document.createElement('style');
style.textContent = `
  @keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
  }
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

const partnersSection = document.querySelector('.partners');

const partnersObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      partnersSection.classList.add('show');
      partnersObserver.disconnect();
    }
  },
  { threshold: 0.35 }
);

partnersObserver.observe(partnersSection);

const revealSections = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

revealSections.forEach(section => {
  revealObserver.observe(section);
});

const canvas = document.getElementById("cursor-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

document.addEventListener("mousemove", (e) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.arc(e.clientX, e.clientY, 15, 0, Math.PI * 2);
  ctx.fillStyle = "red";
  ctx.fill();
});

document.addEventListener("DOMContentLoaded", () => {
  const cursor = document.getElementById("cursor-trail");
  if (!cursor) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function followMouse() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;

    cursor.style.left = currentX + "px";
    cursor.style.top = currentY + "px";

    requestAnimationFrame(followMouse);
  }

  followMouse();
});
