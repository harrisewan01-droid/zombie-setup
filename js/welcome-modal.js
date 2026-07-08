(function () {
  var STORAGE_KEY = "zombie-welcome-hidden";

  if (localStorage.getItem(STORAGE_KEY) === "1") {
    return;
  }

  var modal = document.createElement("div");
  modal.className = "welcome-modal";
  modal.id = "welcome-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "welcome-modal-title");
  modal.innerHTML =
    '<div class="welcome-modal__backdrop" data-welcome-close></div>' +
    '<div class="welcome-modal__panel">' +
      '<button type="button" class="welcome-modal__x" data-welcome-close aria-label="Close welcome message">&times;</button>' +
      '<div class="welcome-modal__header">' +
        '<span class="welcome-modal__alert">Please Read</span>' +
        '<h2 class="welcome-modal__title" id="welcome-modal-title">Welcome to Zombie Setup Guide</h2>' +
      '</div>' +
      '<div class="welcome-modal__body">' +
        '<p>Before you begin, please ensure your license key is ready and you have enough time to complete the full setup without interruption.</p>' +
        '<p>Follow each step in order and exactly as shown. Skipping or rushing steps may prevent the software from working correctly.</p>' +
        '<p>If you need help, contact our team on <a href="https://discord.gg/bgA3BAHATm" target="_blank" rel="noopener noreferrer">Discord</a> or visit the <a href="common-fixes.html">Common Fixes</a> page.</p>' +
      '</div>' +
      '<p class="welcome-modal__signoff">— Zombie Development Team</p>' +
      '<label class="welcome-modal__remember">' +
        '<input type="checkbox" id="welcome-modal-dismiss"> Don\'t show this message again' +
      '</label>' +
    '</div>';

  document.body.appendChild(modal);

  var dismissCheckbox = modal.querySelector("#welcome-modal-dismiss");

  function closeModal() {
    if (dismissCheckbox && dismissCheckbox.checked) {
      localStorage.setItem(STORAGE_KEY, "1");
    }

    modal.remove();
    document.body.classList.remove("modal-open");
  }

  modal.querySelectorAll("[data-welcome-close]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function onKeydown(e) {
    if (e.key === "Escape") {
      closeModal();
      document.removeEventListener("keydown", onKeydown);
    }
  });

  document.body.classList.add("modal-open");
})();
