document.addEventListener('DOMContentLoaded', () => {
  const planet = document.getElementById('hero-planet');

  // Efecto parallax suave en el planeta del Hero
  if (planet) {
    window.addEventListener('mousemove', (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 45;
      const y = (window.innerHeight / 2 - e.clientY) / 45;
      planet.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
});