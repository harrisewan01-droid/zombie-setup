(function () {
  var modal = document.getElementById("service-modal");
  if (!modal) return;

  var triggers = document.querySelectorAll("[data-service-modal]");
  if (!triggers.length) return;

  var backdrop = modal.querySelector(".service-modal__backdrop");
  var closeBtn = modal.querySelector("[data-service-modal-close]");
  var badgeEl = modal.querySelector(".service-modal__badge");
  var titleEl = modal.querySelector(".service-modal__title");
  var descEl = modal.querySelector(".service-modal__desc");
  var lastTrigger = null;

  var defaults = {
    badge: badgeEl ? badgeEl.textContent : "Error",
    title: titleEl ? titleEl.textContent : "Notice",
    desc: descEl ? descEl.textContent : ""
  };

  function openModal(trigger) {
    lastTrigger = trigger;
    if (badgeEl) {
      badgeEl.textContent = trigger.getAttribute("data-modal-badge") || defaults.badge;
    }
    if (titleEl) {
      titleEl.textContent = trigger.getAttribute("data-modal-title") || defaults.title;
    }
    if (descEl) {
      descEl.textContent = trigger.getAttribute("data-modal-desc") || defaults.desc;
    }
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    if (closeBtn) closeBtn.focus();
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(trigger);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
})();
