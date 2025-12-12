// ====================================================================
// NAVBAR SHRINK ON SCROLL
// ====================================================================
function navbarShrink() {
    const navbar = document.querySelector("#mainNav");
    if (!navbar) return;

    if (window.scrollY === 0) {
        navbar.classList.remove("navbar-shrink");
    } else {
        navbar.classList.add("navbar-shrink");
    }
}

// ====================================================================
// DOM READY
// ====================================================================
window.addEventListener("DOMContentLoaded", () => {

    // Show Xmas modal automatically when the site loads
    const xmasModalEl = document.getElementById("xmasilicone");
    if (xmasModalEl) {
        const xmasModal = new bootstrap.Modal(xmasModalEl);
        xmasModal.show();
    }

    // Navbar shrink on load
    navbarShrink();

    // Navbar shrink on scroll
    document.addEventListener("scroll", navbarShrink);

    // Activate scrollspy
    const mainNav = document.querySelector("#mainNav");
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: "#mainNav",
            offset: 74,
        });
    }

    // Close responsive menu on link click
    const navbarToggler = document.querySelector(".navbar-toggler");
    document.querySelectorAll("#navbarResponsive .nav-link").forEach(item => {
        item.addEventListener("click", () => {
            if (window.getComputedStyle(navbarToggler).display !== "none") {
                navbarToggler.click();
            }
        });
    });
});
