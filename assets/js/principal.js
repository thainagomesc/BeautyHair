// Principal (Home) page specific interactions
document.addEventListener('DOMContentLoaded', () => {
  // Quiz option toggle in the preview card
  document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', function () {
      this.parentNode.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
      this.classList.add('selected');
    });
  });

  // Reveal animation for cards when they enter viewport
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('fade-in-up');
    });
  }, observerOptions);

  document.querySelectorAll('.feature-card, .product-card').forEach(card => observer.observe(card));
});

