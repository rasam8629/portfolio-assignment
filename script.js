// Portfolio theme switcher
// This is the JavaScript feature for the portfolio.

const themeButton = document.getElementById("theme-toggle");
const themeIcon = themeButton.querySelector(".theme-icon");
const themeLabel = themeButton.querySelector(".theme-label");
const currentYear = document.getElementById("current-year");

// Set the footer year automatically.
currentYear.textContent = new Date().getFullYear();

// Apply the selected theme and keep the button accessible.
function setTheme(isDark) {
  document.body.classList.toggle("dark-theme", isDark);
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );
}

// Restore the user's last theme choice, if one was saved.
const savedTheme = localStorage.getItem("portfolio-theme");
setTheme(savedTheme === "dark");

// Change themes when the button is clicked.
themeButton.addEventListener("click", function () {
  const isDark = !document.body.classList.contains("dark-theme");
  setTheme(isDark);
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});
