
// ===================================
// 1. MOBILE NAVIGATION MENU
// ===================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open and close the navigation menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ===================================
// 2. ACTIVE NAVIGATION HIGHLIGHT
// ===================================

const sections = document.querySelectorAll("section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active-link");

        }

    });

});


// ===================================
// 3. BACK TO TOP BUTTON
// ===================================

const backToTop = document.getElementById("back-to-top");

// Show button when scrolling down
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

// Return to the top when clicked
backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// ===================================
// 4. SCROLL REVEAL ANIMATION
// ===================================

// Select elements that will appear while scrolling
const revealElements = document.querySelectorAll(
    ".section, .skill-card, .project-card, .education-card"
);

// Add reveal class to selected elements
revealElements.forEach(function (element) {

    element.classList.add("reveal");

});

// Observe elements when they enter the screen
const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

// Start observing each element
revealElements.forEach(function (element) {

    observer.observe(element);

});


// ===================================
// 5. CONSOLE MESSAGE
// ===================================

console.log("Welcome to Jeizel N. Kiseo's Portfolio!");
