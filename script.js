// 1
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
}, { threshold: 0.2 });
fadeEls.forEach(el => observer.observe(el));

// 2
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.style.background = 'rgba(255,255,255,0.98)';
    header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
  } else {
    header.style.background = 'rgba(255,255,255,0.95)';
    header.style.boxShadow = 'none';
  }
});


// 3
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
  });
});

// 4
const aboutTitle = document.querySelector('.about-text h2');
if (aboutTitle) {
  const text = aboutTitle.textContent;
  aboutTitle.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      aboutTitle.textContent += text.charAt(i);
      i++;
      setTimeout(type, 60);
    }
  }
  setTimeout(type, 800);
}

// 5
const ingredients = document.querySelectorAll('.ingredient-card');
ingredients.forEach((card, i) => {
  card.style.opacity = 0;
  setTimeout(() => {
    card.style.transition = 'opacity 1s ease, transform 1s ease';
    card.style.opacity = 1;
    card.style.transform = 'translateY(0)';
  }, i * 200 + 400);
});

// 6
function floatingBubbles() {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  bubble.style.left = Math.random() * 100 + 'vw';
  bubble.style.animationDuration = 4 + Math.random() * 6 + 's';
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 8000);
}
setInterval(floatingBubbles, 1000);

// 7
window.addEventListener('scroll', () => {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    if (window.scrollY > 400) {
      btn.style.background = '#000';
      btn.style.color = '#fff';
    } else {
      btn.style.background = '';
      btn.style.color = '';
    }
  });
});

// 8
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = contactForm.querySelector('input[name="name"]').value.trim();
    const email = contactForm.querySelector('input[name="email"]').value.trim();
    const message = contactForm.querySelector('textarea[name="message"]').value.trim();

    if (!name || !email || !message) {
      alert('Пожалуйста, заполните все поля.');
      return;
    }

    alert('Спасибо! Ваша заявка успешно отправлена 💌');
    contactForm.reset();
  });
}

// 9
const aboutText = document.querySelector('.about-text p');
const textContent = aboutText.textContent;
aboutText.textContent = '';
let i = 0;
function typeText() {
  if (i < textContent.length) {
    aboutText.textContent += textContent.charAt(i);
    i++;
    setTimeout(typeText, 25);
  }
}
window.addEventListener('scroll', () => {
  const rect = aboutText.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100 && i === 0) {
    typeText();
  }
});




// 10
const style = document.createElement('style');
style.innerHTML = `
.bubble {
  position: fixed;
  bottom: -10px;
  width: 8px;
  height: 8px;
  background: rgba(0,0,0,0.1);
  border-radius: 50%;
  animation: rise linear forwards;
  z-index: 0;
}
@keyframes rise {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-100vh); opacity: 0; }
}
`;
document.head.appendChild(style);

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('active');
});