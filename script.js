/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Open / close mobile menu

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// Close mobile menu when a navigation link is clicked

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});



/* =====================================================
   SCROLL REVEAL ANIMATION
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});



/* =====================================================
   PROJECT DETAILS MODAL
===================================================== */

const projectModal =
    document.getElementById("projectModal");

const modalClose =
    document.getElementById("modalClose");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalTechnologies =
    document.getElementById("modalTechnologies");

const modalFeatures =
    document.getElementById("modalFeatures");


// Project information

const projectData = {

    portfolio: {

        title: "Personal Portfolio Website",

        description:
            "A modern and responsive portfolio website designed to present professional information, skills and selected projects.",

        technologies:
            "HTML5, CSS3, JavaScript",

        features: [
            "Responsive design",
            "Clean and modern interface",
            "Project showcase",
            "Contact form",
            "Mobile navigation"
        ]

    },


    student: {

        title: "Student Resource Portal",

        description:
            "A simple student-focused portal that provides quick access to useful academic resources, important links and information.",

        technologies:
            "HTML5, CSS3, JavaScript",

        features: [
            "Easy navigation",
            "Responsive layout",
            "Organized resources",
            "Mobile-friendly interface",
            "Simple user experience"
        ]

    },


    business: {

        title: "Business Landing Page",

        description:
            "A professional landing page designed to introduce a business, highlight its services and encourage visitors to get in touch.",

        technologies:
            "HTML5, CSS3, Responsive Design",

        features: [
            "Professional hero section",
            "Service presentation",
            "Responsive design",
            "Clear call-to-action",
            "Contact section"
        ]

    }

};



// Open project modal

const projectButtons =
    document.querySelectorAll(
        ".project-details-btn"
    );


projectButtons.forEach((button) => {

    button.addEventListener("click", (event) => {

        event.preventDefault();


        const projectName =
            button.getAttribute("data-project");


        const project =
            projectData[projectName];


        if (!project) {
            return;
        }


        // Update modal content

        modalTitle.textContent =
            project.title;

        modalDescription.textContent =
            project.description;

        modalTechnologies.textContent =
            project.technologies;


        // Clear previous features

        modalFeatures.innerHTML = "";


        // Add new features

        project.features.forEach((feature) => {

            const listItem =
                document.createElement("li");

            listItem.textContent =
                feature;

            modalFeatures.appendChild(
                listItem
            );

        });


        // Show modal

        projectModal.classList.add("active");

        projectModal.setAttribute(
            "aria-hidden",
            "false"
        );


        // Prevent background scrolling

        document.body.style.overflow =
            "hidden";

    });

});



// Close project modal

modalClose.addEventListener("click", () => {

    closeProjectModal();

});



// Close modal when clicking outside content

projectModal.addEventListener(
    "click",
    (event) => {

        if (
            event.target === projectModal
        ) {

            closeProjectModal();

        }

    }
);



// Close modal using Escape key

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            projectModal.classList.contains("active")
        ) {

            closeProjectModal();

        }

    }
);



// Modal close function

function closeProjectModal() {

    projectModal.classList.remove(
        "active"
    );

    projectModal.setAttribute(
        "aria-hidden",
        "true"
    );


    // Allow page scrolling again

    document.body.style.overflow =
        "";

}



/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");

const submitButton =
    document.getElementById("submitButton");


// Form submission

contactForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        /* ---------------------------------------------
           HONEYPOT SPAM PROTECTION
        --------------------------------------------- */

        const website =
            document
                .getElementById("website")
                .value
                .trim();


        // Real users should leave this field empty.
        // Bots may automatically fill it.

        if (website !== "") {

            formMessage.textContent =
                "Unable to submit the form.";

            formMessage.style.color =
                "red";

            return;

        }



        /* ---------------------------------------------
           BASIC FORM VALIDATION
        --------------------------------------------- */

        const name =
            document
                .getElementById("name")
                .value
                .trim();

        const email =
            document
                .getElementById("email")
                .value
                .trim();

        const message =
            document
                .getElementById("message")
                .value
                .trim();


        // Check required fields

        if (
            name === "" ||
            email === "" ||
            message === ""
        ) {

            formMessage.textContent =
                "Please fill in all fields.";

            formMessage.style.color =
                "red";

            return;

        }



        /* ---------------------------------------------
           EMAIL VALIDATION
        --------------------------------------------- */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(email)
        ) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color =
                "red";

            return;

        }



        /* ---------------------------------------------
           DISABLE BUTTON WHILE SUBMITTING
        --------------------------------------------- */

        submitButton.disabled =
            true;

        submitButton.textContent =
            "Sending...";


        formMessage.textContent =
            "";



        /* ---------------------------------------------
           SEND DATA TO FORMSPREE
        --------------------------------------------- */

        try {

            const formData =
                new FormData(contactForm);


            const response =
                await fetch(
                    contactForm.action,
                    {
                        method: "POST",
                        body: formData,
                        headers: {
                            "Accept":
                                "application/json"
                        }
                    }
                );



            /* -----------------------------------------
               SUCCESS
            ----------------------------------------- */

            if (response.ok) {

                formMessage.textContent =
                    "Message sent successfully! I'll get back to you soon.";

                formMessage.style.color =
                    "green";


                // Clear form

                contactForm.reset();

            }


            /* -----------------------------------------
               SERVER ERROR
            ----------------------------------------- */

            else {

                formMessage.textContent =
                    "Something went wrong. Please try again.";

                formMessage.style.color =
                    "red";

            }

        }


        /* ---------------------------------------------
           NETWORK ERROR
        --------------------------------------------- */

        catch (error) {

            formMessage.textContent =
                "Unable to send the message. Please check your connection and try again.";

            formMessage.style.color =
                "red";

        }


        /* ---------------------------------------------
           ENABLE BUTTON AGAIN
        --------------------------------------------- */

        submitButton.disabled =
            false;

        submitButton.textContent =
            "Send Message";

    }
);