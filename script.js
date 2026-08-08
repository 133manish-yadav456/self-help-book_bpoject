// MindGrow interactions: menu, section navigation, FAQ and contact form.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }),
);

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const updateNavigation = () => {
  navbar.classList.toggle("scrolled", window.scrollY > 16);
  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 130) current = section.id;
  });
  navItems.forEach((link) =>
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`,
    ),
  );
};
window.addEventListener("scroll", updateNavigation, { passive: true });
updateNavigation();

document.querySelectorAll(".faq-item button").forEach((button) =>
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const wasOpen = item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("active");
      faq.querySelector("button").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
    }
  }),
);

const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    }),
  { threshold: 0.12 },
);
document
  .querySelectorAll(".reveal")
  .forEach((element) => revealObserver.observe(element));

const form = document.querySelector(".contact-form");
const status = document.querySelector(".form-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    status.textContent =
      "Please complete all fields with a valid email address.";
    status.style.color = "#b44a3d";
    form.reportValidity();
    return;
  }
  status.textContent = "Thank you! Your message has been sent.";
  status.style.color = "#547360";
  form.reset();
});
