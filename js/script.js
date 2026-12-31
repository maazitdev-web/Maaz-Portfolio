
/* =========================================
   MAAZ KHAN PORTFOLIO
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   01. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close menu when returning to desktop layout

    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {
            closeMenu();
        }

    });

}


/* =========================================
   02. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("submit-btn");

if (contactForm && formStatus && submitBtn) {

    contactForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        formStatus.textContent = "";
        formStatus.style.color = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                formStatus.style.color = "#D8C7A9";

                contactForm.reset();

            } else {

                formStatus.textContent =
                    "Something went wrong. Please try again.";

                formStatus.style.color = "#F0A5A5";

            }

        } catch (error) {

            console.error("Contact form error:", error);

            formStatus.textContent =
                "Unable to send your message. Please check your connection.";

            formStatus.style.color = "#F0A5A5";

        } finally {

            submitBtn.disabled = false;
            submitBtn.innerHTML =
                'Send Message <i class="fa-solid fa-arrow-right"></i>';

        }

    });

}


/* =========================================
   03. SCROLL REVEAL ANIMATIONS
========================================= */

document.documentElement.classList.add("js-enabled");

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("show");

    });

}


/* =========================================
   04. ACTIVE NAVIGATION ON SCROLL
========================================= */

const activeNavLinks = document.querySelectorAll(
    '#nav-links a[href^="#"]'
);

const pageSections = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window && activeNavLinks.length) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const currentSection = entry.target.id;

                    activeNavLinks.forEach(link => {

                        const isActive =
                            link.getAttribute("href") ===
                            `#${currentSection}`;

                        link.classList.toggle("active", isActive);

                    });

                }

            });

        },
        {
            rootMargin: "-30% 0px -60% 0px"
        }
    );

    pageSections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* =========================================
   05. AUTOMATIC FOOTER YEAR
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   06. CONSOLE MESSAGE
========================================= */

console.log(
    "%c Maaz Khan | Portfolio ",
    "background: #252522; color: #D8C7A9; padding: 10px; font-size: 14px; font-weight: bold;"
);

console.log("Portfolio JavaScript loaded successfully.");
