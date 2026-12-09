// Graph Theory module code: graph editing, representations, and shortest-path calculations.
// Builds the former Module 5 Graph Theory workspace; it is not linked in the current four-module menu.
function graphView() {
  return (
    head(4) +
    concepts([
      ["Vertex", "A point or node in a graph."],
      ["Edge", "A connection between two vertices."],
      ["Adjacency", "A list of each vertex’s neighbors."],
      ["Shortest path", "Minimum total edge weight between vertices."],
    ]) +
    `<section class="card"><h2>Graph workspace</h2><p class="subtle">Undirected graph with non-negative edge weights. Add vertices and weighted connections.</p><div class="form-grid three">${input("vertexName", "New vertex", "E")}<div><label>Connect vertices</label><select id="fromVertex"></select></div><div><label>To vertex</label><select id="toVertex"></select></div>${input("weight", "Edge weight", "3", "number")}</div><div class="actions"><button class="btn" data-action="addVertex">Add vertex</button><button class="btn primary" data-action="addEdge">Add edge</button><button class="btn" data-action="removeVertex">Remove selected vertex</button><button class="btn" data-action="removeEdge">Remove edge</button><button class="btn" data-action="resetGraph">Reset example</button></div><div class="graph-area" id="graphSvg"></div><div class="stat-row" id="graphStats"></div><div class="below-grid"><div><h3>Adjacency list</h3><div id="adjList" class="subtle"></div></div><div><h3>Adjacency matrix</h3><div class="table-wrap" id="adjMatrix"></div></div></div><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><h3>Find shortest path</h3><div class="form-grid"><div><label>Start</label><select id="pathFrom"></select></div><div><label>Destination</label><select id="pathTo"></select></div></div><div class="actions"><button class="btn primary" data-action="dijkstra">Calculate shortest path</button></div><div class="result" id="pathOut"></div></section><footer class="page-footer"><span>Discrete Math Learning Hub</span><span>Interactive Learning Application</span></footer>`
  );
}

// Draws weighted edges and vertices, then refreshes the adjacency list and matrix.
function renderGraph() {
  const vs = graph.vertices,
    edges = graph.edges,
    pts = {};
  vs.forEach((v, i) => {
    let angle = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(vs.length, 1);
    pts[v] = [240 + 155 * Math.cos(angle), 135 + 100 * Math.sin(angle)];
  });
  $("#fromVertex").innerHTML = vs
    .map((v) => `<option>${esc(v)}</option>`)
    .join("");
  $("#toVertex").innerHTML = vs
    .map((v) => `<option>${esc(v)}</option>`)
    .join("");
  $("#pathFrom").innerHTML = $("#fromVertex").innerHTML;
  $("#pathTo").innerHTML = $("#toVertex").innerHTML;
  let edgesSvg = edges
    .map(([a, b, w]) => {
      let [x, y] = pts[a] || [0, 0],
        [u, v] = pts[b] || [0, 0],
        active = path.some(
          (p, i) =>
            i < path.length - 1 &&
            ((p === a && path[i + 1] === b) || (p === b && path[i + 1] === a)),
        );
      return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${active ? "#2a8c4a" : "#a9b8c9"}" stroke-width="${active ? 5 : 2}"/><text x="${(x + u) / 2}" y="${(y + v) / 2 - 7}" text-anchor="middle" font-size="12" fill="#536274">${w}</text>`;
    })
    .join("");
  let nodes = vs
    .map((v) => {
      let [x, y] = pts[v],
        active = path.includes(v);
      return `<circle cx="${x}" cy="${y}" r="21" fill="${active ? "#d7f1df" : "#eaf1f8"}" stroke="#527ba4" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#173b68">${esc(v)}</text>`;
    })
    .join("");
  $("#graphSvg").innerHTML =
    `<svg viewBox="0 0 480 270" role="img" aria-label="Interactive weighted graph">${edgesSvg}${nodes}</svg>`;
  $("#graphStats").innerHTML =
    `<div class="stat"><b>${vs.length}</b>vertices</div><div class="stat"><b>${edges.length}</b>edges</div><div class="stat">Vertex: a node · Edge: a connection</div>`;
  $("#adjList").innerHTML = vs
    .map(
      (v) =>
        `${esc(v)}: ${
          edges
            .filter((e) => e[0] === v || e[1] === v)
            .map((e) => `${esc(e[0] === v ? e[1] : e[0])} (${e[2]})`)
            .join(", ") || "—"
        }`,
    )
    .join("<br>");
  $("#adjMatrix").innerHTML = table(
    ["", ...vs],
    vs.map((a) => [
      a,
      ...vs.map((b) => {
        let e = edges.find(
          (e) => (e[0] === a && e[1] === b) || (e[1] === a && e[0] === b),
        );
        return e ? e[2] : "—";
      }),
    ]),
  );
}

// Adds/removes graph data or runs Dijkstra’s algorithm for a shortest path.
function graphRun(kind) {
  const a = $("#fromVertex")?.value,
    b = $("#toVertex")?.value;
  if (kind === "resetGraph") {
    graph = {
      vertices: ["A", "B", "C", "D"],
      edges: [
        ["A", "B", 4],
        ["A", "C", 2],
        ["C", "B", 1],
        ["B", "D", 5],
        ["C", "D", 8],
      ],
    };
    path = [];
    renderGraph();
    return;
  }
  if (kind === "addVertex") {
    let v = $("#vertexName").value.trim().slice(0, 4);
    if (!v || graph.vertices.includes(v))
      throw Error("Enter a new, unique vertex label.");
    graph.vertices.push(v);
  }
  if (kind === "removeVertex") {
    let v = $("#vertexName").value.trim();
    if (!graph.vertices.includes(v))
      throw Error("Enter the label of an existing vertex to remove.");
    graph.vertices = graph.vertices.filter((x) => x !== v);
    graph.edges = graph.edges.filter((e) => e[0] !== v && e[1] !== v);
    path = [];
  }
  if (kind === "addEdge") {
    let w = Number($("#weight").value);
    if (a === b) throw Error("Choose two different vertices.");
    if (!Number.isFinite(w) || w < 0)
      throw Error("Edge weights must be non-negative numbers.");
    if (
      graph.edges.some(
        (e) => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a),
      )
    )
      throw Error("That edge already exists.");
    graph.edges.push([a, b, w]);
    path = [];
  }
  if (kind === "removeEdge") {
    if (
      !graph.edges.some(
        (e) => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a),
      )
    )
      throw Error("No edge connects those vertices.");
    graph.edges = graph.edges.filter(
      (e) => !((e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)),
    );
    path = [];
  }
  if (kind === "dijkstra") {
    let start = $("#pathFrom").value,
      end = $("#pathTo").value;
    if (!start || !end) throw Error("Add vertices before finding a path.");
    let dist = Object.fromEntries(graph.vertices.map((v) => [v, Infinity])),
      prev = {},
      unseen = new Set(graph.vertices);
    dist[start] = 0;
    let log = [];
    while (unseen.size) {
      let u = [...unseen].reduce((x, y) => (dist[x] < dist[y] ? x : y));
      if (dist[u] === Infinity) break;
      unseen.delete(u);
      log.push(`Visit ${u} with distance ${dist[u]}.`);
      for (const [x, y, w] of graph.edges) {
        let v = x === u ? y : y === u ? x : null;
        if (v && unseen.has(v) && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          prev[v] = u;
          log.push(`Update ${v}: distance ${dist[v]} via ${u}.`);
        }
      }
    }
    if (dist[end] === Infinity) {
      path = [];
      renderGraph();
      show(
        "pathOut",
        `No path exists between ${esc(start)} and ${esc(end)}.`,
        true,
      );
      return;
    }
    path = [];
    for (let v = end; v; v = prev[v]) {
      path.unshift(v);
      if (v === start) break;
    }
    renderGraph();
    show(
      "pathOut",
      `<b>Shortest path: ${path.join(" → ")} · Total weight: ${dist[end]}</b><ol class="steps">${log.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`,
    );
    return;
  }
  renderGraph();
}
