/* ================
   DARK MODE
========================= */

const darkButton = document.getElementById("dark-toggle");

if (darkButton) {

    if (localStorage.getItem("darkMode") === "on") {

        document.body.classList.add("dark-mode");
        darkButton.textContent = "Light Mode";

    }

    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("darkMode", "on");
            darkButton.textContent = "Light Mode";

        } else {

            localStorage.setItem("darkMode", "off");
            darkButton.textContent = "Dark Mode";

        }

    });

}

/* ====================
   CONTACT FORM POPUP
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert(
            "Thank you for your message. We will get back to you soon."
        );

        contactForm.reset();

    });

}

/* =============
   ACTIVITY FILTER
========================= */

const activityFilter =
    document.getElementById("activityFilter");

if (activityFilter) {

    activityFilter.addEventListener("change", function () {

        const selectedLevel = this.value;

        const activityCards =
            document.querySelectorAll(".activity-card");

        activityCards.forEach(function (card) {

            const level =
                card.getAttribute("data-level");

            if (
                selectedLevel === "all" ||
                level === selectedLevel
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}