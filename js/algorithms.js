// Module 2 number calculations and explanations.
// Builds the Module 2 page.
function algorithmsView() {
  return (
    head(1) +
    concepts([
      ["GCD", "Find the greatest number that divides both inputs."],
      ["LCM", "Find the smallest positive multiple shared by two numbers."],
      ["Factorial", "Multiply consecutive whole numbers down to 1."],
      ["Prime", "A number greater than 1 with exactly two positive factors."],
    ]) +
    `<div class="algorithm-grid">${algorithmCard("EUCLIDEAN ALGORITHM", "Greatest Common Divisor", "Find the largest number that divides both values exactly.", `<div class="form-grid">${input("g1", "First number", "48", "number")}${input("g2", "Second number", "18", "number")}</div><div class="actions"><button class="btn primary" data-action="gcd">Calculate GCD</button></div>`, "gcdOut")}${algorithmCard("GCD–LCM RELATIONSHIP", "Least Common Multiple", "Find the smallest positive number divisible by both values.", `<div class="form-grid">${input("l1", "First number", "12", "number")}${input("l2", "Second number", "18", "number")}</div><div class="actions"><button class="btn primary" data-action="lcm">Calculate LCM</button></div>`, "lcmOut")}${algorithmCard("REPEATED MULTIPLICATION", "Factorial", "Multiply every positive integer from the number down to 1.", `${input("fact", "Non-negative integer", "5", "number")}<div class="actions"><button class="btn primary" data-action="fact">Calculate Factorial</button></div>`, "factOut")}${algorithmCard("DIVISIBILITY TEST", "Prime Number Checker", "A prime number is greater than 1 and has exactly two positive factors.", `${input("prime", "Whole number", "29", "number")}<div class="actions"><button class="btn primary" data-action="prime">Check Number</button></div>`, "primeOut")}</div><footer class="page-footer"><span>Discrete Math Learning Hub</span><span>Interactive Learning Application</span></footer>`
  );
}

// Find the GCD by repeating division until the remainder is zero.
function gcd(a, b, steps = []) {
  a = Math.abs(a);
  b = Math.abs(b);
  // Use the divisor and remainder for the next division.
  while (b) {
    let r = a % b;
    steps.push(`${a} = ${Math.floor(a / b)} × ${b} + ${r}`);
    [a, b] = [b, r];
  }
  return [a, steps];
}

// Reads a list of numbers and reports invalid entries.
function listNums() {
  let s = $("#numbers").value.trim();
  if (!s) throw Error("Enter at least one number.");
  let a = s.split(",").map((x) => Number(x.trim()));
  if (a.some((x) => !Number.isFinite(x)))
    throw Error("Use valid numbers separated by commas.");
  return a;
}

// Shows the answer, steps, or an error message.
function show(id, html, error = false) {
  let e = $("#" + id);
  if (["gcdOut", "lcmOut", "factOut", "primeOut"].includes(id) && !error) {
    e.className = "algorithm-output visible";
    if (id === "primeOut") {
      const title = html.match(/<b>(.*?)<\/b>/)?.[1] || "Classification";
      const rest = html
        .replace(/<b>.*?<\/b>/, "")
        .replace(
          '<ol class="steps">',
          '<div class="solution"><p>STEP-BY-STEP SOLUTION</p><ol class="steps">',
        )
        .replace("</ol>", "</ol></div>");
      e.innerHTML = `<div class="answerbar"><small>CLASSIFICATION</small><strong class="prime-badge ${title.toUpperCase() === "PRIME" ? "is-prime" : "is-not-prime"}">${title.toUpperCase()}</strong></div>${rest}`;
    } else {
      const title = html.match(/<b>(.*?)<\/b>/)?.[1] || "Result";
      let rest = html.replace(/<b>.*?<\/b>/, "");
      if (rest.includes('<ol class="steps">'))
        rest = rest
          .replace(
            '<ol class="steps">',
            '<div class="solution"><p>STEP-BY-STEP SOLUTION</p><ol class="steps">',
          )
          .replace("</ol>", "</ol></div>");
      else
        rest = `<div class="solution"><p>STEP-BY-STEP SOLUTION</p><div>${rest}</div></div>`;
      e.innerHTML = `<div class="answerbar"><small>RESULT</small><strong>${title}</strong></div>${rest}`;
    }
    return;
  }
  e.className = "result " + (error ? "error" : "success");
  e.innerHTML = html;
}

// Runs the requested calculation and shows its steps.
function runLegacy(action) {
  try {
    if (action === "gcd" || action === "lcm") {
      let a = Number($("#" + (action === "gcd" ? "g1" : "l1")).value),
        b = Number($("#" + (action === "gcd" ? "g2" : "l2")).value);
      if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b))
        throw Error("Enter two whole numbers.");
      // Find the GCD for the answer and LCM calculation.
      let [g, s] = gcd(a, b);
      if (action === "gcd")
        show(
          "gcdOut",
          `<b>GCD = ${g}</b><ol class="steps">${s.map((x) => `<li>${x}</li>`).join("") || "<li>Both numbers are zero.</li>"}</ol>`,
        );
      // Find the LCM using the two numbers and their GCD.
      else
        show(
          "lcmOut",
          `<b>LCM = ${a && b ? Math.abs(a * b) / g : 0}</b><ol class="steps"><li>Find GCD(${a}, ${b}) = ${g}.</li><li>LCM = |${a} × ${b}| ÷ ${g} = ${a && b ? Math.abs(a * b) / g : 0}.</li></ol>`,
        );
    } else if (action === "fact") {
      let n = Number($("#fact").value);
      if (!Number.isInteger(n) || n < 0 || n > 170)
        throw Error("Enter a whole number from 0 to 170.");
      let v = 1;
      // Multiply the numbers from the input down to 1.
      for (let i = 2; i <= n; i++) v *= i;
      show(
        "factOut",
        `<b>${n}! = ${v}</b><br>${n < 2 ? "By definition, 0! = 1 and 1! = 1." : Array.from({ length: n }, (_, i) => n - i).join(" × ") + " = " + v}`,
      );
    } else if (action === "prime") {
      let n = Number($("#prime").value);
      if (!Number.isInteger(n)) throw Error("Enter an integer.");
      let d = [];
      // Check possible divisors up to the square root.
      for (let i = 2; i <= Math.sqrt(Math.max(n, 0)); i++)
        if (n % i === 0) d.push(i);
      show(
        "primeOut",
        `<b>${n > 1 && !d.length ? "Prime" : "Not prime"}</b><ol class="steps"><li>Check divisors from 2 through ⌊√${n}⌋.</li><li>${n > 1 && !d.length ? "No divisor was found, so the only positive factors are 1 and " + n + "." : n < 2 ? "A prime must be greater than 1." : `Divisible by ${d[0]}; therefore it is composite.`}</li></ol>`,
      );
    } else if (action === "bool") {
      let p = $("#boolP").value === "true",
        q = $("#boolQ").value === "true",
        o = $("#boolOp").value,
        res = o === "and" ? p && q : o === "or" ? p || q : !p;
      show(
        "boolOut",
        `<b>Result: ${res ? "True" : "False"}</b><br>${o === "not" ? `¬P = ¬${p} = ${res}` : `${p} ${o === "and" ? "∧" : "∨"} ${q} = ${res}`}`,
      );
    } else if (action === "evalExpr") {
      let e = $("#expr").value;
      let vars = [...new Set(e.match(/[P-Z]/g) || [])].sort();
      if (!vars.length) throw Error("Use at least one variable: P, Q, or R.");
      if (vars.length > 8) throw Error("Use at most 8 variables.");
      let rows = truthRows(vars, e);
      $("#exprOut").innerHTML = `<div class="table-wrap">${table(
        vars.concat(e),
        rows.map((r) => vars.map((v) => r[v]).concat(evalExpr(e, r))),
      )}</div>`;
    } else if (action === "equiv") {
      let a = $("#expr1").value,
        b = $("#expr2").value,
        vs = [...new Set((a + b).match(/[P-Z]/g) || [])].sort();
      if (!vs.length) throw Error("Expressions must include variables.");
      let rows = truthRows(vs, a).map((r) => [
          ...vs.map((v) => r[v]),
          evalExpr(a, r),
          evalExpr(b, r),
        ]),
        ok = rows.every((r) => r.at(-2) === r.at(-1));
      $("#equivOut").innerHTML =
        `<b>Expressions are ${ok ? "equivalent" : "not equivalent"}.</b><br>Outputs ${ok ? "match" : "differ"} for ${ok ? "every" : "at least one"} truth assignment.<div class="table-wrap">${table(vs.concat([a, b]), rows)}</div>`;
    } else if (["bubble", "selection", "linear", "binary"].includes(action))
      sortRun(action);
    else if (
      action === "addVertex" ||
      action === "addEdge" ||
      action === "removeVertex" ||
      action === "removeEdge" ||
      action === "resetGraph" ||
      action === "dijkstra"
    )
      graphRun(action);
  } catch (e) {
    let id = {
      gcd: "gcdOut",
      lcm: "lcmOut",
      fact: "factOut",
      prime: "primeOut",
      bool: "boolOut",
      evalExpr: "exprOut",
      equiv: "equivOut",
      bubble: "bubbleOut",
      selection: "selectionOut",
      linear: "linearOut",
      binary: "binaryOut",
      dijkstra: "pathOut",
      addVertex: "graphActionError",
      addEdge: "graphActionError",
      removeVertex: "graphActionError",
      removeEdge: "graphActionError",
    }[action];
    if (id) show(id, esc(e.message), true);
  }
}
