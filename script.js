document.addEventListener("DOMContentLoaded", () => {
  // ===== MENU MOBILE =====
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }

  // ===== SMOOTH SCROLL =====
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetHref = link.getAttribute("href");

      if (targetHref && targetHref.startsWith("#")) {
        const target = document.querySelector(targetHref);

        if (target) {
          e.preventDefault();
          nav?.classList.remove("show");

          const headerHeight = document.querySelector(".site-header")?.offsetHeight || 80;
          const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight + 2;

          window.scrollTo({
            top: targetTop,
            behavior: "smooth"
          });
        }
      }
    });
  });

  // ===== CAROUSEL =====
  const slides = Array.from(document.querySelectorAll(".carousel .slide"));
  const dots = Array.from(document.querySelectorAll(".carousel-dot"));
  const prevBtn = document.querySelector(".carousel-prev");
  const nextBtn = document.querySelector(".carousel-next");

  let currentIndex = 0;
  let autoSlide;

  function showSlide(index) {
    if (!slides.length) return;

    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    currentIndex = index;
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  function prevSlide() {
    showSlide(currentIndex - 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlide = setInterval(nextSlide, 5000);
  }

  function stopAutoSlide() {
    if (autoSlide) clearInterval(autoSlide);
  }

  if (slides.length) {
    showSlide(0);
    startAutoSlide();
  }

  prevBtn?.addEventListener("click", () => {
    prevSlide();
    startAutoSlide();
  });

  nextBtn?.addEventListener("click", () => {
    nextSlide();
    startAutoSlide();
  });

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.index);
      showSlide(index);
      startAutoSlide();
    });
  });

  // Pause khi hover
  const hero = document.querySelector(".hero");
  hero?.addEventListener("mouseenter", stopAutoSlide);
  hero?.addEventListener("mouseleave", startAutoSlide);
});