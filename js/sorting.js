// Module 4 sorting and searching activities.
// Builds the Module 4 page.
function sortView() {
  const bubbleForm = input(
    "bubbleNumbers",
    "Numbers separated by commas",
    "8, 3, 5, 1, 7",
  );
  const selectionForm = input(
    "selectionNumbers",
    "Numbers separated by commas",
    "29, 10, 14, 37, 13",
  );
  const linearForm = `<div class="sort-form-grid">${input("linearNumbers", "List of numbers", "12, 7, 19, 3, 25")}${input("linearTarget", "Target value", "19", "number")}</div>`;
  const binaryForm = `<div class="sort-form-grid">${input("binaryNumbers", "List of numbers", "42, 8, 16, 23, 4, 15")}${input("binaryTarget", "Target value", "23", "number")}</div>`;

  return (
    head(3) +
    concepts([
      ["Bubble sort", "Swap neighboring values that are out of order."],
      ["Selection sort", "Select the smallest remaining value each pass."],
      ["Linear search", "Check each value from left to right."],
      ["Binary search", "Halve a sorted search range at each step."],
    ]) +
    `<div class="sort-legend" aria-label="Step colors">
        <span><i class="legend-current"></i>Currently comparing</span>
        <span><i class="legend-eliminated"></i>Eliminated</span>
        <span><i class="legend-available"></i>Available</span>
      </div>
      <div class="sorting-grid">
        ${sortCard("COMPARE ADJACENT VALUES", "Bubble Sort", "Larger values “bubble” right through repeated adjacent swaps.", bubbleForm, "Sort Using Bubble Sort", "bubble")}
        ${sortCard("SELECT THE MINIMUM", "Selection Sort", "Find the smallest unsorted value and place it in its final position.", selectionForm, "Sort Using Selection Sort", "selection")}
        ${sortCard("CHECK EACH VALUE", "Linear Search", "Inspect values from left to right until the target is found.", linearForm, "Search Using Linear Search", "linear")}
        ${sortCard("DIVIDE THE SEARCH RANGE", "Binary Search", "Sort the list, inspect its middle, and eliminate half the remaining values.", binaryForm, "Search Using Binary Search", "binary")}
      </div>
      <footer class="page-footer"><span>Discrete Math Learning Hub</span><span>Interactive Learning Application</span></footer>`
  );
}

// Builds a card for one activity.
function sortCard(kicker, title, description, form, buttonText, action) {
  return `<section class="card sort-card">
    <p class="eyebrow">${kicker}</p>
    <h2>${title}</h2>
    <p class="subtle">${description}</p>
    ${form}
    <div class="actions"><button class="btn primary" data-action="${action}">${buttonText}</button></div>
    <div class="sort-answer" id="${action}Out"></div>
    <div class="sort-step-list" id="${action}Steps"></div>
  </section>`;
}

// Reads the number list and checks for errors.
function readSortNumbers(id) {
  const raw = $("#" + id).value.trim();
  if (!raw) throw Error("Enter at least one number.");

  const values = raw.split(",").map((value) => Number(value.trim()));
  if (values.some((value) => !Number.isFinite(value))) {
    throw Error("Use valid numbers separated by commas.");
  }
  return values;
}

// Shows the numbers and highlights the ones being checked.
function sortNumberRow(
  values,
  { active = [], eliminated = [], found = -1 } = {},
) {
  return `<div class="sort-number-row">${values
    .map((value, index) => {
      const state =
        index === found
          ? "found"
          : active.includes(index)
            ? "active"
            : eliminated.includes(index)
              ? "eliminated"
              : "";
      return `<span class="sort-number ${state}"><b>${esc(value)}</b><small>${index}</small></span>`;
    })
    .join("")}</div>`;
}

// Shows the steps in order.
function sortStepList(id, steps) {
  const container = $("#" + id);
  container.innerHTML = `<ol class="sort-steps">${steps
    .map(
      (step, index) => `<li class="sort-step">
    <span class="sort-step-count">${index + 1}</span>
    <div class="sort-step-content"><p>${esc(step.text)}</p>${sortNumberRow(step.values, step)}</div>
  </li>`,
    )
    .join("")}</ol>`;
}

// Updates the answer above the steps.
function sortAnswer(id, label, value) {
  const answer = $("#" + id);
  answer.className = "sort-answer";
  answer.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
}

// Runs the selected sort or search and saves each step.
function sortRun(kind) {
  const configs = {
    bubble: {
      input: "bubbleNumbers",
      answer: "bubbleOut",
      steps: "bubbleSteps",
    },
    selection: {
      input: "selectionNumbers",
      answer: "selectionOut",
      steps: "selectionSteps",
    },
    linear: {
      input: "linearNumbers",
      target: "linearTarget",
      answer: "linearOut",
      steps: "linearSteps",
    },
    binary: {
      input: "binaryNumbers",
      target: "binaryTarget",
      answer: "binaryOut",
      steps: "binarySteps",
    },
  };
  const config = configs[kind];
  const values = readSortNumbers(config.input);
  const steps = [];

  if (kind === "bubble") {
    // Bubble Sort swaps neighboring numbers that are out of order.
    const array = [...values];
    for (let pass = 0; pass < array.length; pass++) {
      let swapped = false;
      for (let index = 0; index < array.length - pass - 1; index++) {
        const left = array[index];
        const right = array[index + 1];
        if (left > right) {
          [array[index], array[index + 1]] = [right, left];
          swapped = true;
          steps.push({
            text: `${left} > ${right}, so swap them.`,
            values: [...array],
            active: [index, index + 1],
          });
        } else {
          steps.push({
            text: `Compare ${left} and ${right}. ${left} ≤ ${right}, so keep them in place.`,
            values: [...array],
            active: [index, index + 1],
          });
        }
      }
      if (!swapped) break;
    }
    steps.push({
      text: `Sorting complete: [${array.join(", ")}].`,
      values: array,
    });
    sortAnswer(config.answer, "SORTED ARRAY", `[${array.join(", ")}]`);
    sortStepList(config.steps, steps);
    return;
  }

  if (kind === "selection") {
    // Selection Sort finds the smallest remaining number and moves it into place.
    const array = [...values];
    const sorted = [];
    steps.push({
      text: `Start with [${array.join(", ")}].`,
      values: [...array],
    });
    for (let start = 0; start < array.length; start++) {
      let minimum = start;
      for (let index = start + 1; index < array.length; index++) {
        const currentMinimum = array[minimum];
        const candidate = array[index];
        steps.push({
          text: `Compare current minimum ${currentMinimum} with ${candidate}.`,
          values: [...array],
          active: [minimum, index],
          eliminated: sorted,
        });
        if (candidate < currentMinimum) minimum = index;
      }
      if (minimum !== start)
        [array[start], array[minimum]] = [array[minimum], array[start]];
      sorted.push(start);
      steps.push({
        text: `Place ${array[start]} in position ${start}.`,
        values: [...array],
        active: [start],
        eliminated: sorted.slice(0, -1),
      });
    }
    steps.push({
      text: `Sorting complete: [${array.join(", ")}].`,
      values: array,
    });
    sortAnswer(config.answer, "SORTED ARRAY", `[${array.join(", ")}]`);
    sortStepList(config.steps, steps);
    return;
  }

  const target = Number($("#" + config.target).value);
  if (!Number.isFinite(target)) throw Error("Enter a valid target value.");

  let found = -1;
  if (kind === "linear") {
    // Linear Search checks each number until it finds the target.
    for (let index = 0; index < values.length; index++) {
      const isFound = values[index] === target;
      steps.push({
        text: `Check index ${index}: is ${values[index]} equal to ${target}? ${isFound ? "Yes." : "No."}`,
        values: [...values],
        active: isFound ? [] : [index],
        eliminated: Array.from({ length: index }, (_, previous) => previous),
        found: isFound ? index : -1,
      });
      if (isFound) {
        found = index;
        break;
      }
    }
  } else {
    // Binary Search sorts the numbers, then checks half the remaining list each time.
    const array = [...values].sort((a, b) => a - b);
    steps.push({
      text: `Binary search needs sorted data. Use [${array.join(", ")}].`,
      values: array,
    });
    let low = 0;
    let high = array.length - 1;
    while (low <= high) {
      // Keep the half that could contain the target.
      const middle = Math.floor((low + high) / 2);
      const value = array[middle];
      const isFound = value === target;
      const eliminated = array
        .map((_, index) => index)
        .filter((index) => index < low || index > high);
      steps.push({
        text: `Range ${low}–${high}; middle index ${middle} contains ${value}${isFound ? ", the target." : "."}`,
        values: array,
        active: isFound ? [] : [middle],
        eliminated,
        found: isFound ? middle : -1,
      });
      if (isFound) {
        found = middle;
        break;
      }
      if (value < target) low = middle + 1;
      else high = middle - 1;
    }
    values.splice(0, values.length, ...array);
  }

  const indexText = found < 0 ? "Not found" : `Index ${found}`;
  const answerText = found < 0 ? "Not found" : `Found<span>${indexText}</span>`;
  sortAnswer(config.answer, "SEARCH RESULT", answerText);
  sortStepList(
    config.steps,
    steps.length ? steps : [{ text: "The list is empty.", values: [] }],
  );
}
