
/* =========================================
   CONTACT PAGE
========================================= */

(() => {

    const form = document.getElementById("portfolioContactForm");

    const message = document.getElementById("contactMessage");

    const characterCount = document.getElementById(
        "contactCharacterCount"
    );

    const subject = document.getElementById("contactSubject");

    const submitButton = document.getElementById("contactSubmit");

    const submitText = document.getElementById("contactSubmitText");

    const formStatus = document.getElementById("contactFormStatus");

    const copyEmail = document.getElementById("copyEmail");

    let submitting = false;
    let copyTimeout;


    /* =====================================
       CHARACTER COUNTER
    ===================================== */

    function updateCharacterCount() {

        if (!message || !characterCount) return;

        characterCount.textContent =
            `${message.value.length} / 2000`;

    }

    message?.addEventListener("input", updateCharacterCount);

    updateCharacterCount();


    /* =====================================
       COPY EMAIL
    ===================================== */

    copyEmail?.addEventListener("click", async () => {

        try {

            await navigator.clipboard.writeText(
                "mrreese150103@gmail.com"
            );

            copyEmail.innerHTML =
                '<i data-lucide="check"></i>';

            copyEmail.title = "Email copied";

            copyEmail.setAttribute(
                "aria-label",
                "Email copied"
            );

            copyEmail.classList.add("copied");

            window.lucide?.createIcons();

            clearTimeout(copyTimeout);

            copyTimeout = setTimeout(() => {

                copyEmail.innerHTML =
                    '<i data-lucide="copy"></i>';

                copyEmail.title = "Copy email";

                copyEmail.setAttribute(
                    "aria-label",
                    "Copy email address"
                );

                copyEmail.classList.remove("copied");

                window.lucide?.createIcons();

            }, 2000);

        } catch (error) {

            window.prompt(
                "Copy this email address:",
                "mrreese150103@gmail.com"
            );

        }

    });


    /* =====================================
       COLLABORATION ENQUIRY BUTTONS
    ===================================== */

    document.querySelectorAll("[data-enquiry]")
        .forEach(button => {

            button.addEventListener("click", () => {

                if (subject) {

                    subject.value = button.dataset.enquiry;

                }

                document.getElementById("contactFormSection")
                    ?.scrollIntoView({

                        behavior: window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                        ).matches ? "instant" : "smooth"

                    });

                document.getElementById("contactName")
                    ?.focus({ preventScroll: true });

            });

        });


    /* =====================================
       FORM STATUS
    ===================================== */

    function showStatus(type, text) {

        if (!formStatus) return;

        formStatus.hidden = false;

        formStatus.className =
            `contact-form-status ${type}`;

        formStatus.textContent = text;

    }


    /* =====================================
       NETLIFY FORM SUBMISSION
    ===================================== */

    form?.addEventListener("submit", async event => {

        event.preventDefault();

        if (submitting || !form.reportValidity()) return;

        const localEnvironment = [

            "localhost",
            "127.0.0.1",
            "[::1]"

        ].includes(window.location.hostname)
            || window.location.protocol === "file:";

        if (localEnvironment) {

            showStatus(
                "notice",
                "Form validation is working. Message delivery will be available after Netlify deployment and Forms setup."
            );

            return;

        }

        submitting = true;

        submitButton.disabled = true;

        submitText.textContent = "Sending message...";

        formStatus.hidden = true;

        try {

            const formData = new FormData(form);

            const response = await fetch("/", {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/x-www-form-urlencoded"

                },

                body: new URLSearchParams(formData).toString()

            });

            if (!response.ok) {

                throw new Error("Submission failed");

            }

            showStatus(
                "success",
                "Thank you! Your message has been submitted."
            );

            form.reset();

            updateCharacterCount();

        } catch (error) {

            showStatus(
                "error",
                "Your message could not be submitted. Please try again or contact me directly by email or WhatsApp."
            );

        } finally {

            submitting = false;

            submitButton.disabled = false;

            submitText.textContent = "Send message";

        }

    });

})();
