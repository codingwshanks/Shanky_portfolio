
/* =========================================
   PROJECT CASE STUDY DATABASE
========================================= */

const caseStudies = {

    "auto-color-grader": {

        type: "Personal Project",
        role: "Full Stack Developer",
        platform: "Web Application",
        status: "Working Prototype",

        overview: "Auto Color Grader combines software engineering and creative video production. The application allows users to upload videos, apply cinematic colour grading presets, customise visual parameters and export processed videos through a browser-based interface.",

        problem: "Traditional video colour grading requires specialised software, technical knowledge and considerable manual effort. Applying consistent visual styles can be challenging for beginners.",

        solution: "A browser-based application that combines automated video analysis, configurable grading presets, custom LUTs and manual controls with a Python and FFmpeg processing engine.",

        architecture: [
            ["monitor", "Frontend Interface", "HTML, CSS and JavaScript"],
            ["server", "Backend API", "Node.js and Express.js"],
            ["scan", "Video Analysis", "Python, OpenCV and NumPy"],
            ["film", "Processing Engine", "FFmpeg and LUT Filters"],
            ["download", "Video Output", "Preview and Download"]
        ],

        challenges: [
            {
                title: "Video Processing",
                description: "Integrating a Python-based video processing engine with a Node.js backend."
            },
            {
                title: "Colour Accuracy",
                description: "Analysing brightness, contrast and saturation to generate appropriate grading adjustments."
            },
            {
                title: "Flexible Grading",
                description: "Combining cinematic presets, LUT filters and manual adjustments within a single processing workflow."
            },
            {
                title: "Encoding Compatibility",
                description: "Handling video encoding through FFmpeg with alternative encoder options."
            }
        ],

        learning: [
            "Cross-language backend integration",
            "Video processing and FFmpeg filters",
            "Automated frame analysis",
            "LUT generation and application",
            "File upload and processing workflows"
        ],

        screenshots: [

    {
        src: "assets/projects/smartclinic-dashboard.webp",
        caption: "SmartClinic appointment dashboard"
    },

    {
        src: "assets/projects/smartclinic-booking.webp",
        caption: "Doctor appointment booking interface"
    }

]
    },


    "smartclinic": {

        type: "Independent Project",
        role: "Full Stack Developer",
        platform: "Web Application",
        status: "Functional Application",

        overview: "SmartClinic is a doctor appointment booking application designed to simplify healthcare scheduling. It brings doctor discovery, service selection, appointment availability and booking history into a unified interface.",

        problem: "Manual appointment scheduling can make it difficult for patients to identify suitable doctors, find available slots and manage their bookings.",

        solution: "A centralised appointment management interface with keyword-based assistance, available slot selection and backend-supported booking functionality.",

        architecture: [
            ["monitor", "Patient Interface", "HTML, CSS and JavaScript"],
            ["network", "HTTP Requests", "REST API Communication"],
            ["server", "Backend Server", "Node.js and Express.js"],
            ["database", "Database", "MongoDB"],
            ["calendar-check", "Booking Response", "Appointment Confirmation"]
        ],

        challenges: [
            {
                title: "Appointment Scheduling",
                description: "Managing doctor selection, appointment dates and available time slots."
            },
            {
                title: "Keyword Assistance",
                description: "Matching patient-entered keywords with relevant doctors and healthcare services."
            },
            {
                title: "Dynamic Interface",
                description: "Keeping booking information, availability and interface elements updated."
            },
            {
                title: "Application Deployment",
                description: "Connecting the deployed backend with the database and application interface."
            }
        ],

        learning: [
            "REST API development",
            "Appointment booking workflows",
            "MongoDB integration",
            "Dynamic frontend interactions",
            "Application deployment"
        ],

        screenshots: []
    },


    "spendwise": {

        type: "Personal Project",
        role: "Full Stack Developer",
        platform: "Web Application",
        status: "Functional Application",

        overview: "SpendWise is a personal finance management application that allows users to organise transactions, monitor expenses and understand their financial activity using dashboard summaries and interactive charts.",

        problem: "Tracking everyday income and expenses manually can make it difficult to understand spending patterns and maintain organised financial records.",

        solution: "A user-specific expense management application with authentication, transaction CRUD operations, filtering and financial visualisation.",

        architecture: [
            ["monitor", "User Dashboard", "HTML, CSS and JavaScript"],
            ["shield-check", "Authentication", "Session-based Access"],
            ["server", "Application Server", "Node.js and Express.js"],
            ["database", "Transaction Storage", "MongoDB"],
            ["chart-column", "Financial Dashboard", "Chart.js"]
        ],

        challenges: [
            {
                title: "User Authentication",
                description: "Implementing registration, login and session-based access to protected application pages."
            },
            {
                title: "User-specific Data",
                description: "Associating transactions with the authenticated user."
            },
            {
                title: "Session Persistence",
                description: "Integrating MongoDB-backed session storage and resolving session configuration issues."
            },
            {
                title: "Data Visualisation",
                description: "Converting transaction records into meaningful dashboard summaries and charts."
            }
        ],

        learning: [
            "Session-based authentication",
            "User-specific database queries",
            "CRUD operations",
            "Financial data visualisation",
            "Protected routes"
        ],

        screenshots: []
    },


    "rag-chatbot": {

        type: "Professional Project",
        role: "Chatbot Developer",
        platform: "AI Assistant",
        status: "Developed",

        overview: "The Vidyarishi RAG Chatbot is an educational information assistant developed to respond to queries about Vidyarishi, its courses and related services using retrieval-augmented generation.",

        problem: "Prospective students often have recurring questions about educational programmes and services. General-purpose AI responses may not contain the relevant organisation-specific information.",

        solution: "A retrieval-augmented generation workflow that supplies relevant educational context to a language model before generating a response.",

        architecture: [
            ["message-square", "User Query", "Natural Language Input"],
            ["search", "Context Retrieval", "Relevant Knowledge"],
            ["layers", "RAG Pipeline", "LangChain"],
            ["brain-circuit", "Language Model", "Grok"],
            ["bot", "Generated Response", "Context-aware Answer"]
        ],

        challenges: [
            {
                title: "Relevant Context",
                description: "Providing educational information relevant to the user's question."
            },
            {
                title: "Model Integration",
                description: "Connecting the retrieval workflow with the language model."
            },
            {
                title: "Response Quality",
                description: "Improving the relevance and clarity of generated answers."
            }
        ],

        learning: [
            "Retrieval-augmented generation",
            "LangChain workflows",
            "Language model integration",
            "Context-based prompting",
            "AI assistant development"
        ],

        screenshots: []
    },


    "pdf-premium": {

        type: "Freelance Client Project",
        role: "Full Stack Developer",
        platform: "Subscription Website",
        status: "Core Features Implemented",

        overview: "PDF Premium is a digital content subscription platform designed around regularly published PDF resources. It includes user authentication, subscription-related access management and an administrative content upload interface.",

        problem: "A digital content provider needs a structured way to distribute premium PDF resources while controlling access and managing regular uploads.",

        solution: "A backend-supported platform with OTP authentication, protected PDF endpoints, subscription status checks and administrative content management. Payment gateway integration is planned.",

        architecture: [
            ["monitor", "Website Interface", "HTML, CSS and JavaScript"],
            ["key-round", "Authentication", "OTP Verification"],
            ["server", "Backend API", "Node.js and Express.js"],
            ["database", "User Records", "MongoDB"],
            ["lock-keyhole", "Content Access", "Protected PDF Endpoints"]
        ],

        challenges: [
            {
                title: "Protected Content",
                description: "Preventing direct public access to premium PDF files."
            },
            {
                title: "OTP Verification",
                description: "Implementing verification workflows and email delivery."
            },
            {
                title: "Subscription Management",
                description: "Designing subscription status and expiry-related access checks."
            },
            {
                title: "Content Administration",
                description: "Creating administrative functionality for uploading and organising PDF resources."
            }
        ],

        learning: [
            "OTP authentication workflows",
            "Protected file delivery",
            "Subscription data modelling",
            "Administrative interfaces",
            "Email service integration"
        ],

        screenshots: []
    },


    "heirra": {

        type: "Freelance Client Project",
        role: "Shopify Developer",
        platform: "E-commerce Website",
        status: "Customisation Work",

        overview: "HEIRRA is a Shopify storefront customisation project focused on enhancing visual presentation, mobile responsiveness, product discovery and the overall shopping interface.",

        problem: "Standard e-commerce theme layouts may not fully match a brand's visual identity or desired customer experience across desktop and mobile devices.",

        solution: "Custom Shopify theme modifications using Liquid, CSS and JavaScript to improve navigation, product cards, visual sections and responsive layouts.",

        architecture: [
            ["shopping-bag", "Shopify Store", "E-commerce Platform"],
            ["layers", "Theme Structure", "Satoshi Theme"],
            ["code-xml", "Template Customisation", "Liquid"],
            ["palette", "Interface Styling", "CSS and JavaScript"],
            ["smartphone", "Storefront", "Responsive Shopping Interface"]
        ],

        challenges: [
            {
                title: "Theme Customisation",
                description: "Working within an existing Shopify theme structure without disrupting its core functionality."
            },
            {
                title: "Mobile Responsiveness",
                description: "Improving navigation, product grids and layout consistency across devices."
            },
            {
                title: "Product Presentation",
                description: "Customising product cards, wishlist interfaces and promotional sections."
            },
            {
                title: "Visual Integration",
                description: "Integrating hero videos and other brand-specific visual elements."
            }
        ],

        learning: [
            "Shopify theme development",
            "Liquid templating",
            "Responsive e-commerce interfaces",
            "Existing codebase maintenance",
            "Client-focused development"
        ],

        screenshots: []
    },


    "remove-bg": {

        type: "Personal Project",
        role: "Web Developer",
        platform: "Web Application",
        status: "Basic Version",

        overview: "Remove BG is a lightweight image background removal web application with an emphasis on simplicity and an accessible image upload experience.",

        problem: "Users looking to remove image backgrounds often need a simple interface without navigating complex image editing software.",

        solution: "A minimal browser-based interface that provides image selection, drag-and-drop uploads and a background removal workflow.",

        architecture: [
            ["monitor", "Web Interface", "HTML, CSS and JavaScript"],
            ["upload", "Image Input", "Upload and Drag-and-drop"],
            ["image", "Processing Workflow", "Background Removal"],
            ["eye", "Result Interface", "Processed Image"]
        ],

        challenges: [
            {
                title: "Image Upload Experience",
                description: "Creating a simple interface for selecting and uploading images."
            },
            {
                title: "Responsive Layout",
                description: "Keeping the application interface usable across screen sizes."
            },
            {
                title: "Processing Workflow",
                description: "Connecting user input with the background removal experience."
            }
        ],

        learning: [
            "Image upload interfaces",
            "Drag-and-drop interactions",
            "JavaScript event handling",
            "Responsive web design"
        ],

        screenshots: []
    },


    "todo-list": {

        type: "Personal Project",
        role: "Full Stack Developer",
        platform: "Web Application",
        status: "Developed",

        overview: "The To-Do List application is a productivity project designed to help users organise daily tasks and practise essential application development concepts.",

        problem: "Managing daily activities without a structured task list can make it difficult to track responsibilities and completed work.",

        solution: "A straightforward task management application with task creation, organisation and completion tracking.",

        architecture: [
            ["monitor", "Task Interface", "React.js"],
            ["network", "Application Requests", "API Communication"],
            ["server", "Backend", "Node.js and Express.js"],
            ["database", "Task Storage", "MongoDB"]
        ],

        challenges: [
            {
                title: "Task Management",
                description: "Implementing task creation and completion workflows."
            },
            {
                title: "Application State",
                description: "Keeping task information and interface state consistent."
            },
            {
                title: "Data Persistence",
                description: "Managing task records through the application backend."
            }
        ],

        learning: [
            "Full stack application fundamentals",
            "Task management logic",
            "Frontend and backend communication",
            "Database operations"
        ],

        screenshots: []
    }

};


/* =========================================
   GET SELECTED PROJECT
========================================= */

const detailsRoot = document.getElementById("projectDetails");

const projectParams = new URLSearchParams(window.location.search);

const selectedProjectId = projectParams.get("id");

const selectedProject = projects.find(
    project => project.id === selectedProjectId
);


/* =========================================
   PROJECT LINKS
========================================= */

function renderCaseLinks(project) {

    return `

        <div class="case-links">

            ${project.github ? `

                <a href="${project.github}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary">

                    <i data-lucide="github"></i>
                    Source code

                </a>

            ` : ""}

            ${project.liveDemo ? `

                <a href="${project.liveDemo}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-outline">

                    <i data-lucide="external-link"></i>
                    Live demo

                </a>

            ` : ""}

            <a href="#caseOverview" class="btn btn-outline">

                Explore case study
                <i data-lucide="arrow-down"></i>

            </a>

        </div>

    `;
}


/* =========================================
   SCREENSHOT GALLERY
========================================= */

function renderCaseGallery(study) {

    if (!study.screenshots.length) {

        return `

            <div class="case-gallery-grid">

                ${["Application Interface", "Project Functionality"].map(
                    (label, index) => `

                    <div class="case-gallery-placeholder">

                        <span>0${index + 1} / SCREENSHOT</span>

                        <i data-lucide="image"></i>

                        <h3>${label}</h3>

                        <p>Preview coming soon</p>

                    </div>

                `).join("")}

            </div>

        `;
    }

    return `

        <div class="case-gallery-grid">

            ${study.screenshots.map(screenshot => `

                <figure class="case-gallery-image">

                    <a href="${screenshot.src}"
                        target="_blank"
                        rel="noopener noreferrer">

                        <img src="${screenshot.src}"
                            alt="${screenshot.caption}"
                            loading="lazy">

                    </a>

                    <figcaption>
                        ${screenshot.caption}
                    </figcaption>

                </figure>

            `).join("")}

        </div>

    `;
}


/* =========================================
   ARCHITECTURE DIAGRAM
========================================= */

function renderCaseArchitecture(study) {

    return `

        <div class="case-architecture">

            ${study.architecture.map((step, index) => `

                <div class="case-architecture-step">

                    <span class="case-step-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <div class="case-step-icon">
                        <i data-lucide="${step[0]}"></i>
                    </div>

                    <h3>${step[1]}</h3>
                    <p>${step[2]}</p>

                </div>

                ${index < study.architecture.length - 1 ? `

                    <div class="case-architecture-arrow">
                        <i data-lucide="arrow-right"></i>
                    </div>

                ` : ""}

            `).join("")}

        </div>

    `;
}


/* =========================================
   PREVIOUS AND NEXT PROJECTS
========================================= */

function renderCaseNavigation(index) {

    const previous =
        projects[(index - 1 + projects.length) % projects.length];

    const next =
        projects[(index + 1) % projects.length];

    return `

        <section class="section container">

            <div class="section-kicker">

                <span>CONTINUE EXPLORING</span>
                <span>SELECTED WORK</span>

            </div>

            <div class="case-navigation">

                <a href="${getProjectURL(previous)}"
                    class="case-navigation-card">

                    <span>
                        <i data-lucide="arrow-left"></i>
                        PREVIOUS PROJECT
                    </span>

                    <h3>${previous.title}.</h3>

                    <p>${previous.categoryLabel}</p>

                </a>

                <a href="${getProjectURL(next)}"
                    class="case-navigation-card case-next">

                    <span>
                        NEXT PROJECT
                        <i data-lucide="arrow-right"></i>
                    </span>

                    <h3>${next.title}.</h3>

                    <p>${next.categoryLabel}</p>

                </a>

            </div>

            <div class="case-back-all">

                <a href="projects.html" class="btn btn-outline">

                    <i data-lucide="layout-grid"></i>
                    View all projects

                </a>

            </div>

        </section>

    `;
}


/* =========================================
   RENDER COMPLETE CASE STUDY
========================================= */

function renderCaseStudy() {

    if (!detailsRoot) return;

    if (!selectedProject || !caseStudies[selectedProjectId]) {

        detailsRoot.innerHTML = `

            <section class="container case-not-found">

                <i data-lucide="folder-search"></i>

                <h1 class="page-heading">
                    Project <em>not found.</em>
                </h1>

                <p class="page-description">
                    The requested project is unavailable.
                    Explore the project gallery to continue.
                </p>

                <a href="projects.html" class="btn btn-primary">

                    <i data-lucide="arrow-left"></i>
                    Back to projects

                </a>

            </section>

        `;

        return;
    }

    const project = selectedProject;
    const study = caseStudies[project.id];
    const index = projects.indexOf(project);

    document.title = `${project.title} — Shashank Sharma`;

    detailsRoot.innerHTML = `

        <!-- CASE STUDY HERO -->

        <section class="inner-hero container">

            <div class="breadcrumb">

                <a href="index.html">Home</a>
                <i data-lucide="chevron-right"></i>

                <a href="projects.html">Projects</a>
                <i data-lucide="chevron-right"></i>

                <span>${project.title}</span>

            </div>

            <div class="section-kicker">

                <span>
                    ${String(index + 1).padStart(2, "0")}
                    / PROJECT CASE STUDY
                </span>

                <span>${project.categoryLabel}</span>

            </div>

            <div class="reveal">

                <a href="projects.html" class="case-back-link">

                    <i data-lucide="arrow-left"></i>
                    Back to all projects

                </a>

                <h1 class="page-heading case-heading">

                    ${project.title}<em>.</em>

                </h1>

                <p class="case-subtitle">
                    ${project.subtitle}
                </p>

                <p class="page-description">
                    ${project.description}
                </p>

                <div class="case-meta-grid">

                    ${[
                        ["briefcase-business", "PROJECT TYPE", study.type],
                        ["user-round", "MY ROLE", study.role],
                        ["monitor", "PLATFORM", study.platform],
                        ["activity", "STATUS", study.status]
                    ].map(item => `

                        <div class="case-meta-item">

                            <i data-lucide="${item[0]}"></i>

                            <span>${item[1]}</span>

                            <strong>${item[2]}</strong>

                        </div>

                    `).join("")}

                </div>

            </div>

        </section>


        <!-- PROJECT DEMONSTRATION -->

        <section class="section container">

            <div class="section-kicker">

                <span>01 / PROJECT DEMONSTRATION</span>
                <span>VISUAL EXPERIENCE</span>

            </div>

            <div class="case-demo reveal">

                ${createProjectMedia(project, index)}

            </div>

            <div class="case-demo-caption">

                <p>
                    ${project.video
                        ? "Project video demonstration"
                        : project.image
                            ? "Application preview"
                            : "Project demonstration will be added soon."}
                </p>

                ${renderCaseLinks(project)}

            </div>

        </section>


        <!-- OVERVIEW -->

        <section class="section container" id="caseOverview">

            <div class="section-kicker">

                <span>02 / PROJECT OVERVIEW</span>
                <span>THE IDEA & PURPOSE</span>

            </div>

            <div class="case-overview reveal">

                <h2 class="section-heading">

                    The idea<br>
                    <em>behind it.</em>

                </h2>

                <p>${study.overview}</p>

            </div>

            <div class="case-problem-grid">

                <article class="case-problem-card reveal">

                    <i data-lucide="target"></i>

                    <span>01 / THE CHALLENGE</span>

                    <h3>The problem.</h3>

                    <p>${study.problem}</p>

                </article>

                <article class="case-problem-card reveal">

                    <i data-lucide="lightbulb"></i>

                    <span>02 / THE APPROACH</span>

                    <h3>The solution.</h3>

                    <p>${study.solution}</p>

                </article>

            </div>

        </section>


        <!-- SYSTEM ARCHITECTURE -->

        <section class="section container">

            <div class="section-kicker">

                <span>03 / SYSTEM ARCHITECTURE</span>
                <span>TECHNICAL WORKFLOW</span>

            </div>

            <div class="section-header reveal">

                <div>

                    <h2 class="section-heading">

                        How it <em>works.</em>

                    </h2>

                    <p class="section-description">

                        A high-level representation of the
                        application components and workflow.

                    </p>

                </div>

            </div>

            <div class="reveal">

                ${renderCaseArchitecture(study)}

            </div>

        </section>


        <!-- TECHNOLOGY STACK -->

        <section class="section container">

            <div class="section-kicker">

                <span>04 / TECHNOLOGY STACK</span>
                <span>TOOLS BEHIND THE PRODUCT</span>

            </div>

            <div class="section-header reveal">

                <h2 class="section-heading">

                    Built with <em>technology.</em>

                </h2>

                <a href="skills.html" class="text-link">

                    Explore my skills
                    <i data-lucide="arrow-up-right"></i>

                </a>

            </div>

            <div class="case-tech-grid">

                ${project.technologies.map((technology, i) => `

                    <div class="case-tech-card reveal">

                        <span>
                            ${String(i + 1).padStart(2, "0")}
                        </span>

                        <i data-lucide="code-2"></i>

                        <h3>${technology}</h3>

                    </div>

                `).join("")}

            </div>

        </section>


        <!-- KEY FEATURES -->

        <section class="section container">

            <div class="section-kicker">

                <span>05 / KEY FUNCTIONALITIES</span>
                <span>PRODUCT CAPABILITIES</span>

            </div>

            <div class="section-header reveal">

                <h2 class="section-heading">

                    Built to <em>perform.</em>

                </h2>

            </div>

            <div class="case-features-grid">

                ${project.features.map((feature, i) => `

                    <article class="case-feature-card reveal">

                        <div>

                            <i data-lucide="circle-check"></i>

                            <span>
                                ${String(i + 1).padStart(2, "0")}
                            </span>

                        </div>

                        <h3>${feature}</h3>

                    </article>

                `).join("")}

            </div>

        </section>


        <!-- TECHNICAL CHALLENGES -->

        <section class="section container">

            <div class="section-kicker">

                <span>06 / TECHNICAL CHALLENGES</span>
                <span>PROBLEM-SOLVING IN ACTION</span>

            </div>

            <div class="section-header reveal">

                <h2 class="section-heading">

                    Behind the <em>development.</em>

                </h2>

            </div>

            <div class="case-challenges-grid">

                ${study.challenges.map((challenge, i) => `

                    <article class="case-challenge-card reveal">

                        <span>
                            ${String(i + 1).padStart(2, "0")}
                        </span>

                        <div>

                            <h3>${challenge.title}</h3>

                            <p>${challenge.description}</p>

                        </div>

                    </article>

                `).join("")}

            </div>

        </section>


        <!-- PROJECT SCREENSHOTS -->

        <section class="section container">

            <div class="section-kicker">

                <span>07 / PROJECT GALLERY</span>
                <span>VISUAL DOCUMENTATION</span>

            </div>

            <div class="section-header reveal">

                <h2 class="section-heading">

                    A closer <em>look.</em>

                </h2>

            </div>

            ${renderCaseGallery(study)}

        </section>


        <!-- LEARNING OUTCOMES -->

        <section class="section container">

            <div class="case-learning reveal">

                <div>

                    <span class="case-learning-label">

                        <i data-lucide="graduation-cap"></i>
                        08 / LEARNING OUTCOMES

                    </span>

                    <h2>

                        What I<br>
                        <em>learned.</em>

                    </h2>

                    <p>

                        Every development project brings
                        new technical challenges, practical
                        knowledge and opportunities to improve.

                    </p>

                </div>

                <div class="case-learning-list">

                    ${study.learning.map(item => `

                        <div>

                            <i data-lucide="check"></i>

                            <span>${item}</span>

                        </div>

                    `).join("")}

                </div>

            </div>

        </section>


        ${renderCaseNavigation(index)}


        <!-- CONTACT CTA -->

        <section class="container contact-section">

            <div class="contact-banner reveal">

                <span>LET'S COLLABORATE</span>

                <h2>

                    The next idea<br>
                    <em>starts here.</em>

                </h2>

                <p>

                    Interested in my work or looking to
                    collaborate on a development project?

                </p>

                <a href="contact.html" class="contact-button">

                    Get in touch
                    <i data-lucide="arrow-up-right"></i>

                </a>

            </div>

        </section>

    `;

}


/* =========================================
   INITIALISE CASE STUDY
========================================= */

renderCaseStudy();

initialiseProjectMedia();

if (window.lucide) {

    window.lucide.createIcons();

}
