// Shared JS for navigation and small helpers

// Smooth scroll for same-page anchors (optional)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

function resolvePath(relativeInPages, relativeFromRoot) {
  // Works whether current doc is at /index.html or /pages/*.html
  const path = window.location.pathname.replace(/\\\\/g, '/');
  return /\/pages\//.test(path) ? relativeInPages : relativeFromRoot;
}

// Explicit helpers to navigate between app pages
window.gotoCadastro = function() {
  window.location.href = resolvePath('./cadastro.html', './pages/cadastro.html');
}

window.gotoQuiz = function() {
  window.location.href = resolvePath('./quiz.html', './pages/quiz.html');
}