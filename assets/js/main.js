(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const path = (location.pathname || "").toLowerCase();
  document.querySelectorAll(".site-nav .nav-link").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    const isActive =
      (href.endsWith("/index.html") && (path.endsWith("/") || path.endsWith("/index.html"))) ||
      (href.startsWith("./pages/") && path.endsWith(href.replace("./", "/")));

    if (isActive) a.classList.add("is-active");
    else a.classList.remove("is-active");
  });
})();

