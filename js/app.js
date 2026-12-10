// Shared page code.
// The five lessons shown in the sidebar.
const modules = [
  [
    "sets",
    "Set Operations",
    "Learn how to combine sets and understand the relationships between their elements.",
  ],
  [
    "algorithms",
    "Mathematical Algorithms",
    "Explore algorithms and see how they solve problems step by step.",
  ],
  [
    "logic",
    "Logic & Boolean Algebra",
    "Understand logical operations, truth tables, and equivalence.",
  ],
  [
    "sorting",
    "Sorting & Searching",
    "See how algorithms organize and find values in a list.",
  ],
  [
    "graph",
    "Graph Theory",
    "Build a weighted graph, inspect its representations, and discover shortest paths with Dijkstra’s algorithm.",
  ],
];
// Values used by the page while you use the lessons.
let current = 0,
  op = "union",
  truthOp = "and",
  sortState = null,
  graph = {
    vertices: ["A", "B", "C", "D", "E"],
    edges: [
      ["A", "B", 2],
      ["A", "C", 1],
      ["C", "B", 1],
      ["B", "D", 2],
      ["C", "D", 3],
      ["D", "E", 2],
      ["C", "E", 3],
    ],
  },
  path = [];
// Helpers for finding page elements and safely showing text.
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

// Gets a module icon.
function moduleIcon(name) {
  const icons = {
    sets: "∪",
    algorithms:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="3"/><path d="M8 6.5h8M8 10.5h2M14 10.5h2M8 14.5h2M14 14.5h2M8 18h2M14 18h2"/></svg>',
    logic:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor" stroke="none" font-family="monospace" font-size="11" text-anchor="middle"><text x="8" y="10">1</text><text x="16" y="10">0</text><text x="8" y="21">0</text><text x="16" y="21">1</text></g></svg>',
    sorting:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15.2 15.2 6 6M7 12V9M10 12V6M13 12V8"/></svg>',
    graph:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M12 7.2v4.2M12 11.4 6 15.8M12 11.4l6 4.4"/></svg>',
  };

  return icons[name];
}
// Creates the sidebar lesson buttons.
function nav() {
  $("#moduleNav").innerHTML = modules
    .map(
      (m, i) =>
        `<button class="nav-item ${current === i ? "active" : ""}" data-module="${i}"><span class="nav-icon">${moduleIcon(m[0])}</span><span class="nav-copy"><small>MODULE 0${i + 1}</small><b>${m[1]}</b></span></button>`,
    )
    .join("");
}

// Helpers for building common page sections.
function head(i) {
  return `<header class="module-head" data-module-number="0${i + 1}"><div class="module-id">MODULE 0${i + 1}</div><h1>${modules[i][1]}</h1><p>${modules[i][2]}</p></header>`;
}

function concepts(items, extraClass = "") {
  return `<div class="concepts ${extraClass}">${items.map((x) => `<article class="concept"><b>${x[0]}</b><p>${x[1]}</p></article>`).join("")}</div>`;
}

function card(title, desc, body, id) {
  return `<section class="card"><h2>${title}</h2><p class="subtle">${desc}</p>${body}<div class="result" id="${id || ""}"></div></section>`;
}

function input(id, label, value, type = "text", ph = "") {
  return `<div><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${value}" placeholder="${ph}"></div>`;
}

function algorithmCard(kicker, title, desc, body, id) {
  return `<section class="card algorithm-card"><p class="eyebrow">${kicker}</p><h2>${title}</h2><p class="subtle">${desc}</p>${body}<div class="algorithm-output" id="${id}"></div></section>`;
}

// Shows the selected lesson.
function render() {
  nav();
  $("#app").innerHTML = [
    setsView,
    algorithmsView,
    logicView,
    sortView,
    graphView,
  ][current]();
  $("#currentLesson").textContent = modules[current][1];
  if (current === 0) updateSets();
  if (current === 2) renderTruth();
  if (current === 4) renderGraph();
  $("#sidebar").classList.remove("open");
  $("#drawerShade").classList.remove("show");
}
