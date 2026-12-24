// =================================
// CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const serviceInput = document.getElementById("service");
    const messageInput = document.getElementById("message");

    const submitBtn = document.getElementById("submitBtn");
    const formStatus = document.getElementById("formStatus");


    // Display validation error
    function showError(input, message) {

        const formGroup = input.closest(".form-group");

        let error = formGroup.querySelector(".error-message");

        if (!error) {
            error = document.createElement("small");
            error.className = "error-message";
            formGroup.appendChild(error);
        }

        error.textContent = message;
        input.classList.add("input-error");
    }


    // Remove validation error
    function removeError(input) {

        const formGroup = input.closest(".form-group");

        const error = formGroup.querySelector(".error-message");

        if (error) {
            error.remove();
        }

        input.classList.remove("input-error");
    }


    // Validate name
    function validateName() {

        const name = nameInput.value.trim();

        if (!name) {
            showError(nameInput, "Name is required.");
            return false;
        }

        if (name.length < 3) {
            showError(nameInput, "Name must contain at least 3 characters.");
            return false;
        }

        if (!/^[\p{L}\p{M}\s'-]+$/u.test(name)) {
            showError(nameInput, "Please enter a valid name.");
            return false;
        }

        removeError(nameInput);
        return true;
    }


    // Validate email
    function validateEmail() {

        const email = emailInput.value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            showError(emailInput, "Email is required.");
            return false;
        }

        if (!emailRegex.test(email)) {
            showError(emailInput, "Please enter a valid email address.");
            return false;
        }

        removeError(emailInput);
        return true;
    }


    // Validate subject
    function validateSubject() {

        const subject = subjectInput.value.trim();

        if (!subject) {
            showError(subjectInput, "Subject is required.");
            return false;
        }

        if (subject.length < 5) {
            showError(subjectInput, "Subject must contain at least 5 characters.");
            return false;
        }

        removeError(subjectInput);
        return true;
    }


    // Validate service
    function validateService() {

        if (!serviceInput.value) {
            showError(serviceInput, "Please select a service.");
            return false;
        }

        removeError(serviceInput);
        return true;
    }


    // Validate message
    function validateMessage() {

        const message = messageInput.value.trim();

        if (!message) {
            showError(messageInput, "Message is required.");
            return false;
        }

        if (message.length < 20) {
            showError(messageInput, "Message must contain at least 20 characters.");
            return false;
        }

        removeError(messageInput);
        return true;
    }


    // Form submission
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formStatus.textContent = "";

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isServiceValid = validateService();
        const isMessageValid = validateMessage();

        const isFormValid =
            isNameValid &&
            isEmailValid &&
            isSubjectValid &&
            isServiceValid &&
            isMessageValid;


        if (!isFormValid) {

            formStatus.textContent = "Please correct the highlighted fields.";
            formStatus.style.color = "#ff6464";

            return;
        }


        formStatus.textContent =
            "Validation successful! Your form is ready to submit.";

        formStatus.style.color = "#22c55e";

    });


    // Remove errors while typing
    const inputs = [
        nameInput,
        emailInput,
        subjectInput,
        serviceInput,
        messageInput
    ];

    inputs.forEach(input => {

        input.addEventListener("input", () => {
            removeError(input);
        });

        input.addEventListener("change", () => {
            removeError(input);
        });

    });

}


// =================================
// MOBILE NAVBAR
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    // Open and close menu
    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu when clicking navigation links
    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });


    // Close menu when pressing Escape
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        }

    });

}