// js/tabs.js
document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const pageTitle = document.getElementById("page-title");

  function switchTab(targetId, labelText) {
    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === targetId;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", isSelected);
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetId);
    });

    if (pageTitle && labelText) {
      pageTitle.textContent = `N3840N ${labelText}`;
      document.title = `N3840N ${labelText}`;
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab, btn.dataset.title);
    });
  });
});
