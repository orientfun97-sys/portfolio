/* =========================
   SELECTORS
========================= */

const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll("#navbar a");
const sections = document.querySelectorAll("section");
const hireBtn = document.querySelector(".hire-btn");
const form = document.getElementById("contactForm");
const popup = document.getElementById("popup");


/* =========================
   Smooth Scroll
========================= */

navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();

        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


/* =========================
   Scroll Effects
========================= */

window.addEventListener("scroll", () => {

    /* Navbar shadow */
    navbar.classList.toggle("nav-shadow", window.scrollY > 50);

    /* Active link */
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active-link");
        }
    });
});


/* =========================
   Hire Me Scroll
========================= */

if (hireBtn) {
    hireBtn.addEventListener("click", () => {
        document.querySelector("#contact")
            .scrollIntoView({ behavior: "smooth" });
    });
}


/* =========================
   Scroll Reveal Animation
========================= */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".section, .card").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});


/* =========================
   Auto Footer Year
========================= */

const footer = document.querySelector("footer p");
if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Ayush Kumar`;
}


/* =========================
   Formspree AJAX + Popup
========================= */

if (form) {

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const data = new FormData(form);

        const response = await fetch(form.action, {
            method: "POST",
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {

            form.reset();

            popup.classList.add("show-popup");

            setTimeout(() => {
                popup.classList.remove("show-popup");
            }, 3000);
        }

    });

}
