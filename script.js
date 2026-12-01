
// ========================================
// ACCESSIBILITY SETTINGS
// ========================================

const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ========================================
// MOBILE NAVIGATION
// ========================================

const nav = document.querySelector("#navbar");
const toggle = document.querySelector("#navToggle");
const links = document.querySelector("#navLinks");

function menu(open) {

    links.classList.toggle("open", open);

    toggle.setAttribute(
        "aria-expanded",
        String(open)
    );

}

toggle.addEventListener("click", () => {

    menu(!links.classList.contains("open"));

});

links.querySelectorAll("a").forEach(a => {

    a.addEventListener("click", () => {

        menu(false);

    });

});

document.addEventListener("keydown", e => {

    if (e.key === "Escape") {

        menu(false);

    }

});


// ========================================
// SCROLL PROGRESS & ACTIVE NAVIGATION
// ========================================

function scrollUpdate() {

    const max =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = max > 0
        ? Math.min(
            100,
            Math.max(0, window.scrollY / max * 100)
        )
        : 0;

    document.querySelector("#scrollProgress")
        .style.width = progress + "%";

    nav.classList.toggle(
        "scrolled",
        window.scrollY > 20
    );

    let active = "";

    document.querySelectorAll("section[id]")
        .forEach(section => {

            if (
                section.getBoundingClientRect().top <= 150
            ) {

                active = section.id;

            }

        });

    if (max > 0 && window.scrollY >= max - 5) {
        active = "contact";
    }

    document.querySelectorAll(".nav-link")
        .forEach(a => {

            a.classList.toggle(
                "active",
                a.dataset.section === active
            );

        });

}

window.addEventListener(
    "scroll",
    scrollUpdate,
    { passive: true }
);

window.addEventListener(
    "resize",
    scrollUpdate
);

scrollUpdate();


// ========================================
// PROFILE PHOTO SLIDESHOW
// ========================================

const wrap = document.querySelector("#heroImage");
const dots = document.querySelector("#slideDots");

const slides = [
    ...wrap.querySelectorAll(".slide")
];

let current = 0;
let timer;


// Show selected photo

function show(index) {

    current = index;

    slides.forEach((slide, i) => {

        slide.classList.toggle(
            "active",
            index === i
        );

        slide.setAttribute(
            "aria-hidden",
            String(index !== i)
        );

    });

    [...dots.children].forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            index === i
        );

        dot.setAttribute(
            "aria-pressed",
            String(index === i)
        );

    });

}


// Move to next available photo

function next() {

    const available = slides

        .map((slide, i) => {

            return slide.classList.contains("broken")
                ? -1
                : i;

        })

        .filter(i => i >= 0);

    if (!available.length) {

        wrap.classList.add("broken");

        return;

    }

    const nextIndex =
        (available.indexOf(current) + 1)
        % available.length;

    show(available[nextIndex]);

}


// Start automatic slideshow

function start() {

    clearInterval(timer);

    const availableSlides = slides.filter(slide => {

        return !slide.classList.contains("broken");

    });

    if (
        !reduced &&
        !document.hidden &&
        availableSlides.length > 1
    ) {

        timer = setInterval(next, 5000);

    }

}


// Create slideshow indicators

slides.forEach((slide, i) => {

    const dot = document.createElement("button");

    dot.type = "button";

    dot.setAttribute(
        "aria-label",
        `Show photo ${i + 1}`
    );

    dots.append(dot);

    dot.addEventListener("click", () => {

        show(i);

        clearInterval(timer);

    });


    // Handle missing images

    const fail = () => {

        slide.classList.add("broken");

        dot.disabled = true;

        dot.hidden = true;

        if (i === current) {

            next();

        }

        start();

    };

    slide.addEventListener("error", fail);

    if (slide.complete && !slide.naturalWidth) {

        fail();

    }

});


// Initialize slideshow

if (
    slides[current] &&
    !slides[current].classList.contains("broken")
) {

    show(current);

} else {

    next();

}

start();


// Pause slideshow when hovering

wrap.addEventListener("mouseenter", () => {

    clearInterval(timer);

});

wrap.addEventListener("mouseleave", start);


// Pause slideshow when browser tab is inactive

document.addEventListener(
    "visibilitychange",
    start
);


// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================

if (
    !reduced &&
    "IntersectionObserver" in window
) {

    document.documentElement.classList.add("js");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );

    document.querySelectorAll(".reveal")
        .forEach(element => {

            observer.observe(element);

        });

}
