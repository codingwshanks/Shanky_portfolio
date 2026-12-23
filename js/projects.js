
/* =========================================
   PROJECT DATABASE
========================================= */

const projects = [

    {
        id: "auto-color-grader",
        title: "Auto Color Grader",
        subtitle: "Automated Video Colour Grading Platform",
        category: "automation",
        categoryLabel: "Automation & Video Processing",
        icon: "film",
        color: "#292c35",
        featured: true,

        description: "An automated video colour grading platform featuring cinematic presets, custom LUTs, intelligent video analysis and advanced manual colour adjustments.",

        technologies: [
            "Python", "Node.js", "Express.js",
            "FFmpeg", "OpenCV", "NumPy"
        ],

        features: [
            "Automated video analysis",
            "Cinematic colour grading presets",
            "Custom LUT support",
            "Manual colour adjustments",
            "Adjustable grading intensity",
            "Video preview and download"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "smartclinic",
        title: "SmartClinic",
        subtitle: "Doctor Appointment Booking System",
        category: "fullstack",
        categoryLabel: "Full Stack Development",
        icon: "heart-pulse",
        color: "#31584f",
        featured: true,

        description: "A healthcare appointment management platform that simplifies doctor discovery, appointment scheduling and patient booking management.",

        technologies: [
            "HTML", "CSS", "JavaScript",
            "Node.js", "Express.js", "MongoDB"
        ],

        features: [
            "Doctor and service discovery",
            "Keyword-based appointment assistance",
            "Appointment slot management",
            "Booking history",
            "Live clinic availability",
            "Daily booking progress"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "spendwise",
        title: "SpendWise",
        subtitle: "Personal Finance & Expense Tracker",
        category: "fullstack",
        categoryLabel: "Full Stack Development",
        icon: "wallet",
        color: "#514968",
        featured: true,

        description: "A personal finance management application that helps users track expenses, manage transactions and visualise their financial activity through interactive dashboards.",

        technologies: [
            "JavaScript", "Node.js", "Express.js",
            "MongoDB", "Chart.js"
        ],

        features: [
            "User registration and authentication",
            "Session-based security",
            "Transaction management",
            "Income and expense tracking",
            "Search and filtering",
            "Interactive financial charts"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "rag-chatbot",
        title: "Vidyarishi RAG Chatbot",
        subtitle: "Intelligent Educational Assistant",
        category: "ai",
        categoryLabel: "Artificial Intelligence",
        icon: "bot",
        color: "#86614d",
        featured: true,

        description: "A retrieval-augmented generation chatbot designed to provide context-aware responses to educational queries about Vidyarishi, its courses and services.",

        technologies: [
            "LangChain", "RAG", "Grok",
            "LLM Integration", "Generative AI"
        ],

        features: [
            "Retrieval-augmented generation",
            "Context-aware responses",
            "Educational query assistance",
            "Knowledge-based information retrieval",
            "Natural language interaction"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "pdf-premium",
        title: "PDF Premium",
        subtitle: "Subscription-Based Digital Content Platform",
        category: "fullstack",
        categoryLabel: "Full Stack / Client Project",
        icon: "file-text",
        color: "#655344",
        featured: false,

        description: "A subscription-oriented digital content platform with user authentication, protected PDF access and an administrative content management system.",

        technologies: [
            "HTML", "CSS", "JavaScript",
            "Node.js", "Express.js",
            "MongoDB", "Nodemailer"
        ],

        features: [
            "OTP-based authentication",
            "Subscription status management",
            "Protected PDF access",
            "Administrative dashboard",
            "Scheduled content organisation",
            "Payment integration planned"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "heirra",
        title: "HEIRRA",
        subtitle: "Shopify E-commerce Development",
        category: "cms",
        categoryLabel: "E-commerce / Client Project",
        icon: "shopping-bag",
        color: "#302b27",
        featured: false,

        description: "Shopify storefront customisation focused on responsive design, product presentation, navigation and improving the overall online shopping experience.",

        technologies: [
            "Shopify", "Liquid", "HTML",
            "CSS", "JavaScript"
        ],

        features: [
            "Shopify theme customisation",
            "Responsive navigation",
            "Product card enhancements",
            "Hero video integration",
            "Wishlist interface customisation",
            "Mobile layout optimisation"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "remove-bg",
        title: "Remove BG",
        subtitle: "Background Removal Web Application",
        category: "automation",
        categoryLabel: "Image Processing",
        icon: "image",
        color: "#3c565c",
        featured: false,

        description: "A lightweight web application designed to simplify image background removal through a clean and user-friendly interface.",

        technologies: [
            "HTML", "CSS", "JavaScript"
        ],

        features: [
            "Image upload interface",
            "Drag-and-drop functionality",
            "Background removal workflow",
            "Responsive user interface"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    },

    {
        id: "todo-list",
        title: "To-Do List",
        subtitle: "Task Management Application",
        category: "fullstack",
        categoryLabel: "Productivity Application",
        icon: "list-checks",
        color: "#585747",
        featured: false,

        description: "A productivity application designed to organise daily tasks and simplify personal task management through an intuitive interface.",

        technologies: [
            "React.js", "Node.js",
            "Express.js", "MongoDB"
        ],

        features: [
            "Task creation",
            "Task management",
            "Task completion tracking",
            "User-friendly interface"
        ],

        image: "",
        video: "",
        github: "",
        liveDemo: ""
    }

];


/* =========================================
   PROJECT GALLERY ELEMENTS
========================================= */

const projectGrid = document.getElementById("allProjectsGrid");
const featuredProject = document.getElementById("featuredProject");
const projectSearch = document.getElementById("projectSearch");
const projectCount = document.getElementById("projectCount");
const projectsEmpty = document.getElementById("projectsEmpty");

const projectFilters =
    document.querySelectorAll(".work-filter");

let activeProjectFilter = "all";
let projectSearchQuery = "";


/* =========================================
   PROJECT URL
========================================= */

function getProjectURL(project) {

    return `project-details.html?id=${encodeURIComponent(project.id)}`;

}


/* =========================================
   PROJECT MEDIA
========================================= */

function createProjectMedia(project, index) {

    return `

        <div class="work-media"
            style="--project-color: ${project.color}">

            <div class="work-media-placeholder">

                <div class="work-media-top">

                    <span>
                        ${String(index + 1).padStart(2, "0")}
                        / SELECTED WORK
                    </span>

                    <i data-lucide="arrow-up-right"></i>

                </div>

                <div class="work-media-center">

                    <i data-lucide="${project.icon}"></i>

                    <h3>${project.title}.</h3>

                    <p>${project.subtitle}</p>

                </div>

                <div class="work-media-bottom">

                    <span>${project.categoryLabel}</span>

                    ${project.video
                        ? `<i data-lucide="circle-play"></i>`
                        : `<i data-lucide="layers"></i>`}

                </div>

            </div>

            ${project.image
                ? `<img class="work-project-image"
                        src="${project.image}"
                        alt="${project.title} preview"
                        loading="lazy">`
                : ""}

            ${project.video
                ? `<video class="work-project-video"
                          src="${project.video}"
                          controls
                          playsinline
                          preload="none"
                          ${project.image
                              ? `poster="${project.image}"`
                              : ""}>
                   </video>`
                : ""}

        </div>

    `;

}


/* =========================================
   PROJECT ACTION BUTTONS
========================================= */

function createProjectActions(project) {

    return `

        <div class="work-card-actions">

            <div class="work-external-links">

                ${project.github
                    ? `<a href="${project.github}"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="${project.title} source code">

                          <i data-lucide="github"></i>

                          <span>GitHub</span>

                       </a>`
                    : ""}

                ${project.liveDemo
                    ? `<a href="${project.liveDemo}"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="${project.title} live demo">

                          <i data-lucide="external-link"></i>

                          <span>Live Demo</span>

                       </a>`
                    : ""}

            </div>

            <a href="${getProjectURL(project)}"
                class="work-details-link">

                View project

                <i data-lucide="arrow-up-right"></i>

            </a>

        </div>

    `;

}


/* =========================================
   PROJECT CARD
========================================= */

function createProjectCard(project) {

    const index = projects.indexOf(project);

    return `

        <article class="work-project-card">

            ${createProjectMedia(project, index)}

            <div class="work-project-content">

                <div class="work-project-meta">

                    <span class="category">
                        ${project.categoryLabel}
                    </span>

                    ${project.featured
                        ? `<span class="work-featured-label">

                               <i data-lucide="star"></i>
                               Featured

                           </span>`
                        : ""}

                </div>

                <h3>

                    <a href="${getProjectURL(project)}">
                        ${project.title}
                    </a>

                </h3>

                <p class="work-project-subtitle">
                    ${project.subtitle}
                </p>

                <p class="work-project-description">
                    ${project.description}
                </p>

                <div class="tags">

                    ${project.technologies.map(tech =>
                        `<span>${tech}</span>`
                    ).join("")}

                </div>

                ${createProjectActions(project)}

            </div>

        </article>

    `;

}


/* =========================================
   FEATURED PROJECT
========================================= */

function renderFeaturedProject() {

    if (!featuredProject) return;

    const project = projects[0];

    featuredProject.innerHTML = `

        <div class="featured-work-media">

            ${createProjectMedia(project, 0)}

        </div>

        <div class="featured-work-content">

            <span class="featured-work-label">

                <i data-lucide="sparkles"></i>

                FEATURED PROJECT

            </span>

            <h2>${project.title}<em>.</em></h2>

            <p class="featured-work-subtitle">
                ${project.subtitle}
            </p>

            <p class="featured-work-description">
                ${project.description}
            </p>

            <div class="featured-work-features">

                ${project.features.slice(0, 4).map(feature => `

                    <div>

                        <i data-lucide="circle-check"></i>

                        <span>${feature}</span>

                    </div>

                `).join("")}

            </div>

            <div class="tags">

                ${project.technologies.map(tech =>
                    `<span>${tech}</span>`
                ).join("")}

            </div>

            <a href="${getProjectURL(project)}"
                class="btn btn-primary">

                Explore case study

                <i data-lucide="arrow-up-right"></i>

            </a>

        </div>

    `;

}


/* =========================================
   RENDER PROJECT GALLERY
========================================= */

function renderProjects() {

    if (!projectGrid) return;

    const query = projectSearchQuery.toLowerCase().trim();

    const filteredProjects = projects.filter(project => {

        const categoryMatches =

            activeProjectFilter === "all" ||

            project.category === activeProjectFilter ||

            (
                activeProjectFilter === "featured" &&
                project.featured
            );

        const searchableText = [

            project.title,
            project.subtitle,
            project.description,
            project.categoryLabel,
            ...project.technologies,
            ...project.features

        ].join(" ").toLowerCase();

        return categoryMatches &&
            searchableText.includes(query);

    });

    projectGrid.innerHTML = filteredProjects
        .map(createProjectCard)
        .join("");

    if (projectCount) {

        projectCount.textContent =

            `Showing ${filteredProjects.length} of ${projects.length} projects`;

    }

    if (projectsEmpty) {

        projectsEmpty.hidden = filteredProjects.length !== 0;

    }

    initialiseProjectMedia();

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


/* =========================================
   MEDIA ERROR HANDLING
========================================= */

function initialiseProjectMedia() {

    document.querySelectorAll(".work-project-image")
        .forEach(image => {

            image.addEventListener("error", () => {

                image.remove();

            });

            if (image.complete && !image.naturalWidth) {

                image.remove();

            }

        });

    document.querySelectorAll(".work-project-video")
        .forEach(video => {

            video.addEventListener("error", () => {

                video.remove();

            });

            video.addEventListener("play", () => {

                document.querySelectorAll(".work-project-video")
                    .forEach(otherVideo => {

                        if (otherVideo !== video) {

                            otherVideo.pause();

                        }

                    });

            });

        });

}


/* =========================================
   CATEGORY FILTERS
========================================= */

function setProjectFilter(filter) {

    activeProjectFilter = filter;

    projectFilters.forEach(button => {

        const isActive = button.dataset.filter === filter;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

    renderProjects();

}

projectFilters.forEach(button => {

    button.addEventListener("click", () => {

        setProjectFilter(button.dataset.filter);

    });

});


/* =========================================
   LIVE SEARCH
========================================= */

if (projectSearch) {

    projectSearch.addEventListener("input", event => {

        projectSearchQuery = event.target.value;

        renderProjects();

    });

}


/* =========================================
   RESET FILTERS
========================================= */

document.getElementById("resetProjects")
    ?.addEventListener("click", () => {

        projectSearchQuery = "";

        if (projectSearch) {

            projectSearch.value = "";

        }

        setProjectFilter("all");

        projectSearch?.focus();

    });


/* =========================================
   PROJECT STATISTICS
========================================= */

const totalProjects = document.getElementById("totalProjects");
const totalCategories = document.getElementById("totalCategories");
const totalFeatured = document.getElementById("totalFeatured");

if (totalProjects) {

    totalProjects.textContent =
        String(projects.length).padStart(2, "0");

}

if (totalCategories) {

    totalCategories.textContent =

        String(
            new Set(projects.map(project => project.category)).size
        ).padStart(2, "0");

}

if (totalFeatured) {

    totalFeatured.textContent =

        String(
            projects.filter(project => project.featured).length
        ).padStart(2, "0");

}


/* =========================================
   INITIALISE PAGE
========================================= */

renderFeaturedProject();
renderProjects();
