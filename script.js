// ===== Typewriter effect =====
const roles = [
    "Full Stack Developer",
    "AI Chatbot Developer",
    "Python Developer",
    "HTML/CSS/JS"
];

const typingEl = document.getElementById("typing");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeLoop() {
    if (!typingEl) return;

    if (prefersReducedMotion) {
        typingEl.textContent = roles[0];
        return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
        const current = roles[roleIndex];

        if (!deleting) {
            charIndex++;
            typingEl.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(tick, 1400);
                return;
            }
        } else {
            charIndex--;
            typingEl.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }
        setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
}
typeLoop();

// ===== Profile photo slideshow =====
const heroImageWrap = document.getElementById("heroImage");
const dotsWrap = document.getElementById("slideDots");
const slideInterval = 4000;

if (heroImageWrap) {
    const slides = Array.from(heroImageWrap.querySelectorAll(".slide"));
    let activeIndex = slides.findIndex(s => s.classList.contains("active"));
    if (activeIndex === -1) activeIndex = 0;
    let timer = null;

    // Build dot indicators (only worth showing with more than one slide)
    if (dotsWrap && slides.length > 1) {
        slides.forEach((_, i) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Show photo ${i + 1}`);
            if (i === activeIndex) dot.classList.add("active");
            dot.addEventListener("click", () => goToSlide(i, true));
            dotsWrap.appendChild(dot);
        });
    }

    function syncDots() {
        if (!dotsWrap) return;
        Array.from(dotsWrap.children).forEach((dot, i) => {
            dot.classList.toggle("active", i === activeIndex);
        });
    }

    function usableSlides() {
        return slides.filter(s => !s.classList.contains("broken"));
    }

    function checkAllBroken() {
        if (usableSlides().length === 0) {
            heroImageWrap.classList.add("broken");
        }
    }

    function goToSlide(index, userTriggered) {
        const usable = usableSlides();
        if (usable.length === 0) return;
        // skip broken slides
        let next = slides[index];
        let guard = 0;
        while (next && next.classList.contains("broken") && guard < slides.length) {
            index = (index + 1) % slides.length;
            next = slides[index];
            guard++;
        }
        slides[activeIndex].classList.remove("active");
        activeIndex = index;
        slides[activeIndex].classList.add("active");
        syncDots();
        if (userTriggered) restartTimer();
    }

    function nextSlide() {
        goToSlide((activeIndex + 1) % slides.length, false);
    }

    function restartTimer() {
        if (timer) clearInterval(timer);
        if (usableSlides().length > 1 && !prefersReducedMotion) {
            timer = setInterval(nextSlide, slideInterval);
        }
    }

    slides.forEach((slide, i) => {
        slide.addEventListener("error", () => {
            slide.classList.add("broken");
            if (slide.classList.contains("active") || i === activeIndex) {
                nextSlide();
            }
            checkAllBroken();
            restartTimer();
        });
    });

    restartTimer();
}

// ===== Scroll progress bar =====
const progressBar = document.getElementById("scrollProgress");
function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + "%";
}

// ===== Navbar background on scroll =====
const nav = document.getElementById("navbar");
function updateNavBg() {
    if (window.scrollY > 40) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", () => {
    updateProgress();
    updateNavBg();
}, { passive: true });
updateProgress();
updateNavBg();

// ===== Mobile nav toggle =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.classList.toggle("open", isOpen);
        navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            navToggle.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// ===== Scrollspy: highlight active nav link =====
const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");

const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinkEls.forEach(link => {
                link.classList.toggle("active", link.dataset.section === id);
            });
        }
    });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

sections.forEach(sec => spyObserver.observe(sec));

// ===== Scroll reveal animations =====
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("visible"), i * 60);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

