// Simple button to show or hide a short message using textContent
const toggleBtn = document.getElementById("toggle-btn");
const toggleMsg = document.getElementById("toggle-msg");

toggleMsg.textContent =
  "Thanks for visiting my portfolio! Feel free to reach out by email, GitHub, or LinkedIn.";

toggleBtn.addEventListener("click", function () {
  const isHidden = toggleMsg.hidden;
  toggleMsg.hidden = !isHidden;
  toggleBtn.textContent = isHidden ? "Hide Message" : "Show Message";
  toggleBtn.setAttribute("aria-expanded", String(isHidden));
});
