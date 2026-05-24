// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');

  if (toggle) {
    toggle.addEventListener('click', function() {
      nav.classList.toggle('active');
    });
  }

  // Mobile dropdown
  document.querySelectorAll('.dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });

  // FAQ toggle
  document.querySelectorAll('.faq-question').forEach(question => {
    const answer = question.nextElementSibling;
    if (answer) answer.style.display = 'none';

    question.addEventListener('click', function() {
      const ans = this.nextElementSibling;
      const isOpen = ans.style.display === 'block';
      document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
      ans.style.display = isOpen ? 'none' : 'block';
    });
  });

  // Contact form
  const form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for contacting All American Overhead Garage Door! We will get back to you within 24 hours.');
      form.reset();
    });
  }
});
