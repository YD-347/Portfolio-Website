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

  // Contact form logic
  const form = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      // Validation
      if (!name || !email || !message) {
        formMessage.style.color = "red";
        formMessage.textContent = "⚠ Please fill out all fields!";
        return;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
      if (!email.match(emailPattern)) {
        formMessage.style.color = "red";
        formMessage.textContent = "⚠ Please enter a valid email address!";
        return;
      }

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });

        const data = await response.json();
        if (response.ok) {
          formMessage.style.color = "green";
          formMessage.textContent = data.message || "✅ Your message has been sent!";
          form.reset();
        } else {
          formMessage.style.color = "red";
          formMessage.textContent = data.message || "❌ Something went wrong. Please try again later.";
        }
      } catch (error) {
        formMessage.style.color = "red";
        formMessage.textContent = "❌ Something went wrong. Please try again later.";
        console.error("Fetch error:", error);
      }
    });
  }
});
document.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--x', e.clientX + 'px');
    document.body.style.setProperty('--y', e.clientY + 'px');
});
document.addEventListener('DOMContentLoaded', () => {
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

    const fadeElems = document.querySelectorAll('.fade-in');
    const observerOptions = {
        root: null,
        threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, observer) => {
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