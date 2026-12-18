

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
     e.preventDefault();
     const name = document.getElementById("name").value.trim();
     const email = document.getElementById("email").value.trim();
     const message = document.getElementById("message").value.trim();
     const status = document.getElementById("form-status");

     if (!name || !email.includes("@") || !message) {
        status.textContent = "Please complete all fields with a valid email.";
        return;
     }
    
     status.textContent = "Message validated.";
     contactForm.reset();
});
}