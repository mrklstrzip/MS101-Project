# Discrete Math Learning Hub

An interactive learning application for practicing core discrete mathematics topics. The project uses HTML, CSS, and JavaScript and runs in a web browser without a build step or backend.

## Getting started

1. Download or clone the repository.
2. Open `index.html` in a modern web browser.
3. Select one of the four modules from the sidebar and try the sample inputs or enter your own values.

The interface and calculations run in the browser. Google Fonts is used when an internet connection is available; system fallback fonts are provided.

## Learning modules

### Module 1: Set Operations

Enter two sets to explore union, intersection, set difference, and subset relationships. Results update with an interactive Venn diagram. Duplicate values are removed, and the diagram is hidden when either set is empty.

### Module 2: Mathematical Algorithms

- **Greatest common divisor:** uses the Euclidean algorithm and displays the remainder steps.
- **Least common multiple:** uses the relationship between LCM and GCD.
- **Factorial:** multiplies the integers from the input down to 1, including the definition `0! = 1`.
- **Prime number checker:** tests whether an integer greater than 1 has any divisor through its square root.

### Module 3: Logic and Boolean Algebra

Generate truth tables for AND, OR, NOT, implication, and biconditional. The logical equivalence checker compares two expressions for every truth-value assignment and reports whether their outputs match in every row.

### Module 4: Sorting and Searching

Explore Bubble Sort and Selection Sort, plus Linear Search and Binary Search. Each activity displays comparisons or search steps. Binary Search sorts the entered values before searching because the algorithm requires ordered data.

## Project structure

```text
index.html          Main page structure and script/style references
favicon.svg         Browser tab icon
styles.css          Global theme and stylesheet imports
styles/             Foundation, shared components, module layouts, logic, and detail styles
js/app.js           Shared module data, state, UI helpers, and page rendering
js/sets.js          Set operations and Venn diagram
js/algorithms.js    GCD, LCM, factorial, and prime checking
js/logic.js         Truth tables and logical expression evaluation
js/sorting.js       Sorting and searching algorithms with step displays
js/events.js        User interaction and event routing
js/graph.js         Former Graph Theory module code; not linked in the current menu
```

The JavaScript files are loaded directly by `index.html`. `events.js` is loaded last so it can attach handlers after the shared and module functions are defined.

## Mathematical concepts

The application demonstrates set operations and subset relations; divisibility and the Euclidean algorithm; the GCD–LCM relationship; factorials and prime numbers; Boolean operators, truth tables, and logical equivalence; and comparison-based sorting and searching.

## Project notes

The current sidebar provides four modules. Graph Theory code remains in `js/graph.js`, but it is not accessible from the current interface. The app does not require a database, account, or server-side service.
