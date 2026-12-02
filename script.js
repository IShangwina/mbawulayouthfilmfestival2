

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
