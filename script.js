
/* =========================================
   1. LIGHT AND DARK MODE
   Remembers the visitor's theme preference.
========================================= */

const root = document.documentElement;
const themeButton = document.querySelector("#themeIcon");

function applyTheme(theme) {
  root.dataset.theme = theme;

  const dark = theme === "dark";

  document.querySelector("#themeSymbol").textContent =
    dark ? "☀" : "☾";

  document.querySelector("#themeLabel").textContent =
    dark ? "Light mode" : "Dark mode";

  themeButton.setAttribute(
    "aria-label",
    dark ? "Switch to light mode" : "Switch to dark mode"
  );
}

// Apply the initial theme.
applyTheme(
  root.dataset.theme === "light" ? "light" : "dark"
);

// Switch themes when the button is clicked.
themeButton.addEventListener("click", () => {
  const theme =
    root.dataset.theme === "dark" ? "light" : "dark";

  applyTheme(theme);

  // Save the selected theme for future visits.
  try {
    localStorage.setItem("emi-theme", theme);
  } catch (error) {
    // Theme switching still works without localStorage.
  }
});


/* =========================================
   2. MOBILE NAVIGATION
   Opens and closes the mobile menu.
========================================= */

const menu = document.querySelector("#menuToggle");
const links = document.querySelector("#navLinks");

function closeMenu() {
  links.classList.remove("show");
  menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  const open = links.classList.toggle("show");

  menu.setAttribute("aria-expanded", String(open));
});

// Close the menu after selecting a navigation link.
links.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// Allow users to close the menu using Escape.
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});


/* =========================================
   3. SCROLL REVEAL ANIMATIONS
   Reveals sections as they enter the viewport.
========================================= */

if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  const observer = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          // Animate each section only once.
          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.08
    }
  );

  // Observe all sections with the reveal class.
  document.querySelectorAll(".reveal").forEach(section => {

    section.classList.add("ready");

    observer.observe(section);

  });

}


/* =========================================
   4. SCROLL PROGRESS INDICATOR
   Displays reading progress at the top.
========================================= */

function updateProgress() {

  const distance =
    root.scrollHeight - window.innerHeight;

  const progress =
    distance > 0
      ? Math.min(
          100,
          Math.max(
            0,
            window.scrollY / distance * 100
          )
        )
      : 0;

  document.querySelector(".progress").style.width =
    progress + "%";

}

// Update the indicator when scrolling.
window.addEventListener(
  "scroll",
  updateProgress,
  { passive: true }
);

// Recalculate when the window changes size.
window.addEventListener("resize", updateProgress);

// Initialize the progress indicator.
updateProgress();


/* =========================================
   5. PROJECT FILTERING
   Displays projects based on their category.
========================================= */

document.querySelectorAll("[data-filter]").forEach(button => {

  button.addEventListener("click", () => {

    // Update the selected filter button.
    document.querySelectorAll("[data-filter]").forEach(item => {

      item.classList.toggle(
        "active",
        item === button
      );

      item.setAttribute(
        "aria-pressed",
        String(item === button)
      );

    });

    // Show or hide projects based on the selected category.
    document.querySelectorAll("[data-category]").forEach(card => {

      card.hidden =
        button.dataset.filter !== "all" &&
        card.dataset.category !== button.dataset.filter;

    });

  });

});


/* =========================================
   6. CONTACT FORM — EMAILJS
   Sends messages directly from the website.
========================================= */

const form = document.querySelector("#contactForm");

// Only run this functionality on the contact page.
if (form) {

  form.addEventListener("submit", async event => {

    // Prevent the browser from refreshing the page.
    event.preventDefault();

    const status = document.querySelector("#formStatus");
    const submit = form.querySelector("button");

    // Prevent duplicate submissions.
    submit.disabled = true;

    status.textContent = "Sending…";

    try {

      // Check whether EmailJS has loaded.
      if (!window.emailjs) {
        throw new Error("Email service unavailable");
      }

      // Initialize EmailJS using your existing public key.
      emailjs.init({
        publicKey: "56HvsQe-WrtdKTMOF"
      });

      // Collect the information entered into the form.
      const data = Object.fromEntries(
        new FormData(form)
      );

      // Send the message using your existing configuration.
      await emailjs.send(
        "service_pohx96a",
        "template_erndast",
        data
      );

      // Display success only after EmailJS confirms delivery.
      status.textContent =
        "Message sent. Thank you!";

      // Clear the form after successful submission.
      form.reset();

    } catch (error) {

      // Display an error message if sending fails.
      status.textContent =
        "Unable to send. Please email me directly at emioguntunde@gmail.com.";

    } finally {

      // Allow the visitor to submit another message.
      submit.disabled = false;

    }

  });

}
