const modules = [
  [
    "∪",
    "Set Operations",
    "Learn how to combine sets and understand the relationships between their elements.",
  ],
  [
    "÷",
    "Mathematical Algorithms",
    "Explore algorithms and see how they solve problems step by step.",
  ],
  [
    "∧",
    "Logic & Boolean Algebra",
    "Understand logical operations, truth tables, and equivalence.",
  ],
  [
    "↕",
    "Sorting & Searching",
    "See how algorithms organize and find values in a list.",
  ],
  [
    "○",
    "Graph Theory",
    "Explore vertices, edges, graph representations, and shortest paths.",
  ],
];
let current = 0,
  op = "union",
  truthOp = "and",
  sortState = null,
  graph = {
    vertices: ["A", "B", "C", "D"],
    edges: [
      ["A", "B", 4],
      ["A", "C", 2],
      ["C", "B", 1],
      ["B", "D", 5],
      ["C", "D", 8],
    ],
  },
  path = [];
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

function nav() {
  $("#moduleNav").innerHTML = modules
    .map(
      (m, i) =>
        `<button class="nav-item ${current === i ? "active" : ""}" data-module="${i}"><span class="nav-icon">${m[0]}</span><span class="nav-copy"><small>MODULE 0${i + 1}</small><b>${m[1]}</b></span></button>`,
    )
    .join("");
}

function head(i) {
  return `<header class="module-head" data-module-number="0${i + 1}"><div class="module-id">MODULE 0${i + 1}</div><h1>${modules[i][1]}</h1><p>${modules[i][2]}</p></header>`;
}

function concepts(items) {
  return `<div class="concepts">${items.map((x) => `<article class="concept"><b>${x[0]}</b><p>${x[1]}</p></article>`).join("")}</div>`;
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
