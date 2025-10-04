// public/script.js

document.addEventListener("DOMContentLoaded", () => {
  // Fade-in effect
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll(".fade-in").forEach(el => {
    observer.observe(el);

    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add("visible");
    }
  });
});
document.addEventListener('DOMContentLoaded', () => {

    // --- Mousemove effect for background gradient ---
    document.addEventListener('mousemove', (e) => {
        document.body.style.setProperty('--x', e.clientX + 'px');
        document.body.style.setProperty('--y', e.clientY + 'px');
    });

    // --- Certificate Lightbox Functionality ---
    const thumbnails = document.querySelectorAll('.cert-thumbnail');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeBtn = document.querySelector('.close-btn');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const fullSrc = thumb.getAttribute('data-full-src');
            lightboxImage.setAttribute('src', fullSrc);
            lightboxModal.classList.add('visible');
        });
    });

    const closeModal = () => {
        lightboxModal.classList.remove('visible');
    };

    closeBtn.addEventListener('click', closeModal);

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeModal();
        }
    });

    // --- Scroll Fade-In Animation Functionality ---
    const fadeElems = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null,
        threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElems.forEach(elem => {
        observer.observe(elem);
    });
});