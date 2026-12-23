
/* =========================================
   CERTIFICATE DATABASE
========================================= */

const certificates = [

    {
        id: "alteryx-core",
        title: "Alteryx Designer Core",
        issuer: "Alteryx",
        brand: "alteryx",
        category: "professional",
        type: "Professional Certification",
        date: "",
        color: "#1976b9",
        icon: "badge-check",
        featured: true,

        description: "Foundational certification covering essential Alteryx Designer tools, data preparation and analytical workflows.",

        skills: [
            "Data Preparation",
            "Data Transformation",
            "Workflow Development"
        ],

        file: "assets/certificates/alteryx-core.pdf"
    },

    {
        id: "alteryx-advanced",
        title: "Alteryx Designer Advanced",
        issuer: "Alteryx",
        brand: "alteryx",
        category: "professional",
        type: "Professional Certification",
        date: "",
        color: "#1976b9",
        icon: "badge-check",
        featured: true,

        description: "Advanced certification covering complex analytical workflows and advanced Alteryx Designer capabilities.",

        skills: [
            "Advanced Workflows",
            "Data Processing",
            "Analytics"
        ],

        file: "assets/certificates/alteryx-advanced.pdf"
    },

    {
        id: "accenture",
        title: "Software Engineering Job Simulation",
        issuer: "Accenture",
        brand: "accenture",
        category: "engineering",
        type: "Forage Job Simulation",
        date: "25 August 2025",
        color: "#7500c0",
        icon: "code-xml",
        featured: false,

        description: "Industry-led virtual job simulation covering practical software engineering concepts and development methodologies.",

        skills: [
            "Architecture",
            "Programming",
            "Security",
            "Testing",
            "Agile"
        ],

        file: "assets/certificates/accenture.webp"
    },

    {
        id: "jpmorgan",
        title: "Software Engineering Job Simulation",
        issuer: "JPMorgan Chase",
        brand: "jpmorgan",
        category: "engineering",
        type: "Forage Job Simulation",
        date: "25 August 2025",
        color: "#263d55",
        icon: "server",
        featured: false,

        description: "Practical software engineering simulation involving application setup, backend integration and REST API development tasks.",

        skills: [
            "Apache Kafka",
            "H2 Database",
            "REST API",
            "Backend Integration"
        ],

        file: "assets/certificates/jpmorgan.webp"
    },

    {
        id: "deloitte",
        title: "Data Analytics Job Simulation",
        issuer: "Deloitte",
        brand: "deloitte",
        category: "analytics",
        type: "Forage Job Simulation",
        date: "25 August 2025",
        color: "#30362d",
        icon: "chart-column",
        featured: false,

        description: "Virtual job simulation introducing practical data analysis and forensic technology tasks.",

        skills: [
            "Data Analysis",
            "Forensic Technology",
            "Analytical Thinking"
        ],

        file: "assets/certificates/deloitte.webp"
    },

    {
        id: "tata",
        title: "Cybersecurity Analyst Job Simulation",
        issuer: "TATA",
        brand: "tata",
        category: "cybersecurity",
        type: "Forage Job Simulation",
        date: "25 August 2025",
        color: "#1766a6",
        icon: "shield-check",
        featured: false,

        description: "Cybersecurity job simulation focused on identity and access management fundamentals, strategy and platform integration.",

        skills: [
            "IAM",
            "Security Strategy",
            "Access Management",
            "Platform Integration"
        ],

        file: "assets/certificates/tata.webp"
    },

    {
        id: "isc2-domain-1",
        title: "Domain 1 — Security Principles",
        issuer: "ISC2",
        brand: "isc2",
        category: "cybersecurity",
        type: "Course Completion",
        date: "27 July 2025",
        color: "#17664c",
        icon: "shield",
        featured: false,

        description: "Training in foundational information security principles and security concepts.",

        skills: [
            "Security Principles",
            "Risk Management",
            "Confidentiality",
            "Integrity",
            "Availability"
        ],

        file: "assets/certificates/isc2-domain-1.webp"
    },

    {
        id: "isc2-domain-2",
        title: "Domain 2 — Incident Response, Business Continuity and Disaster Recovery Concepts",
        issuer: "ISC2",
        brand: "isc2",
        category: "cybersecurity",
        type: "Course Completion",
        date: "27 July 2025",
        color: "#17664c",
        icon: "shield-alert",
        featured: false,

        description: "Training in incident response, organisational resilience, business continuity and disaster recovery concepts.",

        skills: [
            "Incident Response",
            "Business Continuity",
            "Disaster Recovery"
        ],

        file: "assets/certificates/isc2-domain-2.webp"
    },

    {
        id: "isc2-domain-3",
        title: "Domain 3 — Access Control Concepts",
        issuer: "ISC2",
        brand: "isc2",
        category: "cybersecurity",
        type: "Course Completion",
        date: "12 August 2025",
        color: "#17664c",
        icon: "key-round",
        featured: false,

        description: "Training in physical and logical access control concepts and authorised access management.",

        skills: [
            "Access Control",
            "Authentication",
            "Authorisation"
        ],

        file: "assets/certificates/isc2-domain-3.webp"
    },

    {
        id: "isc2-domain-4",
        title: "Domain 4 — Network Security",
        issuer: "ISC2",
        brand: "isc2",
        category: "cybersecurity",
        type: "Course Completion",
        date: "15 August 2025",
        color: "#17664c",
        icon: "network",
        featured: false,

        description: "Training in networking fundamentals, network threats and network protection concepts.",

        skills: [
            "Network Security",
            "Networking",
            "Threat Awareness"
        ],

        file: "assets/certificates/isc2-domain-4.webp"
    },

    {
        id: "isc2-domain-5",
        title: "Domain 5 — Security Operations",
        issuer: "ISC2",
        brand: "isc2",
        category: "cybersecurity",
        type: "Course Completion",
        date: "15 August 2025",
        color: "#17664c",
        icon: "lock-keyhole",
        featured: false,

        description: "Training in operational security practices, security policies and information protection concepts.",

        skills: [
            "Security Operations",
            "Security Policies",
            "Information Protection"
        ],

        file: "assets/certificates/isc2-domain-5.webp"
    }

];


/* =========================================
   ELEMENTS AND STATE
========================================= */

const certificateGallery =
    document.getElementById("certificateGallery");

const featuredCertificates =
    document.getElementById("featuredCertificates");

const certificateSearch =
    document.getElementById("certificateSearch");

const certificateCount =
    document.getElementById("certificateCount");

const certificateEmpty =
    document.getElementById("certificateEmpty");

const certificateFilters =
    document.querySelectorAll(".cert-filter");

const certificateModal =
    document.getElementById("certificateModal");

let activeCertificateCategory = "all";
let certificateQuery = "";
let certificateViewerRequest = 0;
let previousCertificateFocus = null;


/* =========================================
   CERTIFICATE MEDIA
========================================= */

function isCertificatePDF(file) {

    return /\.pdf$/i.test(file || "");

}


function createCertificatePreview(certificate) {

    const showImage =
        certificate.file &&
        !isCertificatePDF(certificate.file);

    return `

        <div class="cert-preview"
            style="--cert-color:${certificate.color}">

            <div class="cert-preview-placeholder">

                <div class="cert-preview-top">

                    <span>PROFESSIONAL LEARNING</span>

                    <i data-lucide="award"></i>

                </div>

                <div class="cert-preview-center">

                    <i data-lucide="${certificate.icon}"></i>

                    <h3>${certificate.issuer}</h3>

                    <p>${certificate.type}</p>

                </div>

                <div class="cert-preview-bottom">

                    <span>SHASHANK SHARMA</span>

                    <i data-lucide="badge-check"></i>

                </div>

            </div>

            ${showImage ? `

                <img
                    class="cert-preview-image"
                    src="${certificate.file}"
                    alt="${certificate.title} certificate"
                    loading="lazy">

            ` : ""}

        </div>

    `;

}


/* =========================================
   CERTIFICATE CARD
========================================= */

function createCertificateCard(certificate) {

    return `

        <article class="cert-card">

            ${createCertificatePreview(certificate)}

            <div class="cert-card-content">

                <div class="cert-card-meta">

                    <span class="category">
                        ${certificate.type}
                    </span>

                    ${certificate.featured ? `

                        <i data-lucide="badge-check"
                            class="cert-professional-icon">
                        </i>

                    ` : ""}

                </div>

                <p class="cert-issuer">
                    ${certificate.issuer}
                </p>

                <h3>${certificate.title}</h3>

                <p class="cert-description">
                    ${certificate.description}
                </p>

                ${certificate.date ? `

                    <div class="cert-date">

                        <i data-lucide="calendar-days"></i>

                        ${certificate.date}

                    </div>

                ` : ""}

                <div class="tags">

                    ${certificate.skills.map(skill =>
                        `<span>${skill}</span>`
                    ).join("")}

                </div>

                <button
                    class="cert-view-button"
                    data-certificate="${certificate.id}">

                    View certificate

                    <i data-lucide="maximize-2"></i>

                </button>

            </div>

        </article>

    `;

}


/* =========================================
   FEATURED CERTIFICATIONS
========================================= */

function renderFeaturedCertificates() {

    if (!featuredCertificates) return;

    featuredCertificates.innerHTML = certificates
        .filter(certificate => certificate.featured)
        .map(certificate => `

            <article class="cert-featured-card">

                <div class="cert-featured-cover"
                    style="--cert-color:${certificate.color}">

                    <span>ALTERYX DESIGNER</span>

                    <div>

                        <i data-lucide="award"></i>

                        <h3>
                            ${certificate.id === "alteryx-core"
                                ? "Core."
                                : "Advanced."}
                        </h3>

                        <p>CERTIFIED</p>

                    </div>

                    <span>PROFESSIONAL CERTIFICATION</span>

                </div>

                <div class="cert-featured-content">

                    <span class="category">
                        PROFESSIONAL CERTIFICATION
                    </span>

                    <h3>${certificate.title}</h3>

                    <p>${certificate.description}</p>

                    <div class="tags">

                        ${certificate.skills.map(skill =>
                            `<span>${skill}</span>`
                        ).join("")}

                    </div>

                    <button class="btn btn-outline"
                        data-certificate="${certificate.id}">

                        View credential

                        <i data-lucide="arrow-up-right"></i>

                    </button>

                </div>

            </article>

        `).join("");

}


/* =========================================
   GALLERY RENDERING
========================================= */

function renderCertificates() {

    if (!certificateGallery) return;

    const query = certificateQuery.toLowerCase().trim();

    const filtered = certificates.filter(certificate => {

        const matchesCategory =

            activeCertificateCategory === "all" ||

            certificate.category === activeCertificateCategory;

        const searchable = [

            certificate.title,
            certificate.issuer,
            certificate.type,
            certificate.description,
            ...certificate.skills

        ].join(" ").toLowerCase();

        return matchesCategory &&
            searchable.includes(query);

    });

    certificateGallery.innerHTML = filtered
        .map(createCertificateCard)
        .join("");

    if (certificateCount) {

        certificateCount.textContent =
            `Showing ${filtered.length} of ${certificates.length} credentials`;

    }

    if (certificateEmpty) {

        certificateEmpty.hidden = filtered.length !== 0;

    }

    initialiseCertificateImages();

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


/* =========================================
   MISSING IMAGE HANDLING
========================================= */

function initialiseCertificateImages() {

    document.querySelectorAll(".cert-preview-image")
        .forEach(image => {

            image.addEventListener("error", () => {

                image.remove();

            });

            if (image.complete && !image.naturalWidth) {

                image.remove();

            }

        });

}


/* =========================================
   FILTERS
========================================= */

function setCertificateCategory(category) {

    activeCertificateCategory = category;

    certificateFilters.forEach(button => {

        const active = button.dataset.category === category;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });

    renderCertificates();

}


certificateFilters.forEach(button => {

    button.addEventListener("click", () => {

        setCertificateCategory(button.dataset.category);

    });

});


certificateSearch?.addEventListener("input", event => {

    certificateQuery = event.target.value;

    renderCertificates();

});


document.getElementById("resetCertificates")
    ?.addEventListener("click", () => {

        certificateQuery = "";

        if (certificateSearch) {

            certificateSearch.value = "";

        }

        setCertificateCategory("all");

        certificateSearch?.focus();

    });


/* =========================================
   CERTIFICATE VIEWER PLACEHOLDER
========================================= */

function certificateUnavailable(certificate) {

    return `

        <div class="cert-modal-placeholder">

            <i data-lucide="award"></i>

            <h3>${certificate.title}</h3>

            <p>
                The original certificate preview
                will be available once the file is added.
            </p>

        </div>

    `;

}


/* =========================================
   OPEN CERTIFICATE VIEWER
========================================= */

async function openCertificate(id) {

    const certificate = certificates.find(
        item => item.id === id
    );

    if (!certificate || !certificateModal) return;

    const request = ++certificateViewerRequest;

    previousCertificateFocus = document.activeElement;

    const body =
        document.getElementById("modalCertificateBody");

    const originalLink =
        document.getElementById("openCertificateFile");

    document.getElementById("modalIssuer")
        .textContent = certificate.issuer;

    document.getElementById("modalCertificateTitle")
        .textContent = certificate.title;

    document.getElementById("modalCertificateDate")
        .textContent = certificate.date || certificate.type;

    originalLink.hidden = true;
    originalLink.removeAttribute("href");

    body.innerHTML = certificateUnavailable(certificate);

    if (!certificateModal.open) {

        certificateModal.showModal();

    }

    document.body.classList.add("cert-modal-open");

    if (window.lucide) {

        window.lucide.createIcons();

    }

    if (!certificate.file) return;

    try {

        const response = await fetch(
            certificate.file,
            { method: "HEAD" }
        );

        if (!response.ok) return;

        const contentType =
            response.headers.get("content-type") || "";

        if (contentType.includes("text/html")) return;

        if (
            request !== certificateViewerRequest ||
            !certificateModal.open
        ) return;

        if (isCertificatePDF(certificate.file)) {

            body.innerHTML = `

                <iframe
                    src="${certificate.file}"
                    title="${certificate.title}"
                    class="cert-pdf-viewer">
                </iframe>

            `;

            originalLink.href = certificate.file;
            originalLink.hidden = false;

        } else {

            const image = document.createElement("img");

            image.alt = certificate.title;
            image.className = "cert-full-image";

            image.onload = () => {

                if (
                    request !== certificateViewerRequest ||
                    !certificateModal.open
                ) return;

                body.replaceChildren(image);

                originalLink.href = certificate.file;
                originalLink.hidden = false;

            };

            image.src = certificate.file;

        }

    } catch (error) {

        // The placeholder remains visible if the file is missing.

    }

}


/* =========================================
   VIEWER EVENTS
========================================= */

document.addEventListener("click", event => {

    const button = event.target.closest(
        "[data-certificate]"
    );

    if (button) {

        openCertificate(button.dataset.certificate);

    }

});


document.getElementById("closeCertificateModal")
    ?.addEventListener("click", () => {

        certificateModal?.close();

    });


certificateModal?.addEventListener("click", event => {

    if (event.target === certificateModal) {

        certificateModal.close();

    }

});


certificateModal?.addEventListener("close", () => {

    certificateViewerRequest++;

    document.body.classList.remove("cert-modal-open");

    document.getElementById("modalCertificateBody")
        .replaceChildren();

    previousCertificateFocus?.focus();

});


/* =========================================
   INITIALISE PAGE
========================================= */

renderFeaturedCertificates();

renderCertificates();
