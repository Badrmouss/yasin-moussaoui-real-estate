// =========================================================
// YASIN MOUSSAOUI REAL ESTATE
// Website Interactions
// =========================================================


// =========================================================
// 01. MOBILE MENU
// =========================================================

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-menu a");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
      "aria-expanded",
      isOpen ? "true" : "false"
    );

    document.body.classList.toggle("menu-open", isOpen);
  });
}


// Close mobile menu when a navigation link is clicked

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    document.body.classList.remove("menu-open");
  });
});


// Close mobile menu with Escape

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    mobileMenu?.classList.remove("active");
    menuToggle?.classList.remove("active");

    menuToggle?.setAttribute(
      "aria-expanded",
      "false"
    );

    document.body.classList.remove("menu-open");
  }
});


// =========================================================
// 02. SMOOTH SCROLLING
// =========================================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


// =========================================================
// 03. HEADER ON SCROLL
// =========================================================

const header = document.querySelector(".site-header");

if (header) {

  const updateHeader = () => {

    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  };

  window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
  );

  updateHeader();
}


// =========================================================
// 04. REVEAL ELEMENTS ON SCROLL
// =========================================================

const revealElements = document.querySelectorAll(
  ".intro-content, .about-content, .section-heading, .service-row, .experience-item, .property, .testimonial-inner, .contact-content"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

}


// =========================================================
// 05. CURRENT YEAR
// =========================================================

const yearElements = document.querySelectorAll(
  ".footer-bottom"
);

yearElements.forEach((element) => {

  const currentYear = new Date().getFullYear();

  element.innerHTML = element.innerHTML.replace(
    "© 2026",
    `© ${currentYear}`
  );

});
