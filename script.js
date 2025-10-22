function updateTime() {
  const timeElement = document.getElementById("current-time");
  if (timeElement) {
    timeElement.textContent = Date.now();
  }
}

// Optional: update every second
setInterval(updateTime, 1000);

// Contact form validation

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const successMsg = document.getElementById("success-msg");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form reload
    let isValid = true;

    // Clear previous errors
    document.querySelectorAll("small").forEach(el => el.textContent = "");

    // Name validation
    if (nameInput.value.trim() === "") {
      document.getElementById("test-contact-error-name").textContent = "Full name is required.";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
      document.getElementById("test-contact-error-email").textContent = "Enter a valid email address.";
      isValid = false;
    }

    // Subject validation
    if (subjectInput.value.trim() === "") {
      document.getElementById("test-contact-error-subject").textContent = "Subject is required.";
      isValid = false;
    }

    // Message validation
    if (messageInput.value.trim().length < 10) {
      document.getElementById("test-contact-error-message").textContent = "Message must be at least 10 characters.";
      isValid = false;
    }

    // If all inputs are valid
    if (isValid) {
      successMsg.hidden = false; // show success message
      form.reset(); // clear form
    } else {
      successMsg.hidden = true; // hide success message
    }
  });
});