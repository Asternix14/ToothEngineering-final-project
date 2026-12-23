/* Mobile menu */
function openMenu() {
  document.body.classList.add("menu--open");
  document.querySelector(".btn__menu--open").setAttribute("aria-expanded", "true");
  document.querySelector(".btn__menu--close").focus();
}

function closeMenu() {
  document.body.classList.remove("menu--open");
  document.querySelector(".btn__menu--open").setAttribute("aria-expanded", "false");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

/* Review mode: add ?review to any page URL to outline guessed (placeholder) content */
if (new URLSearchParams(window.location.search).has("review")) {
  document.body.classList.add("review--on");
}

/* Hours table: highlight today's row */
const hoursRows = document.querySelectorAll("[data-day]");
const today = new Date().getDay();
hoursRows.forEach((row) => {
  if (Number(row.dataset.day) === today) {
    row.classList.add("hours__row--today");
  }
});

/* Footer year */
document.querySelectorAll(".footer__year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

/* Appointment request form (Formspree) */
const appointmentForm = document.querySelector(".appointment__form");

if (appointmentForm) {
  appointmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = appointmentForm.querySelector(".appointment__status");
    const button = appointmentForm.querySelector("button[type='submit']");

    function showStatus(message, type) {
      status.textContent = message;
      status.className =
        "appointment__status appointment__status--show appointment__status--" + type;
    }

    if (appointmentForm.action.includes("YOUR_FORM_ID")) {
      showStatus(
        "This form isn't connected yet. Please call us to book for now.",
        "error"
      );
      return;
    }

    button.disabled = true;
    button.textContent = "Sending...";

    try {
      const response = await fetch(appointmentForm.action, {
        method: "POST",
        body: new FormData(appointmentForm),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Request failed");

      appointmentForm.reset();
      showStatus(
        "Thanks! We got your request and will call you back to set a time.",
        "success"
      );
    } catch (error) {
      showStatus(
        "Something went wrong sending your request. Please call us instead.",
        "error"
      );
    } finally {
      button.disabled = false;
      button.textContent = "Send request";
    }
  });
}

/* Ages route: the little engine rolls to the stop you point at */
const stopsTrain = document.querySelector(".stops__train");

if (stopsTrain) {
  document.querySelectorAll(".stop").forEach((stop) => {
    function moveTrain() {
      stopsTrain.style.left = stop.offsetLeft + stop.offsetWidth / 2 + "px";
    }
    stop.addEventListener("mouseenter", moveTrain);
    stop.addEventListener("focusin", moveTrain);
  });
}
