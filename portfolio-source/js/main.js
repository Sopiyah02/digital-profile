// Highlights the nav link of the section you are currently viewing.
var links = document.querySelectorAll('.links a');
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      links.forEach(function (l) {
        l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(function (s) { observer.observe(s); });
