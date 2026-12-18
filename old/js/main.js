// ONE LINK — global.one-link.net
(function () {
  // Mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // Highlight active nav link based on current page
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var servicePages = ["services.html", "services-dc-construction.html", "services-operations.html", "services-maintenance.html", "services-network.html"];
  var isServicePage = servicePages.indexOf(page) !== -1;
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").toLowerCase();
    if (href === page || (page === "" && href === "index.html")) {
      a.classList.add("active");
    }
  });
  // Mark Services dropdown as active on service pages
  var dropdown = document.querySelector(".nav-dropdown");
  if (dropdown && isServicePage) {
    dropdown.classList.add("active");
    dropdown.querySelectorAll(".dropdown-menu a").forEach(function (a) {
      if ((a.getAttribute("href") || "").toLowerCase() === page) {
        a.classList.add("active");
      }
    });
  }
  // Mobile: tap to expand Services submenu
  var dropToggle = document.querySelector(".nav-dropdown > .drop-toggle");
  if (dropToggle && dropdown) {
    dropToggle.addEventListener("click", function (e) {
      if (window.matchMedia("(max-width: 820px)").matches) {
        e.preventDefault();
        dropdown.classList.toggle("open");
      }
    });
  }

  // Scroll reveal animation
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
  });
})();
