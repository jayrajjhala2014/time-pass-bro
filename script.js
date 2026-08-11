/* =========================================================
   VIVIKANAND UPPER PRIMARY SCHOOL
   COMPLETE SCRIPT.JS — PART 1 TO PART 5
========================================================= */


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");


if (menuBtn && navMenu) {

    menuBtn.addEventListener(
        "click",
        function () {

            navMenu.classList.toggle(
                "active"
            );

            if (
                navMenu.classList.contains(
                    "active"
                )
            ) {

                menuBtn.textContent = "✕";

            } else {

                menuBtn.textContent = "☰";

            }

        }
    );


    navMenu
        .querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    navMenu.classList.remove(
                        "active"
                    );

                    menuBtn.textContent = "☰";

                }
            );

        });

}


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            if (navMenu) {
                navMenu.classList.remove(
                    "active"
                );
            }

            if (menuBtn) {
                menuBtn.textContent = "☰";
            }

            closePortal();

        }

    }
);


/* =========================================================
   NAVBAR SCROLL
========================================================= */

const navbar =
    document.querySelector(".navbar");


function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 40) {

        navbar.classList.add(
            "scrolled"
        );

    } else {

        navbar.classList.remove(
            "scrolled"
        );

    }

}


window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
);

updateNavbar();


/* =========================================================
   SMOOTH SCROLL
========================================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    link.getAttribute(
                        "href"
                    );

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }


                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) return;


                event.preventDefault();


                const navbarHeight =
                    navbar
                        ? navbar.offsetHeight
                        : 0;


                const position =
                    target.getBoundingClientRect()
                        .top +
                    window.scrollY -
                    navbarHeight;


                window.scrollTo({

                    top: position,

                    behavior: "smooth"

                });

            }
        );

    });


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(
        ".section-heading," +
        ".about-grid," +
        ".stat," +
        ".academic-card," +
        ".facility-card," +
        ".activity-card," +
        ".why-item," +
        ".contact-card," +
        ".news-card," +
        ".event-card," +
        ".achievement-card," +
        ".testimonial," +
        ".notice-item," +
        ".gallery-item," +
        ".house-card," +
        ".resource-card," +
        ".info-card"
    );


if (
    "IntersectionObserver"
    in window
) {

    const observer =
        new IntersectionObserver(
            function (
                entries,
                observer
            ) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add(
                                    "revealed"
                                );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.08
            }
        );


    revealElements.forEach(
        function (element) {

            element.classList.add(
                "reveal"
            );

            observer.observe(
                element
            );

        }
    );

} else {

    revealElements.forEach(
        function (element) {

            element.classList.add(
                "revealed"
            );

        }
    );

}


/* =========================================================
   FAQ ACCORDION
========================================================= */

const faqQuestions =
    document.querySelectorAll(
        ".faq-question"
    );


faqQuestions.forEach(
    function (question) {

        question.addEventListener(
            "click",
            function () {

                const item =
                    question.closest(
                        ".faq-item"
                    );

                if (!item) return;


                const wasOpen =
                    item.classList.contains(
                        "active"
                    );


                document
                    .querySelectorAll(
                        ".faq-item"
                    )
                    .forEach(
                        function (faq) {

                            faq.classList.remove(
                                "active"
                            );

                        }
                    );


                if (!wasOpen) {

                    item.classList.add(
                        "active"
                    );

                }

            }
        );

    }
);


/* =========================================================
   GALLERY FILTER
========================================================= */

const galleryFilters =
    document.querySelectorAll(
        ".gallery-filter"
    );

const galleryItems =
    document.querySelectorAll(
        ".gallery-item"
    );


galleryFilters.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const filter =
                    button.getAttribute(
                        "data-filter"
                    );


                galleryFilters.forEach(
                    function (item) {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                galleryItems.forEach(
                    function (item) {

                        const category =
                            item.getAttribute(
                                "data-category"
                            );


                        if (
                            filter === "all" ||
                            category === filter
                        ) {

                            item.classList.remove(
                                "hidden"
                            );

                        } else {

                            item.classList.add(
                                "hidden"
                            );

                        }

                    }
                );

            }
        );

    }
);

/* =========================================================
   ADMISSION FORM → WHATSAPP
========================================================= */

const admissionForm =
    document.getElementById("admissionForm");

const formSuccess =
    document.getElementById("formSuccess");


/* CHANGE THIS TO THE SCHOOL'S WHATSAPP NUMBER
   Include country code.
   India example: +91
   Do NOT use +, spaces, or dashes.
*/

const SCHOOL_WHATSAPP =
    "+91";


if (admissionForm) {

    admissionForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            if (!admissionForm.checkValidity()) {

                admissionForm.reportValidity();

                return;

            }


            const parentName =
                document.getElementById(
                    "parentName"
                ).value.trim();


            const studentName =
                document.getElementById(
                    "studentName"
                ).value.trim();


            const phoneNumber =
                document.getElementById(
                    "phoneNumber"
                ).value.trim();


            const emailAddress =
                document.getElementById(
                    "emailAddress"
                ).value.trim();


            const classSelect =
                document.getElementById(
                    "classSelect"
                ).value;


            const sessionSelect =
                document.getElementById(
                    "sessionSelect"
                ).value;


            const message =
                document.getElementById(
                    "message"
                ).value.trim();


            /* Create WhatsApp message */

            const whatsappMessage =
`🎓 *VIVIKANAND UPPER PRIMARY SCHOOL*
📋 *NEW ADMISSION ENQUIRY*

👨‍👩‍👧 *Parent / Guardian:* ${parentName}

👨‍🎓 *Student:* ${studentName}

📚 *Class:* ${classSelect}

📅 *Session:* ${sessionSelect}

📱 *Mobile:* ${phoneNumber}

📧 *Email:* ${emailAddress || "Not provided"}

💬 *Message:*
${message || "No additional message"}

━━━━━━━━━━━━━━━━━━
This enquiry was submitted through the school website.`;


            const whatsappURL =
                "https://wa.me/" +
                SCHOOL_WHATSAPP +
                "?text=" +
                encodeURIComponent(
                    whatsappMessage
                );


            /* Open WhatsApp */

            window.open(
                whatsappURL,
                "_blank",
                "noopener,noreferrer"
            );


            /* Show success message */

            if (formSuccess) {

                formSuccess.classList.add(
                    "show"
                );

                formSuccess.innerHTML = `
                    <strong>✓ WhatsApp Ready</strong>
                    <span>
                        WhatsApp has been opened with
                        your admission enquiry.
                    </span>
                `;

            }


            /* Reset form */

            admissionForm.reset();


            setTimeout(
                function () {

                    if (formSuccess) {

                        formSuccess.classList.remove(
                            "show"
                        );

                    }

                },
                7000
            );

        }
    );

}

/* =========================================================
   PORTAL MODAL
========================================================= */

const portalModal =
    document.getElementById(
        "portalModal"
    );

const modalClose =
    document.getElementById(
        "modalClose"
    );

const portalType =
    document.getElementById(
        "portalType"
    );

const parentLoginBtn =
    document.getElementById(
        "parentLoginBtn"
    );

const studentLoginBtn =
    document.getElementById(
        "studentLoginBtn"
    );


function openPortal(type) {

    if (!portalModal) return;


    if (portalType) {

        portalType.textContent =
            type === "parent"
                ? "PARENT PORTAL"
                : "STUDENT PORTAL";

    }


    portalModal.classList.add(
        "show"
    );

    portalModal.setAttribute(
        "aria-hidden",
        "false"
    );


    const username =
        document.getElementById(
            "portalUsername"
        );


    if (username) {

        setTimeout(
            function () {

                username.focus();

            },
            150
        );

    }

}


function closePortal() {

    if (!portalModal) return;


    portalModal.classList.remove(
        "show"
    );

    portalModal.setAttribute(
        "aria-hidden",
        "true"
    );

}


if (parentLoginBtn) {

    parentLoginBtn.addEventListener(
        "click",
        function () {

            openPortal("parent");

        }
    );

}


if (studentLoginBtn) {

    studentLoginBtn.addEventListener(
        "click",
        function () {

            openPortal("student");

        }
    );

}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closePortal
    );

}


if (portalModal) {

    portalModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target ===
                portalModal
            ) {

                closePortal();

            }

        }
    );

}


/* =========================================================
   PORTAL LOGIN DEMO
========================================================= */

const portalForm =
    document.getElementById(
        "portalForm"
    );

const portalMessage =
    document.getElementById(
        "portalMessage"
    );


if (portalForm) {

    portalForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const username =
                document
                    .getElementById(
                        "portalUsername"
                    )
                    .value
                    .trim();


            if (!username) return;


            if (portalMessage) {

                portalMessage.textContent =
                    "Demo login received. Connect this form to your real school authentication system.";

            }

        }
    );

}


/* =========================================================
   CURRENT YEAR
========================================================= */

const yearElements =
    document.querySelectorAll(
        "[data-current-year]"
    );


yearElements.forEach(
    function (element) {

        element.textContent =
            new Date().getFullYear();

    }
);


/* =========================================================
   MOBILE RESIZE
========================================================= */

window.addEventListener(
    "resize",
    function () {

        if (
            window.innerWidth > 1000 &&
            navMenu
        ) {

            navMenu.classList.remove(
                "active"
            );

            if (menuBtn) {
                menuBtn.textContent =
                    "☰";
            }

        }

    }
);


/* =========================================================
   PAGE READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        document.body.classList.add(
            "page-ready"
        );

    }
);


/* =========================================================
   PART 6 — SCHOOL WHATSAPP BUTTON
========================================================= */

const schoolWhatsAppBtn =
    document.getElementById(
        "schoolWhatsAppBtn"
    );


/*
   CHANGE THIS NUMBER TO THE SCHOOL'S
   REAL WHATSAPP NUMBER.

   India example:
   
*/

const SCHOOL_WHATSAPP_NUMBER =
    "91;


if (schoolWhatsAppBtn) {

    schoolWhatsAppBtn.addEventListener(
        "click",
        function (event) {

            event.preventDefault();


            const message =
                "Hello VIVIKANAND UPPER PRIMARY SCHOOL. " +
                "I would like to get information about the school.";


            const url =
                "https://wa.me/" +
                SCHOOL_WHATSAPP_NUMBER +
                "?text=" +
                encodeURIComponent(message);


            window.open(
                url,
                "_blank",
                "noopener,noreferrer"
            );

        }
    );

}

/* =========================================================
   PART 7 — ANIMATED SCHOOL COUNTERS
========================================================= */

const counters =
    document.querySelectorAll(
        "[data-counter]"
    );


function animateCounter(element) {

    const target =
        Number(
            element.getAttribute(
                "data-counter"
            )
        );

    let current = 0;

    const duration = 1400;

    const start =
        performance.now();


    function update(time) {

        const progress =
            Math.min(
                (time - start) /
                duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        current =
            Math.floor(
                eased * target
            );


        element.textContent =
            current;


        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        } else {

            element.textContent =
                target;

        }

    }


    requestAnimationFrame(
        update
    );

}


if (
    "IntersectionObserver"
    in window
) {

    const counterObserver =
        new IntersectionObserver(
            function (
                entries,
                observer
            ) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            animateCounter(
                                entry.target
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.5
            }
        );


    counters.forEach(
        function (counter) {

            counterObserver.observe(
                counter
            );

        }
    );

} else {

    counters.forEach(
        function (counter) {

            counter.textContent =
                counter.getAttribute(
                    "data-counter"
                );

        }
    );

}


/* =========================================================
   PART 12 — PORTAL LOGIN DEMO
========================================================= */

const portalLoginForm =
    document.getElementById(
        "portalLoginForm"
    );

const portalLoginMessage =
    document.getElementById(
        "portalLoginMessage"
    );


if (portalLoginForm) {

    portalLoginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const user =
                document.getElementById(
                    "portalUser"
                ).value.trim();

            const password =
                document.getElementById(
                    "portalPassword"
                ).value.trim();


            if (!user || !password) {

                portalLoginMessage.textContent =
                    "Please enter your ID and password.";

                return;
            }


            /*
             * FRONT-END DEMO
             *
             * This does NOT authenticate real users.
             * A real school portal needs a secure
             * backend/database/authentication system.
             */

            portalLoginMessage.textContent =
                "Portal login system is ready for backend connection.";

        }
    );

}

/* ==================================================
   PART 14 — FOOTER + BACK TO TOP
================================================== */


/* CURRENT YEAR */

const footerYear =
    document.getElementById("footerYear");

if (footerYear) {

    footerYear.textContent =
        new Date().getFullYear();

}


/* BACK TO TOP */

const backToTop =
    document.getElementById("backToTop");


if (backToTop) {

    window.addEventListener(
        "scroll",
        function () {

            if (window.scrollY > 500) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        }
    );


    backToTop.addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}