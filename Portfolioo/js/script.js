document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  animatedElements.forEach(el => {
    observer.observe(el);
  });
});

// Script de redirecionamento (exemplo para páginas separadas)

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) return; // deixa links internos funcionarem
      e.preventDefault();
      window.location.href = href;
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const starContainer = document.getElementById("stars-container");
  const numStars = 40;

  for (let i = 0; i < numStars; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 2}s`;
    starContainer.appendChild(star);
  }
})