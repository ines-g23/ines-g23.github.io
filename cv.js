console.log('loading.js')
console.log(`body has ${document.body.childElementCount} children`)

window.addEventListener('load', () => {
  const sections = document.querySelectorAll('.layout section');
  sections.forEach((section, index) => {
    section.style.animation = 'fadeInUp 0.6s ease forwards';
    section.style.animationDelay = `${index * 0.15}s`;
  });
});  