const CHECK_KEY = "dt-ops-brief-checks";

function loadChecks() {
  try {
    return JSON.parse(localStorage.getItem(CHECK_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveChecks(map) {
  localStorage.setItem(CHECK_KEY, JSON.stringify(map));
}

function initChecks() {
  const saved = loadChecks();
  document.querySelectorAll("input[type=checkbox][data-id]").forEach((box) => {
    const id = box.getAttribute("data-id");
    box.checked = Boolean(saved[id]);
    box.addEventListener("change", () => {
      const next = loadChecks();
      next[id] = box.checked;
      saveChecks(next);
    });
  });
}

function printBrief() {
  window.print();
}

document.addEventListener("DOMContentLoaded", () => {
  initChecks();
  const printBtn = document.getElementById("print-btn");
  if (printBtn) printBtn.addEventListener("click", printBrief);
});
