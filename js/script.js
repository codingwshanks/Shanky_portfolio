
// =========================================
// SHASHANK SHARMA — PORTFOLIO
// GLOBAL JAVASCRIPT
// =========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// INITIALISE LUCIDE ICONS

function refreshIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

refreshIcons();


// =========================================
// DARK / LIGHT THEME
// =========================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    if (themeToggle) {

        themeToggle.innerHTML = theme === "dark"
            ? '<i data-lucide="sun"></i>'
            : '<i data-lucide="moon"></i>';

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }

    refreshIcons();

}

let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
    console.warn("Theme preference unavailable.");
}

applyTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle?.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const nextTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("portfolio-theme", nextTheme);
    } catch (error) {
        console.warn("Could not save theme preference.");
    }

});


// =========================================
// MOBILE NAVIGATION
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.toggle("open", open);

    menuToggle.setAttribute("aria-expanded", String(open));

    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
    );

    menuToggle.innerHTML = open
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    refreshIcons();

}

menuToggle?.addEventListener("click", () => {

    setMenu(!navLinks.classList.contains("open"));

});

navLinks?.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        setMenu(false);

    });

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        setMenu(false);

    }

});


// =========================================
// PROFILE PHOTO SLIDESHOW
// =========================================

const portraits = document.querySelectorAll(".portrait");

const nextPhoto = document.getElementById("nextPhoto");
const prevPhoto = document.getElementById("prevPhoto");
const photoCount = document.getElementById("photoCount");
const portraitFrame = document.querySelector(".portrait-frame");

let currentPhoto = 0;
let slideshowTimer;

function showPhoto(index) {

    if (!portraits.length) return;

    currentPhoto =
        (index + portraits.length) % portraits.length;

    portraits.forEach((photo, i) => {

        photo.classList.toggle(
            "active",
            i === currentPhoto
        );

        photo.setAttribute(
            "aria-hidden",
            String(i !== currentPhoto)
        );

    });

    if (photoCount) {

        photoCount.textContent =
            String(currentPhoto + 1).padStart(2, "0")
            + " / "
            + String(portraits.length).padStart(2, "0");

    }

}

function startSlideshow() {

    clearInterval(slideshowTimer);

    if (
        reducedMotion ||
        document.hidden ||
        portraits.length < 2
    ) return;

    slideshowTimer = setInterval(() => {

        showPhoto(currentPhoto + 1);

    }, 5000);

}

nextPhoto?.addEventListener("click", () => {

    showPhoto(currentPhoto + 1);
    startSlideshow();

});

prevPhoto?.addEventListener("click", () => {

    showPhoto(currentPhoto - 1);
    startSlideshow();

});

portraitFrame?.addEventListener("mouseenter", () => {

    clearInterval(slideshowTimer);

});

portraitFrame?.addEventListener("mouseleave", startSlideshow);

document.addEventListener(
    "visibilitychange",
    startSlideshow
);

showPhoto(0);
startSlideshow();


// =========================================
// SCROLL PROGRESS
// =========================================

const scrollProgress =
    document.getElementById("scrollProgress");

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollableHeight > 0
        ? window.scrollY / scrollableHeight * 100
        : 0;

    scrollProgress.style.width =
        Math.max(0, Math.min(100, progress)) + "%";

}

window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateScrollProgress
);

updateScrollProgress();


// =========================================
// SCROLL REVEAL ANIMATIONS
// =========================================

if (
    !reducedMotion &&
    "IntersectionObserver" in window
) {

    document.documentElement.classList.add("js");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    document.querySelectorAll(".reveal").forEach(element => {

        observer.observe(element);

    });

}


// =========================================
// BACK TO TOP
// =========================================

document.getElementById("backToTop")
    ?.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });


// =========================================
// AUTOMATIC FOOTER YEAR
// =========================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =========================================
   SHNX — NAVIGATION CONTROLLER
========================================= */

(() => {

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

    const profileDropdown =
        document.querySelector(".nav-dropdown");

    const navigationLinks =
        document.querySelectorAll("#navLinks a");

    navigationLinks.forEach(link => {

        const page = link.getAttribute("href");

        const isActive =
            page === currentPage ||
            (
                currentPage === "project-details.html" &&
                page === "projects.html"
            );

        link.classList.toggle("active", isActive);

        if (isActive) {

            if (page === currentPage) {
                link.setAttribute("aria-current", "page");
            }

            if (link.closest(".nav-dropdown")) {

                profileDropdown
                    ?.querySelector("summary")
                    ?.classList.add("active");

            }

        } else {

            link.removeAttribute("aria-current");

        }

        link.addEventListener("click", () => {

            if (profileDropdown) {
                profileDropdown.open = false;
            }

        });

    });

    document.addEventListener("click", event => {

        if (
            profileDropdown &&
            !profileDropdown.contains(event.target)
        ) {
            profileDropdown.open = false;
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            profileDropdown?.open
        ) {
            profileDropdown.open = false;
            profileDropdown.querySelector("summary")?.focus();
        }

    });

})();