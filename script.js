// Waqas Ahmad — Portfolio Website interactions

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => nav.classList.remove("open"))
);

// Project filter: All / Web / Software / Database
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const type = btn.dataset.filter;
    projects.forEach(p => {
      p.classList.toggle("hidden", type !== "all" && p.dataset.type !== type);
    });
  });
});

// Reveal sections as they scroll into view
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll("section, .card, .timeline-item").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
