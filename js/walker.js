// Decorative walker: visible only while the Selected Projects section is on screen.
// Pure enhancement; the page is complete without it.

export function init() {
  const walker = document.querySelector('.walker');
  const section = document.getElementById('projects');
  if (!walker || !section || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(([entry]) => {
    walker.classList.toggle('is-active', entry.isIntersecting);
  });
  observer.observe(section);
}
