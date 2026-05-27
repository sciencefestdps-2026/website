const getBasePath = () =>
  window.location.pathname.includes("/pages/") ? ".." : ".";

const markActiveNavLink = () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a[data-page]").forEach((link) => {
    const isActive = link.dataset.page === currentPage;
    link.classList.toggle("active", isActive);
  });
};

const loadPartial = async (targetSelector, partialPath, basePath) => {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  try {
    const response = await fetch(partialPath);
    if (!response.ok) return;
    const html = await response.text();
    target.innerHTML = html.replaceAll("{{BASE}}", basePath);
  } catch (_error) {
    // Keep the page usable even if partial loading fails.
  }
};

const initNavToggle = () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (!navToggle || !navLinks) return;

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
};

const initModal = () => {
  const modal = document.getElementById("registration-modal");
  const openModalButtons = document.querySelectorAll("[data-open-modal]");
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  };

  if (!modal || !openModalButtons.length) return;

  openModalButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.classList.contains("modal-close")) {
      closeModal();
    }
  });
};

const initCountdown = () => {
  const countdown = document.querySelector(".countdown");
  if (!countdown) return;

  const targetDate = new Date(countdown.dataset.date);
  const updateCountdown = () => {
    const now = new Date();
    const diff = targetDate - now;
    const totalSeconds = Math.max(0, Math.floor(diff / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
};

const initStatCounters = () => {
  const statNumbers = document.querySelectorAll(".stat-number");
  if (!statNumbers.length) return;

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const numberEl = entry.target;
        const target = parseInt(numberEl.dataset.target, 10);
        let current = 0;
        const increment = Math.max(1, Math.floor(target / 60));

        const update = () => {
          current = Math.min(target, current + increment);
          numberEl.textContent = current;
          if (current < target) requestAnimationFrame(update);
        };

        update();
        observer.unobserve(numberEl);
      });
    },
    { threshold: 0.6 }
  );

  statNumbers.forEach((el) => {
    counterObserver.observe(el);
  });
};

const initRevealAnimations = () => {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });
};

const initFaqAccordion = () => {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });
};

const initParticleCanvas = () => {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let particles = [];

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const createParticles = () => {
    particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      speed: Math.random() * 0.6 + 0.2,
      alpha: Math.random() * 0.5 + 0.3
    }));
  };

  const animateParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.y -= particle.speed;
      if (particle.y < 0) particle.y = canvas.height + 10;
      ctx.beginPath();
      ctx.fillStyle = `rgba(95, 175, 122, ${particle.alpha})`;
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(animateParticles);
  };

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });

  resizeCanvas();
  createParticles();
  animateParticles();
};

const initPageFeatures = () => {
  initNavToggle();
  initModal();
  initCountdown();
  initStatCounters();
  initRevealAnimations();
  initFaqAccordion();
  initParticleCanvas();
};

const initLayout = async () => {
  const basePath = getBasePath();
  await Promise.all([
    loadPartial("#site-header", `${basePath}/assets/includes/header.html`, basePath),
    loadPartial("#site-footer", `${basePath}/assets/includes/footer.html`, basePath)
  ]);
  markActiveNavLink();
};

document.addEventListener("DOMContentLoaded", async () => {
  await initLayout();
  initPageFeatures();
});
