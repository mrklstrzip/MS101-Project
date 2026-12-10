// Module 3 logic calculations and truth tables.
// Builds the Module 3 page.
function logicView() {
  return (
    head(2) +
    concepts([
      ["AND", "Both propositions must be true."],
      ["OR", "At least one proposition must be true."],
      ["NOT", "Reverses a proposition’s truth value."],
      ["Implication", "If P is true, then Q must be true."],
      ["Biconditional", "True when both propositions have the same value."],
    ]).replace('class="concepts"', 'class="concepts logic-concepts"') +
    `<section class="card truth-card"><p class="eyebrow">DYNAMIC TRUTH TABLE GENERATOR</p><h2>See every possible outcome</h2><div class="truth-layout"><div><p class="subtle">Select an operation. The table updates immediately with every possible input combination.</p><div class="operation-tiles">${[
      ["and", "P ∧ Q", "AND"],
      ["or", "P ∨ Q", "OR"],
      ["not", "¬P", "NOT"],
      ["imp", "P → Q", "Implication"],
      ["iff", "P ↔ Q", "Biconditional"],
    ]
      .map(
        ([v, s, l]) =>
          `<button class="logic-tile ${truthOp === v ? "active" : ""}" data-truth="${v}"><b>${s}</b><small>${l}</small></button>`,
      )
      .join(
        "",
      )}</div><div class="truth-note"><b id="truthSymbol">P ∧ Q</b><span id="truthDescription">Explore the AND operation across all inputs.</span></div></div><div class="table-wrap" id="truthTable"></div></div></section>${algorithmCard("COMPARE EVERY INPUT", "Logical Equivalence Checker", "Two expressions are equivalent only when their outputs match for every truth-value combination.", `<div class="equiv-inputs">${input("expr1", "Expression 1", "P AND Q")}${input("expr2", "Expression 2", "Q AND P")}</div><div class="actions"><button class="btn primary" data-action="equiv">Check Equivalence</button></div><div class="result" id="equivOut"></div>`, "")}<footer class="page-footer"><span>Discrete Math Learning Hub</span><span>Interactive Learning Application</span></footer>`
  );
}

// Makes every possible True/False combination.
function truthRows(vars) {
  // Use each row number to make one True/False combination.
  return Array.from({ length: 2 ** vars.length }, (_, i) =>
    Object.fromEntries(
      vars.map((v, j) => [v, !(i & (1 << (vars.length - j - 1)))]),
    ),
  );
}

// Reads and evaluates a logic expression.
function evalExpr(src, env) {
  // Convert the words and symbols to a standard form.
  let s = src
    .replace(/\bIMPLIES\b/gi, " IMP ")
    .replace(/\bIFF\b/gi, " IFF ")
    .replace(/↔/g, " IFF ")
    .replace(/<->/g, " IFF ")
    .replace(/→/g, " IMP ")
    .replace(/->/g, " IMP ")
    .replace(/[∧&]/g, " AND ")
    .replace(/[∨|]/g, " OR ")
    .replace(/[¬!]/g, " NOT ")
    .replace(/\bAND\b/gi, "&&")
    .replace(/\bOR\b/gi, "||")
    .replace(/\bNOT\b/gi, "!")
    .replace(/\bIFF\b/gi, "===")
    // This comparison gives implication its True/False rules.
    .replace(/\bIMP\b/gi, "<=");
  for (const [v, b] of Object.entries(env))
    s = s.replace(new RegExp(`\\b${v}\\b`, "g"), String(b));
  if (/[^truefals&&|!()=<>\s]/i.test(s))
    throw Error(
      "Use variables such as P and Q with AND, OR, NOT, IMPLIES, or IFF.",
    );
  s = s.replace(/true/g, "true").replace(/false/g, "false");
  // IFF is true when both sides have the same answer.
  if (/===/.test(s)) {
    let parts = s
      .split("===")
      .map((x) => Function(`"use strict";return (${x})`)());
    return parts[0] === parts[1];
  }
  return !!Function(`"use strict";return (${s})`)();
}

// Builds a table showing the True/False results.
function table(headers, rows) {
  return `<table><thead><tr>${headers.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td class="${typeof x === "boolean" ? (x ? "true" : "false") : ""}">${typeof x === "boolean" ? (x ? "True" : "False") : esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

// Shows the truth table for the selected operator.
function renderTruth() {
  const vars = truthOp === "not" ? ["P"] : ["P", "Q"];
  // Find the result for each input combination.
  const rows = truthRows(vars).map((r) => {
    const p = r.P,
      q = r.Q,
      v =
        truthOp === "and"
          ? p && q
          : truthOp === "or"
            ? p || q
            : truthOp === "not"
              ? !p
              : truthOp === "imp"
                ? !p || q
                : p === q;
    return [...vars.map((x) => r[x]), v];
  });
  const label = {
      and: "P ∧ Q",
      or: "P ∨ Q",
      not: "¬P",
      imp: "P → Q",
      iff: "P ↔ Q",
    }[truthOp],
    desc = {
      and: "Explore the AND operation across all inputs.",
      or: "Explore the OR operation across all inputs.",
      not: "See how NOT reverses each truth value.",
      imp: "An implication is false only when P is true and Q is false.",
      iff: "A biconditional is true when P and Q have the same value.",
    }[truthOp];
  $("#truthTable").innerHTML = table(vars.concat(label), rows);
  const sym = $("#truthSymbol"),
    d = $("#truthDescription");
  if (sym) sym.textContent = label;
  if (d) d.textContent = desc;
  document
    .querySelectorAll("[data-truth]")
    .forEach((b) => b.classList.toggle("active", b.dataset.truth === truthOp));
}

// Evaluates one expression or sends the action to its handler.
function runMain(action) {
  if (action === "evalExpr") {
    try {
      const env = {
          P: $("#exprP").value === "true",
          Q: $("#exprQ").value === "true",
        },
        value = evalExpr($("#expr").value, env);
      show(
        "exprOut",
        `<b>Expression result</b><span class="badge ${value ? "yes" : "no"}">${value ? "TRUE" : "FALSE"}</span>`,
      );
    } catch (e) {
      show("exprOut", esc(e.message), true);
    }
    return;
  }
  runLegacy(action);
}
// Compares two expressions and handles other logic actions.
function run(action) {
  if (action !== "equiv") {
    runMain(action);
    return;
  }
  try {
    const a = $("#expr1").value.trim(),
      b = $("#expr2").value.trim(),
      vars = [...new Set(variablesIn(a + " " + b))].sort();
    if (!vars.length)
      throw Error("Enter expressions using variables such as P and Q.");
    if (vars.length > 8) throw Error("Use at most 8 variables.");
    // Compare both answers for every input combination.
    const rows = truthRows(vars).map((r) => {
      const left = evalExpr(a, r),
        right = evalExpr(b, r);
      return [...vars.map((v) => r[v]), left, right];
    });
    const equivalent = rows.every((r) => r[r.length - 2] === r[r.length - 1]);
    $("#equivOut").className = "equiv-result";
    $("#equivOut").innerHTML =
      `<div class="equiv-conclusion"><span>CONCLUSION</span><b class="badge ${equivalent ? "yes" : "no"}">${equivalent ? "TRUE" : "FALSE"}</b></div><p class="equiv-explanation">${equivalent ? "The output columns match in every row, so the expressions are logically equivalent." : "The output columns differ in at least one row, so the expressions are not logically equivalent."}</p><div class="table-wrap">${table(vars.concat(["Expression 1", "Expression 2"]), rows)}</div>`;
  } catch (e) {
    $("#equivOut").className = "result error";
    $("#equivOut").textContent = e.message;
  }
}

// Finds the letter variables in an expression.
function variablesIn(source) {
  const cleaned = source.replace(/\b(?:AND|OR|NOT|IMPLIES|IFF)\b/gi, " ");
  return [...new Set(cleaned.match(/[P-Z]/g) || [])].sort();
}
