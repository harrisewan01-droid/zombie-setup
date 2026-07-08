(function () {
  var modal = document.getElementById("service-modal");
  var trigger = document.querySelector("[data-service-modal]");
  if (!modal || !trigger) return;

  var backdrop = modal.querySelector(".service-modal__backdrop");
  var closeBtn = modal.querySelector("[data-service-modal-close]");

  function openModal() {
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    if (closeBtn) closeBtn.focus();
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    trigger.focus();
  }

  trigger.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
})();
