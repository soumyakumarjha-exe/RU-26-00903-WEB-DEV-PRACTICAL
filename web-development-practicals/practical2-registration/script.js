// Basic form validation and confirmation using textContent (no innerHTML or alert)
const form = document.getElementById("reg-form");
const message = document.getElementById("form-message");
const dobInput = document.getElementById("dob");

// Set max date to today so future dates cannot be picked
const today = new Date().toISOString().split("T")[0];
dobInput.max = today;

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const dob = dobInput.value;
  const course = document.getElementById("course").value;
  const genderEl = document.querySelector('input[name="gender"]:checked');

  message.className = "message error";

  if (name.length < 2) {
    message.textContent = "Please enter a valid full name (at least 2 characters).";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    message.textContent = "Phone number must be 10 digits starting with 6, 7, 8, or 9.";
    return;
  }
  if (!dob || dob > today) {
    message.textContent = "Please choose a valid date of birth (not in the future).";
    return;
  }
  if (!genderEl) {
    message.textContent = "Please select a gender.";
    return;
  }
  if (!course) {
    message.textContent = "Please select a course.";
    return;
  }

  message.className = "message success";
  message.textContent =
    "Form submitted (demo only): " +
    name + " | " + genderEl.value + " | " + course + " | " + email + " | " + phone + " | DOB: " + dob;
});

form.addEventListener("reset", function () {
  message.className = "message";
  message.textContent = "";
});
