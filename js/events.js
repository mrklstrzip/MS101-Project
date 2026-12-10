// Connects page actions to the right lesson code.
// Sends button clicks to the right action.
document.addEventListener("click", (event) => {
  const moduleButton = event.target.closest("[data-module]");
  if (moduleButton) {
    current = Number(moduleButton.dataset.module);
    // Show the selected lesson.
    render();
    return;
  }

  const operationButton = event.target.closest("[data-op]");
  if (operationButton) {
    op = operationButton.dataset.op;
    document.querySelectorAll("[data-op]").forEach((button) => {
      button.classList.toggle("selected", button === operationButton);
    });
    updateSets();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    run(actionButton.dataset.action);
    return;
  }

  const truthButton = event.target.closest("[data-truth]");
  if (truthButton) {
    truthOp = truthButton.dataset.truth;
    renderTruth();
    return;
  }

  const booleanButton = event.target.closest("[data-bool]");
  if (booleanButton) {
    const p = $("#boolP").value === "true";
    const q = $("#boolQ").value === "true";
    const kind = booleanButton.dataset.bool;
    const value = kind === "and" ? p && q : kind === "or" ? p || q : !p;
    const badgeClass = value ? "yes" : "no";
    const label = value ? "TRUE" : "FALSE";
    show(
      "boolOut",
      `<b>${kind.toUpperCase()} result</b><span class="badge ${badgeClass}">${label}</span>`,
    );
    document.querySelectorAll("[data-bool]").forEach((button) => {
      button.classList.toggle("primary", button === booleanButton);
    });
  }
});

// Update the set result and diagram when the inputs change.
document.addEventListener("input", (event) => {
  if (event.target.id === "setA" || event.target.id === "setB") updateSets();
});

// Update logic results when an answer changes.
document.addEventListener("change", (event) => {
  if (event.target.id === "truthChoice") renderTruth();
});

// Open or close the sidebar on small screens.
$("#menuToggle").addEventListener("click", () => {
  $("#sidebar").classList.toggle("open");
  $("#drawerShade").classList.toggle("show");
});

$("#drawerShade").addEventListener("click", () => {
  $("#sidebar").classList.remove("open");
  $("#drawerShade").classList.remove("show");
});

// Show the first lesson when the page opens.
render();
