// Smooth scroll effect (optional enhancement)
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Highlight active section on scroll
window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let links = document.querySelectorAll("nav ul li a");

  sections.forEach((sec, i) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;

    if (top >= offset && top < offset + height) {
      links.forEach(link => link.classList.remove("active"));
      if (links[i]) links[i].classList.add("active");
    }
  });
});