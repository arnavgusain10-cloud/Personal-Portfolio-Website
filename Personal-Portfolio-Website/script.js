// Contact Form Validation

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("form-message");

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields!";
        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Thank you! Your message has been received.";
        formMessage.style.color = "#38bdf8";

        contactForm.reset();
    }

});