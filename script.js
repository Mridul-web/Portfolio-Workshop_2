const menuButton = document.getElementById("menu-button");
const navLinks = document.querySelector(".nav-links");

function toggleMenu() {
    navLinks.classList.toggle("open");

    const isExpanded = navLinks.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isExpanded);

    menuButton.innerHTML = isExpanded ? "✕" : "☰";
}

menuButton.addEventListener("click", toggleMenu);

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        if (navLinks.classList.contains("open")) {
            toggleMenu();
        }
    });
});

const contactForm = document.getElementById("contact-form-id");
const messageDiv = document.getElementById("form-message");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();  

        const nameInput = document.getElementById("name").value.trim();
        const emailInput = document.getElementById("email").value.trim();
        const queryInput = document.getElementById("query").value.trim();
        if (nameInput === "" || emailInput === "" || queryInput === "") {
            messageDiv.textContent = "Please fill out all fields before submitting.";
            messageDiv.style.color = "red";
            return;
        }
        messageDiv.textContent = "Thank you! Your query has been submitted.";
        messageDiv.style.color = "green";

        contactForm.reset();
    });
}
