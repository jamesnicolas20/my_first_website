const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const scrollTopButton = document.getElementById('scrollTop');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '☾' : '☼';

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  if (nextTheme === 'dark') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', 'light');
  localStorage.setItem('portfolio-theme', nextTheme);
  themeToggle.textContent = nextTheme === 'light' ? '☾' : '☼';
});

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  let valid = true;
  const fields = [...contactForm.querySelectorAll('input, textarea')];
  fields.forEach(field => {
    const fieldValid = field.checkValidity() && field.value.trim() !== '';
    field.classList.toggle('invalid', !fieldValid);
    if (!fieldValid) valid = false;
  });
  if (!valid) {
    formMessage.textContent = 'Please complete every field with valid information before submitting.';
    formMessage.classList.remove('success');
    return;
  }
  formMessage.textContent = 'Thank you! The form passed validation. This is a front-end demo, so your message has not been sent.';
  formMessage.classList.add('success');
  contactForm.reset();
  fields.forEach(field => field.classList.remove('invalid'));
});

contactForm.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('input', () => field.classList.remove('invalid'));
});

window.addEventListener('scroll', () => {
  scrollTopButton.classList.toggle('visible', window.scrollY > 450);
  const sections = [...document.querySelectorAll('main section[id]')];
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});
scrollTopButton.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

const roles = ['Web Developer', 'Software Engineer'];
let roleIndex = 0;
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  document.getElementById('roleText').textContent = roles[roleIndex];
}, 2600);

document.getElementById('year').textContent = new Date().getFullYear();
