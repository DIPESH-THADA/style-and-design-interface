// ===== Payment Method Selection =====
const paypalBtn = document.getElementById("paypal-btn");
const cardBtn = document.getElementById("card-btn");
const cardDetails = document.getElementById("card-details");

if (paypalBtn && cardBtn && cardDetails) {
  paypalBtn.addEventListener("click", function (e) {
    e.preventDefault();
    cardDetails.style.display = "none";
    cardBtn.classList.remove("active");
    this.classList.add("active");
  });

  cardBtn.addEventListener("click", function (e) {
    e.preventDefault();
    cardDetails.style.display = "block";
    paypalBtn.classList.remove("active");
    this.classList.add("active");
  });
}

// ===== Form Submission =====
const payBtn = document.getElementById("pay");
if (payBtn) {
  payBtn.addEventListener("click", function (e) {
    e.preventDefault();
    alert("Thank you for your purchase! This is a demo.");
    // In real implementation, form would be submitted here
  });
}

// ===== Update Year in Footer =====
const yearElement = document.querySelector(".year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ===== Footer Dropdown Animation & Icon Toggle =====
const collapseButtons = document.querySelectorAll('[data-toggle="collapse"]');
collapseButtons.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    const target = this.getAttribute("data-target");
    if (target) {
      const collapseElement = document.querySelector(target);
      if (collapseElement) {
        // Toggle the show class
        collapseElement.classList.toggle("show");

        // Update aria-expanded
        const isExpanded = collapseElement.classList.contains("show");
        this.setAttribute("aria-expanded", isExpanded);

        // Toggle chevron icon
        const icon = this.querySelector("i");
        if (icon) {
          icon.classList.toggle("fa-chevron-down");
          icon.classList.toggle("fa-chevron-up");
        }
      }
    }
  });
});

// ===== Navbar Toggle for Mobile Menu =====
const navbarToggler = document.querySelector(".navbar-toggler");
const navbarCollapse = document.getElementById("navbarNav");

if (navbarToggler && navbarCollapse) {
  navbarToggler.addEventListener("click", function () {
    navbarCollapse.classList.toggle("show");
    this.setAttribute(
      "aria-expanded",
      this.getAttribute("aria-expanded") === "true" ? "false" : "true",
    );
  });

  // Close navbar when a link is clicked
  const navLinks = navbarCollapse.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navbarCollapse.classList.remove("show");
      navbarToggler.setAttribute("aria-expanded", "false");
    });
  });
}
