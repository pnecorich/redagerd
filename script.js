(() => {
  const header = document.getElementById("header");
  const progressBar = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const navDrawer = document.getElementById("navDrawer");
  const navClose = document.getElementById("navClose");
  const navBackdrop = document.getElementById("navBackdrop");
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky Header + Progress Bar + Parallax
  const parallaxEls = document.querySelectorAll(".parallax");
  let ticking = false;

  const updateScroll = () => {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 36);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;

    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.speed || "0");
      el.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });
  updateScroll();

  // Drawer Controls
  const toggleMenu = (open) => {
    navDrawer.classList.toggle("open", open);
    navBackdrop.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  };
  menuToggle.addEventListener("click", () => toggleMenu(true));
  navClose.addEventListener("click", () => toggleMenu(false));
  navBackdrop.addEventListener("click", () => toggleMenu(false));

  // Smooth Scroll (easeOutQuint)
  let scrollRaf = null;
  const smoothScrollTo = (targetY, duration = 900) => {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    const startY = window.pageYOffset;
    const diff = targetY - startY;
    let startTime = null;

    const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
    const step = (now) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      window.scrollTo(0, startY + diff * easeOutQuint(progress));
      scrollRaf = progress < 1 ? requestAnimationFrame(step) : null;
    };
    scrollRaf = requestAnimationFrame(step);
  };

  ["wheel", "touchstart", "keydown"].forEach((evt) => {
    window.addEventListener(evt, () => {
      if (scrollRaf) {
        cancelAnimationFrame(scrollRaf);
        scrollRaf = null;
      }
    }, { passive: true });
  });

  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      toggleMenu(false);
      const offset = header.offsetHeight + 8;
      const targetY = target.getBoundingClientRect().top + window.pageYOffset - offset;
      smoothScrollTo(Math.max(targetY, 0), 900);
    });
  });

  // 3D Tilt & Cursor Shine Hover
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // Staggered Scroll Reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        let i = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${i * 55}ms`;
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
            i++;
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
})();