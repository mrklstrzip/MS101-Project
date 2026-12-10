// Module 1 set calculations and Venn diagram.
// Builds the Module 1 page.
function setsView() {
  let body = `<div class="form-grid">${input("setA", "Set A", "1, 2, 3")}${input("setB", "Set B", "2, 3, 4")}</div><div class="set-errors"><span id="setAError"></span><span id="setBError"></span></div><div class="actions operation-tabs">${[
    ["union", "Union"],
    ["intersection", "Intersection"],
    ["a-b", "A − B"],
    ["b-a", "B − A"],
    ["subset", "Subsets"],
  ]
    .map(
      (x) =>
        `<button class="btn ${op === x[0] ? "selected" : ""}" data-op="${x[0]}">${x[1]}</button>`,
    )
    .join("")}</div><div class="result" id="setResult"></div>`;
  return (
    head(0) +
    concepts([
      ["A ∪ B", "Union combines all unique elements."],
      ["A ∩ B", "Intersection keeps shared elements."],
      ["A − B", "Difference removes shared elements."],
      ["A ⊆ B", "Every element belongs to the other set."],
    ]) +
    `<div class="set-layout"><section class="card set-lab"><p class="eyebrow">INTERACTIVE SET LAB</p><h2>Enter your sets</h2><p class="subtle">Separate elements with commas. Duplicate values are automatically removed.</p>${body}</section><section class="card venn-card"><p class="eyebrow">LIVE VISUALIZATION</p><h2>Interactive Venn diagram</h2><p class="subtle">The highlighted region represents <b id="vennOp">A ∪ B</b>.</p><div class="venn-stage"><div id="vennEmpty" class="venn-empty">Enter two valid sets to draw the diagram.</div><svg class="venn" viewBox="0 0 420 280" role="img" aria-label="Venn diagram"><defs><clipPath id="clipA"><circle cx="165" cy="145" r="82"/></clipPath></defs><circle id="vennA" cx="165" cy="145" r="82" stroke="#6e8da9" stroke-width="2"/><circle id="vennB" cx="255" cy="145" r="82" stroke="#6e8da9" stroke-width="2"/><circle id="vennOverlap" cx="255" cy="145" r="82" clip-path="url(#clipA)"/><circle id="outlineA" class="venn-outline" cx="165" cy="145" r="82"/><circle id="outlineB" class="venn-outline" cx="255" cy="145" r="82"/><text x="116" y="45" fill="#173b68" font-size="12" font-weight="700">SET A</text><text x="274" y="45" fill="#173b68" font-size="12" font-weight="700">SET B</text><text x="118" y="149" text-anchor="middle" font-size="12" id="onlyA"></text><text x="210" y="149" text-anchor="middle" font-size="12" id="both"></text><text x="303" y="149" text-anchor="middle" font-size="12" id="onlyB"></text></svg><div class="venn-legend"><span><i></i>Set A only</span><span><i></i>Intersection</span><span><i></i>Set B only</span></div></div><div class="set-list" id="setExplain"></div></section></div><footer class="page-footer"><span>Discrete Math Learning Hub</span><span>Interactive Learning Application</span></footer>`
  );
}

// Reads the set values and removes duplicates.
function parseSet(id) {
  let v = $("#" + id).value.trim();
  if (!v) return [];
  return [
    ...new Set(
      v
        .replace(/[{}]/g, "")
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  ];
}

// Splits values into the three parts of the diagram and updates the result.
function updateSetsLegacy() {
  let a, b;
  try {
    a = parseSet("setA");
    b = parseSet("setB");
  } catch (e) {
    return;
  }
  // Sort values into A only, shared, and B only.
  const onlyA = a.filter((x) => !b.includes(x)),
    both = a.filter((x) => b.includes(x)),
    onlyB = b.filter((x) => !a.includes(x)),
    sym = {
      union: "A ∪ B",
      intersection: "A ∩ B",
      "a-b": "A − B",
      "b-a": "B − A",
      subset: "Subsets",
    };
  $("#vennOp").textContent = sym[op];
  $("#onlyA").textContent = onlyA.join(", ");
  $("#both").textContent = both.join(", ");
  $("#onlyB").textContent = onlyB.join(", ");
  $("#setExplain").innerHTML =
    `<b>A only:</b> { ${onlyA.join(", ")} }<br><b>Shared:</b> { ${both.join(", ")} }<br><b>B only:</b> { ${onlyB.join(", ")} }`;
  const ca = $("#vennA"),
    cb = $("#vennB"),
    ci = $("#vennOverlap");
  if (ca && cb && ci) {
    const activeA = op === "union" || op === "a-b" || op === "subset",
      activeB = op === "union" || op === "b-a" || op === "subset";
    ca.setAttribute("fill", activeA ? "#9fc4e3" : "#edf4f8");
    cb.setAttribute("fill", activeB ? "#c7e2ee" : "#edf5f1");
    ci.setAttribute(
      "fill",
      op === "intersection"
        ? "#579b82"
        : op === "union"
          ? "#8fcbb2"
          : op === "subset"
            ? "#82bb98"
            : "#edf4f8",
    );
    document
      .querySelector(".venn")
      .setAttribute("aria-label", `Venn diagram highlighting ${sym[op]}`);
  }
  let out = $("#setResult");
  if (!out) return;
  out.className = "result";
  // Union joins the sets and keeps each value once.
  if (op === "union")
    out.innerHTML = `<strong>A ∪ B = { ${[...new Set([...a, ...b])].join(", ")} }</strong><br>All elements from both sets are included once.`;
  // Intersection keeps values found in both sets.
  if (op === "intersection")
    out.innerHTML = `<strong>A ∩ B = { ${both.join(", ")} }</strong><br>Only elements found in both sets are included.`;
  // Difference keeps values from one set that are missing from the other.
  if (op === "a-b" || op === "b-a") {
    let r = op === "a-b" ? onlyA : onlyB;
    out.innerHTML = `<strong>${sym[op]} = { ${r.join(", ")} }</strong><br>Only elements in the first named set, but not the second, are included.`;
  }
  // Check whether every value in one set is also in the other.
  if (op === "subset") {
    let ab = a.every((x) => b.includes(x)),
      ba = b.every((x) => a.includes(x));
    out.innerHTML = `<strong>A ⊆ B: ${ab ? "TRUE" : "FALSE"} · B ⊆ A: ${ba ? "TRUE" : "FALSE"}</strong><br>A set is a subset when every one of its elements appears in the other set.`;
  }
}

// Check both sets and hide the diagram if either set is empty.
function updateSetsLayout() {
  updateSetsLegacy();
  const a = parseSet("setA"),
    b = parseSet("setB"),
    badA = !a.length,
    badB = !b.length;
  $("#setA").classList.toggle("invalid", badA);
  $("#setB").classList.toggle("invalid", badB);
  $("#setAError").textContent = badA ? "Enter at least one element." : "";
  $("#setBError").textContent = badB ? "Enter at least one element." : "";
  const empty = badA || badB;
  $(".venn-card").classList.toggle("is-empty", empty);
  $(".venn-stage").classList.toggle("is-empty", empty);
  $(".venn").hidden = empty;
  $(".venn-legend").hidden = empty;
  $("#vennEmpty").classList.toggle("show", empty);
  if (badA || badB) {
    $("#setResult").className = "result";
    $("#setResult").innerHTML = "";
    return;
  }
  const common = a.some((x) => b.includes(x)),
    ax = common ? 165 : 112,
    bx = common ? 255 : 308;
  [
    ["#vennA", ax],
    ["#vennB", bx],
    ["#vennOverlap", bx],
    ["#outlineA", ax],
    ["#outlineB", bx],
    ["#clipA circle", ax],
  ].forEach(([selector, cx]) => {
    const node = $(selector);
    if (node) node.setAttribute("cx", cx);
  });
  const positions = { onlyA: ax, both: (ax + bx) / 2, onlyB: bx };
  for (const [id, x] of Object.entries(positions))
    $("#" + id).setAttribute("x", x);
  $(".venn").classList.toggle("no-intersection", !common);
  if (op === "subset") {
    const missingAB = a.filter((x) => !b.includes(x)),
      missingBA = b.filter((x) => !a.includes(x)),
      ab = !missingAB.length,
      ba = !missingBA.length;
    $("#setResult").innerHTML =
      `<div class="subset-check"><b>Is A a subset of B?</b><span class="badge ${ab ? "yes" : "no"}">${ab ? "TRUE" : "FALSE"}</span><small>${ab ? "Every element in A also appears in B." : `${esc(missingAB[0])} appears in A but not in B.`}</small></div><div class="subset-check"><b>Is B a subset of A?</b><span class="badge ${ba ? "yes" : "no"}">${ba ? "TRUE" : "FALSE"}</span><small>${ba ? "Every element in B also appears in A." : `${esc(missingBA[0])} appears in B but not in A.`}</small></div>`;
  }
}

// Draws the labels inside the diagram.
function updateSetsDiagramLegacy() {
  updateSetsLayout();
  const a = parseSet("setA"),
    b = parseSet("setB");
  if (!a.length || !b.length) return;
  const common = a.some((x) => b.includes(x)),
    ax = common ? 112 : 112,
    bx = common ? 308 : 308;
  const regions = [
    ["onlyA", a.filter((x) => !b.includes(x)), ax],
    ["both", a.filter((x) => b.includes(x)), 210],
    ["onlyB", b.filter((x) => !a.includes(x)), bx],
  ];
  for (const [id, values, x] of regions) {
    const node = $("#" + id);
    node.setAttribute("x", x);
    node.setAttribute("y", values.length > 3 ? 132 : 140);
    node.innerHTML =
      values
        .slice(0, 3)
        .map(
          (value, i) =>
            `<tspan x="${x}" dy="${i === 0 ? 0 : 16}">${esc(String(value).length > 9 ? String(value).slice(0, 8) + "…" : value)}</tspan>`,
        )
        .join("") +
      (values.length > 3
        ? `<tspan x="${x}" dy="16">+${values.length - 3} more</tspan>`
        : "");
  }
}

// Update the result when an input or operation changes.
function updateSets() {
  updateSetsDiagram();
  const a = parseSet("setA"),
    b = parseSet("setB"),
    box = $("#setResult");
  if (!a.length || !b.length || op === "subset") return;
  let symbol, text, help;
  if (op === "union") {
    symbol = "A ∪ B";
    text = [...new Set([...a, ...b])];
    help = "All elements from both sets are included once.";
  } else if (op === "intersection") {
    symbol = "A ∩ B";
    text = a.filter((x) => b.includes(x));
    help = "Only elements found in both sets are included.";
  } else if (op === "a-b") {
    symbol = "A − B";
    text = a.filter((x) => !b.includes(x));
    help =
      "Only elements in the first named set, but not the second, are included.";
  } else {
    symbol = "B − A";
    text = b.filter((x) => !a.includes(x));
    help =
      "Only elements in the first named set, but not the second, are included.";
  }
  box.className = "result set-result";
  box.innerHTML = `<span class="set-result-label">${symbol}</span><strong class="set-result-value">{ ${text.map(esc).join(", ")} }</strong><small>${help}</small>`;
}

// Move labels so they stay readable when there are many values.
function updateSetsDiagram() {
  updateSetsDiagramLegacy();
  const a = parseSet("setA"),
    b = parseSet("setB");
  if (!a.length || !b.length) return;
  const common = a.some((x) => b.includes(x)),
    regions = [
      ["onlyA", a.filter((x) => !b.includes(x)), 112],
      ["both", a.filter((x) => b.includes(x)), 210],
      ["onlyB", b.filter((x) => !a.includes(x)), 308],
    ];
  for (const [id, values, x] of regions) {
    const node = $("#" + id),
      gap = Math.max(10, Math.min(16, 128 / Math.max(1, values.length))),
      font = Math.max(8, Math.min(12, 100 / Math.max(1, values.length))),
      start = 145 - ((values.length - 1) * gap) / 2;
    node.setAttribute("x", x);
    node.setAttribute("y", start);
    node.setAttribute("font-size", font);
    node.innerHTML = values
      .map(
        (value, i) =>
          `<tspan x="${x}" dy="${i === 0 ? 0 : gap}">${esc(String(value))}</tspan>`,
      )
      .join("");
  }
}
