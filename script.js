

// ============================
// MOBILE NAVIGATION MENU
// ============================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navmenu");

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

});

/* ===========================
   COUNTDOWN TIMER
=========================== */

document.addEventListener("DOMContentLoaded", () => {

    const countdowns = document.querySelectorAll("[data-countdown]");

    countdowns.forEach((countdown) => {

        const targetDate = new Date(countdown.dataset.date).getTime();

        const daysElement = countdown.querySelector("[data-days]");
        const hoursElement = countdown.querySelector("[data-hours]");
        const minutesElement = countdown.querySelector("[data-minutes]");
        const secondsElement = countdown.querySelector("[data-seconds]");

        const statusElement = countdown.parentElement.querySelector("[data-status]");

        if (
            !daysElement ||
            !hoursElement ||
            !minutesElement ||
            !secondsElement
        ) {
            return;
        }

        if (isNaN(targetDate)) {
            if (statusElement) {
                statusElement.textContent = "Invalid countdown date.";
            }
            return;
        }

        function updateCountdown() {

            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance <= 0) {

                daysElement.textContent = "00";
                hoursElement.textContent = "00";
                minutesElement.textContent = "00";
                secondsElement.textContent = "00";

                if (statusElement) {
                    statusElement.textContent = "The screening has started or is now over.";
                }

                clearInterval(timer);
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            daysElement.textContent = String(days).padStart(2, "0");
            hoursElement.textContent = String(hours).padStart(2, "0");
            minutesElement.textContent = String(minutes).padStart(2, "0");
            secondsElement.textContent = String(seconds).padStart(2, "0");

        }

        let timer;

        updateCountdown();

        timer = setInterval(updateCountdown, 1000);

    });

});



/* ===========================
    Slide show
=========================== */


/* ===========================
   FILMS HERO SLIDESHOW
=========================== */

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(
        ".films-slideshow .slide"
    );

    if (slides.length <= 1) return;

    let currentSlide = 0;

    setInterval(() => {

        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");

    }, 4000);

});



/* ===========================
   OPENING NIGHT COUNTDOWN
=========================== */

document.addEventListener("DOMContentLoaded", () => {

    const countdown = document.querySelector("[data-countdown]");

    if (countdown) {

        const targetDate = new Date(countdown.dataset.date).getTime();

        const days = countdown.querySelector("[data-days]");
        const hours = countdown.querySelector("[data-hours]");
        const minutes = countdown.querySelector("[data-minutes]");
        const seconds = countdown.querySelector("[data-seconds]");
        const status = countdown.querySelector("[data-status]");

        function updateCountdown() {

            const distance = targetDate - Date.now();

            if (distance <= 0) {
                days.textContent = "00";
                hours.textContent = "00";
                minutes.textContent = "00";
                seconds.textContent = "00";

                if (status) {
                    status.textContent = "Opening Night has begun!";
                }

                clearInterval(timer);
                return;
            }

            days.textContent = String(
                Math.floor(distance / 86400000)
            ).padStart(2, "0");

            hours.textContent = String(
                Math.floor((distance % 86400000) / 3600000)
            ).padStart(2, "0");

            minutes.textContent = String(
                Math.floor((distance % 3600000) / 60000)
            ).padStart(2, "0");

            seconds.textContent = String(
                Math.floor((distance % 60000) / 1000)
            ).padStart(2, "0");
        }

        updateCountdown();

        const timer = setInterval(updateCountdown, 1000);
    }


    /* ===========================
       OPENING NIGHT MODAL
    =========================== */

    const poster = document.getElementById("openingPoster");
    const modal = document.getElementById("openingModal");
    const closeButton = document.getElementById("closeOpeningModal");

    if (!poster || !modal || !closeButton) return;

    function openModal() {
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        poster.focus();
    }

    poster.addEventListener("click", openModal);

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {
            closeModal();
        }
    });

});
