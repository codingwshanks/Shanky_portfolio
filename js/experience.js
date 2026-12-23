
/* =========================================
   EXPERIENCE PAGE — VIDEO GALLERY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const videoContainers = document.querySelectorAll("[data-video]");

    videoContainers.forEach((container) => {

        const videoPath = container.dataset.video;
        const placeholder = container.querySelector(".video-placeholder");

        if (!videoPath || !placeholder) return;

        const video = document.createElement("video");

        video.controls = true;
        video.playsInline = true;
        video.preload = "none";

        video.setAttribute(
            "aria-label",
            container.closest(".video-card")
                ?.querySelector(".video-info h3")
                ?.textContent || "Creative showreel"
        );

        video.hidden = true;
        video.style.display = "none";

        container.appendChild(video);

        // Display the player only when valid metadata is loaded.

        video.addEventListener("loadedmetadata", () => {

            placeholder.hidden = true;

            video.hidden = false;
            video.style.display = "block";

        }, { once: true });

        // Keep the placeholder if the video is unavailable.

        video.addEventListener("error", () => {

            placeholder.hidden = false;

            video.remove();

        }, { once: true });

        // Pause other videos when one starts playing.

        video.addEventListener("play", () => {

            document.querySelectorAll("video").forEach((otherVideo) => {

                if (otherVideo !== video) {

                    otherVideo.pause();

                }

            });

        });

        // Load metadata when the video section approaches the viewport.

        const loadVideo = () => {

            video.preload = "metadata";
            video.src = videoPath;
            video.load();

        };

        if ("IntersectionObserver" in window) {

            const observer = new IntersectionObserver((entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        loadVideo();

                        observer.unobserve(container);

                    }

                });

            }, {

                rootMargin: "200px"

            });

            observer.observe(container);

        } else {

            loadVideo();

        }

    });

});
