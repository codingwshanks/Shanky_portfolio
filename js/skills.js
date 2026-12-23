
/* =========================================
   SKILLS PAGE — SKILL DATABASE
========================================= */

const skillCategories = [

    {
        id: "frontend",
        title: "Frontend Development",
        icon: "monitor",
        description: "Building responsive, interactive and accessible user interfaces.",
        skills: [
            { name: "HTML5", logo: "devicon-html5-plain colored" },
            { name: "CSS3", logo: "devicon-css3-plain colored" },
            { name: "JavaScript", logo: "devicon-javascript-plain colored" },
            { name: "React.js", logo: "devicon-react-original colored", level: "Intermediate" },
            { name: "Next.js", logo: "devicon-nextjs-plain", level: "Intermediate" },
            { name: "Angular", logo: "devicon-angularjs-plain colored" },
            { name: "TypeScript", logo: "devicon-typescript-plain colored" },
            { name: "Responsive Design", icon: "smartphone" },
            { name: "AJAX", icon: "refresh-cw" }
        ]
    },

    {
        id: "backend",
        title: "Backend Development",
        icon: "server",
        description: "Developing server-side logic, APIs and application functionality.",
        skills: [
            { name: "Node.js", logo: "devicon-nodejs-plain colored" },
            { name: "Express.js", logo: "devicon-express-original" },
            { name: "REST APIs", icon: "network" },
            { name: "Authentication", icon: "shield-check" },
            { name: "Session Management", icon: "key-round" },
            { name: "Nodemailer", icon: "mail" },
            { name: "API Integration", icon: "plug" },
            { name: "Java EE", logo: "devicon-java-plain colored", level: "Academic" }
        ]
    },

    {
        id: "database",
        title: "Database Management",
        icon: "database",
        description: "Designing and managing structured and document-based data.",
        skills: [
            { name: "MongoDB", logo: "devicon-mongodb-plain colored" },
            { name: "MongoDB Atlas", logo: "devicon-mongodb-plain colored" },
            { name: "Mongoose", icon: "database" },
            { name: "SQL", icon: "database" },
            { name: "CRUD Operations", icon: "list-checks" },
            { name: "Data Modelling", icon: "workflow" }
        ]
    },

    {
        id: "ai",
        title: "AI & Automation",
        icon: "brain-circuit",
        description: "Exploring intelligent applications, generative AI and automated workflows.",
        skills: [
            { name: "Python", logo: "devicon-python-plain colored" },
            { name: "LangChain", icon: "link" },
            { name: "RAG Architecture", icon: "brain-circuit" },
            { name: "LLM Integration", icon: "bot" },
            { name: "Generative AI", icon: "sparkles" },
            { name: "Prompt Engineering", icon: "message-square" },
            { name: "OpenCV", logo: "devicon-opencv-plain colored" },
            { name: "NumPy", logo: "devicon-numpy-original colored" },
            { name: "FFmpeg", icon: "film" }
        ]
    },

    {
        id: "cms",
        title: "CMS & E-commerce",
        icon: "shopping-bag",
        description: "Developing and customising content-driven and e-commerce websites.",
        skills: [
            { name: "WordPress", logo: "devicon-wordpress-plain colored" },
            { name: "Shopify", icon: "shopping-bag" },
            { name: "Liquid", icon: "code-xml" },
            { name: "Elementor", icon: "layout-template" },
            { name: "Theme Customisation", icon: "palette" },
            { name: "Plugin Management", icon: "plug" },
            { name: "Website Maintenance", icon: "settings" },
            { name: "On-page SEO", icon: "search" }
        ]
    },

    {
        id: "tools",
        title: "Development & Deployment",
        icon: "terminal",
        description: "Tools and platforms used throughout the software development lifecycle.",
        skills: [
            { name: "Git", logo: "devicon-git-plain colored" },
            { name: "GitHub", logo: "devicon-github-original" },
            { name: "VS Code", logo: "devicon-vscode-plain colored" },
            { name: "npm", logo: "devicon-npm-original-wordmark colored" },
            { name: "PowerShell", icon: "terminal" },
            { name: "Netlify", logo: "devicon-netlify-plain colored" },
            { name: "Render", icon: "cloud" },
            { name: "Hostinger", icon: "server" },
            { name: "Chrome DevTools", logo: "devicon-chrome-plain colored" },
            { name: "Debugging", icon: "bug" }
        ]
    },

    {
        id: "analytics",
        title: "Data Analytics",
        icon: "chart-no-axes-combined",
        description: "Working with data processing, visualisation and analytical workflows.",
        skills: [
            { name: "Alteryx Designer", icon: "workflow", level: "Certified" },
            { name: "Data Processing", icon: "database" },
            { name: "Data Visualisation", icon: "chart-column" },
            { name: "Chart.js", icon: "chart-pie" },
            { name: "MS Excel", icon: "table" },
            { name: "Data Mining", icon: "search", level: "Academic" },
            { name: "Business Intelligence", icon: "chart-no-axes-combined", level: "Academic" }
        ]
    },

    {
        id: "security",
        title: "Cybersecurity & Engineering",
        icon: "shield-check",
        description: "Academic knowledge and professional training in software security and engineering.",
        skills: [
            { name: "Security Principles", icon: "shield", level: "Training" },
            { name: "Access Control", icon: "lock-keyhole", level: "Training" },
            { name: "Network Security", icon: "network", level: "Training" },
            { name: "Incident Response", icon: "shield-alert", level: "Training" },
            { name: "Security Operations", icon: "activity", level: "Training" },
            { name: "Software Testing", icon: "clipboard-check" },
            { name: "SDLC", icon: "workflow" },
            { name: "UML & ER Diagrams", icon: "git-branch" },
            { name: "Technical Documentation", icon: "file-text" }
        ]
    },

    {
        id: "creative",
        title: "Creative Production & Design",
        icon: "camera",
        description: "Combining technology, visual storytelling and creative experimentation.",
        skills: [
            { name: "Videography", icon: "video" },
            { name: "Mobile Videography", icon: "smartphone" },
            { name: "Camera Angles", icon: "camera" },
            { name: "Composition", icon: "frame" },
            { name: "Video Editing", icon: "scissors" },
            { name: "Colour Grading", icon: "palette" },
            { name: "Visual Storytelling", icon: "film" },
            { name: "Canva", logo: "devicon-canva-original colored" },
            { name: "Figma", logo: "devicon-figma-plain colored", level: "Fundamentals" },
            { name: "Photoshop", logo: "devicon-photoshop-plain colored" }
        ]
    }

];


/* =========================================
   SKILLS PAGE — ELEMENTS
========================================= */

const skillsGrid = document.getElementById("skillsGrid");
const skillSearch = document.getElementById("skillSearch");
const skillCount = document.getElementById("skillCount");
const skillsEmpty = document.getElementById("skillsEmpty");
const resetSkills = document.getElementById("resetSkills");

const skillFilterButtons =
    document.querySelectorAll(".skill-filter");

let activeSkillFilter = "all";
let skillSearchQuery = "";


/* =========================================
   CREATE SKILL CARD
========================================= */

function createSkillCard(category, matchedSkills) {

    const categoryNumber =
        skillCategories.indexOf(category) + 1;

    const skillsHTML = matchedSkills.map(skill => {

        const iconHTML = skill.logo

            ? `<i class="${skill.logo}" aria-hidden="true"></i>`

            : `<i data-lucide="${skill.icon || "code-2"}"
                  aria-hidden="true"></i>`;

        return `

            <div class="individual-skill">

                <div class="individual-skill-icon">

                    ${iconHTML}

                </div>

                <div class="individual-skill-text">

                    <span>${skill.name}</span>

                    ${skill.level
                        ? `<small>${skill.level}</small>`
                        : ""}

                </div>

            </div>

        `;

    }).join("");

    return `

        <article class="skill-category-card">

            <div class="skill-category-top">

                <div class="skill-category-icon">

                    <i data-lucide="${category.icon}"></i>

                </div>

                <span class="skill-category-number">

                    ${String(categoryNumber).padStart(2, "0")}

                </span>

            </div>

            <h3>${category.title}</h3>

            <p>${category.description}</p>

            <div class="individual-skills-grid">

                ${skillsHTML}

            </div>

        </article>

    `;

}


/* =========================================
   RENDER AND FILTER SKILLS
========================================= */

function renderSkills() {

    if (!skillsGrid) return;

    const query = skillSearchQuery.toLowerCase().trim();

    let visibleCategories = 0;
    let visibleSkills = 0;

    const renderedCards = [];

    skillCategories.forEach(category => {

        if (
            activeSkillFilter !== "all" &&
            category.id !== activeSkillFilter
        ) {
            return;
        }

        const categoryMatches =

            category.title.toLowerCase().includes(query) ||

            category.description.toLowerCase().includes(query);

        const matchedSkills = category.skills.filter(skill => {

            return (

                !query ||

                categoryMatches ||

                skill.name.toLowerCase().includes(query) ||

                (skill.level || "").toLowerCase().includes(query)

            );

        });

        if (matchedSkills.length === 0) return;

        visibleCategories++;
        visibleSkills += matchedSkills.length;

        renderedCards.push(
            createSkillCard(category, matchedSkills)
        );

    });

    skillsGrid.innerHTML = renderedCards.join("");

    if (skillCount) {

        skillCount.textContent =

            `${visibleSkills} skills across ${visibleCategories} ` +

            `${visibleCategories === 1 ? "category" : "categories"}`;

    }

    if (skillsEmpty) {

        skillsEmpty.hidden = visibleSkills !== 0;

    }

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


/* =========================================
   CATEGORY FILTERS
========================================= */

skillFilterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeSkillFilter = button.dataset.filter;

        skillFilterButtons.forEach(item => {

            const isActive = item === button;

            item.classList.toggle("active", isActive);

            item.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        renderSkills();

    });

});


/* =========================================
   LIVE SEARCH
========================================= */

if (skillSearch) {

    skillSearch.addEventListener("input", event => {

        skillSearchQuery = event.target.value;

        renderSkills();

    });

}


/* =========================================
   RESET FILTERS
========================================= */

if (resetSkills) {

    resetSkills.addEventListener("click", () => {

        activeSkillFilter = "all";
        skillSearchQuery = "";

        if (skillSearch) {

            skillSearch.value = "";

        }

        skillFilterButtons.forEach(button => {

            const isActive = button.dataset.filter === "all";

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        renderSkills();

        skillSearch?.focus();

    });

}


/* =========================================
   INITIAL RENDER
========================================= */

renderSkills();
