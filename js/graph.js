// Graph Theory page code and shortest-path calculation.
// Builds the Graph Theory page.
function graphView() {
  return (
    head(4) +
    concepts(
      [
        ["Vertex", "A point in a graph."],
        ["Edge", "A connection between two vertices."],
        ["Degree", "The number of edges connected to a vertex."],
        ["Path", "A route from one vertex to another."],
        ["Weight", "A number that shows the cost of an edge."],
      ],
      "graph-concepts",
    ) +
    `<div class="graph-summary"><div class="graph-stat"><span>VERTICES</span><b id="vertexCount">5</b></div><div class="graph-stat"><span>EDGES</span><b id="edgeCount">7</b></div><p><b>Vertex:</b> a point in a graph. <b>Edge:</b> a connection between two vertices.</p></div>
    <div class="graph-layout">
      <section class="card graph-visual-card"><p class="eyebrow">INTERACTIVE VISUALIZATION</p><h2>Graph workspace</h2><div class="graph-area" id="graphSvg"></div><div class="graph-legend"><span><i></i>Edge</span><span><i class="path-key"></i>Shortest path</span></div></section>
      <section class="card graph-control-card"><p class="eyebrow">GRAPH CONTROLS</p><h2>Build your graph</h2>
        <div class="graph-control-group"><p>Add a vertex</p><label for="vertexName">Vertex name</label><div class="graph-add-row"><input id="vertexName" type="text" placeholder="F"><button class="btn primary" data-action="addVertex">Add</button></div></div>
        <div class="graph-control-group"><p>Connect vertices</p><div class="form-grid"><div><label for="fromVertex">From</label><select id="fromVertex"></select></div><div><label for="toVertex">To</label><select id="toVertex"></select></div></div><label for="weight">Edge weight</label><input id="weight" type="number" min="0" value="1"><button class="btn primary" data-action="addEdge">Connect vertices</button></div>
        <div class="graph-control-group"><p>Remove items</p><label for="removeVertexSelect">Vertex</label><div class="graph-remove-row"><select id="removeVertexSelect"></select><button class="btn" data-action="removeVertex">Remove</button></div><label for="removeEdgeSelect">Edge</label><div class="graph-remove-row"><select id="removeEdgeSelect"></select><button class="btn" data-action="removeEdge">Remove</button></div></div>
        <button class="btn graph-reset" data-action="resetGraph">Reset graph</button><div id="graphActionError" class="graph-action-error" role="status"></div>
      </section>
    </div>
    <div class="graph-bottom-grid">
      <section class="card graph-data-card"><p class="eyebrow">ADJACENCY LIST &amp; MATRIX</p><h2>Graph representations</h2><p>Adjacency list</p><div class="adjacency-list" id="adjList"></div><p>Adjacency matrix</p><div class="table-wrap" id="adjMatrix"></div></section>
      <section class="card graph-path-card"><p class="eyebrow">DIJKSTRA’S ALGORITHM</p><h2>Shortest path</h2><p class="subtle">Dijkstra repeatedly visits the closest unvisited vertex. All weights must be non-negative.</p><div class="form-grid"><div><label for="pathFrom">Starting vertex</label><select id="pathFrom"></select></div><div><label for="pathTo">Destination</label><select id="pathTo"></select></div></div><button class="btn primary" data-action="dijkstra">Calculate Shortest Path</button><div id="pathOut" class="graph-path-result"></div></section>
    </div><footer class="page-footer"><span>Discrete Mathematics</span><span>Interactive Learning Application</span></footer>`
  );
}

// Draws the graph and updates its lists and table.
function renderGraph() {
  const vs = graph.vertices,
    edges = graph.edges,
    pts = {};
  vs.forEach((v, i) => {
    let angle = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(vs.length, 1);
    pts[v] = [240 + 155 * Math.cos(angle), 135 + 100 * Math.sin(angle)];
  });
  const options = vs
    .map((v) => `<option>${esc(v)}</option>`)
    .join("");
  $("#fromVertex").innerHTML = options;
  $("#toVertex").innerHTML = options;
  $("#pathFrom").innerHTML = options;
  $("#pathTo").innerHTML = options;
  $("#removeVertexSelect").innerHTML = `<option value="">Choose...</option>${options}`;
  $("#removeEdgeSelect").innerHTML = `<option value="">Choose...</option>${edges.map(([a, b, w], i) => `<option value="${i}">${esc(a)} — ${esc(b)} (${w})</option>`).join("")}`;
  if (vs.length > 1) {
    $("#toVertex").value = vs[1];
    $("#pathTo").value = vs.at(-1);
  }
  $("#vertexCount").textContent = vs.length;
  $("#edgeCount").textContent = edges.length;
  let edgesSvg = edges
    .map(([a, b, w]) => {
      let [x, y] = pts[a] || [0, 0],
        [u, v] = pts[b] || [0, 0],
        active = path.some(
          (p, i) =>
            i < path.length - 1 &&
            ((p === a && path[i + 1] === b) || (p === b && path[i + 1] === a)),
        );
      const mx = (x + u) / 2, my = (y + v) / 2;
      return `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${active ? "#00965e" : "#91a5b9"}" stroke-width="${active ? 4 : 2}"/><rect x="${mx - 17}" y="${my - 12}" width="34" height="24" rx="8" fill="white" stroke="#cbd8e4"/><text x="${mx}" y="${my + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#173b68">${w}</text>`;
    })
    .join("");
  let nodes = vs
    .map((v) => {
      let [x, y] = pts[v],
        active = path.includes(v);
      return `<circle cx="${x}" cy="${y}" r="21" fill="${active ? "#e1f3eb" : "white"}" stroke="${active ? "#00965e" : "#173b68"}" stroke-width="${active ? 3.5 : 2.5}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#173b68">${esc(v)}</text>`;
    })
    .join("");
  $("#graphSvg").innerHTML = vs.length
    ? `<svg viewBox="0 0 480 270" role="img" aria-label="Interactive weighted graph">${edgesSvg}${nodes}</svg>`
    : `<p class="graph-empty">Add a vertex to begin</p>`;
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
    .map((row) => `<div class="adjacency-item"><b class="adjacency-node">${row.slice(0, row.indexOf(":"))}</b><span>${row.slice(row.indexOf(":") + 1)}</span></div>`)
    .join("");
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
  if (!vs.length) $("#adjMatrix").innerHTML = "";
}

// Changes the graph or finds a shortest path.
function graphRun(kind) {
  const a = $("#fromVertex")?.value,
    b = $("#toVertex")?.value;
  if (kind === "resetGraph") {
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
    };
    path = [];
    $("#pathOut").innerHTML = "";
    $("#graphActionError").textContent = "";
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
    let v = $("#removeVertexSelect").value;
    if (!graph.vertices.includes(v))
      throw Error("Choose a vertex to remove.");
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
    const edgeIndex = Number($("#removeEdgeSelect").value);
    if (!$("#removeEdgeSelect").value || !graph.edges[edgeIndex])
      throw Error("Choose an edge to remove.");
    graph.edges.splice(edgeIndex, 1);
    path = [];
  }
  if (kind === "dijkstra") {
    let start = $("#pathFrom").value,
      end = $("#pathTo").value;
    if (!start || !end) throw Error("Add vertices before finding a path.");
    // Dijkstra finds the shortest path when edge weights are zero or positive.
    let dist = Object.fromEntries(graph.vertices.map((v) => [v, Infinity])),
      prev = {},
      unseen = new Set(graph.vertices);
    dist[start] = 0;
    let log = [];
    while (unseen.size) {
      // Choose the closest vertex not checked yet.
      let u = [...unseen].reduce((x, y) => (dist[x] < dist[y] ? x : y));
      if (dist[u] === Infinity) break;
      unseen.delete(u);
      log.push(`Visit ${u}, the unvisited vertex with the smallest distance (${dist[u]}).`);
      for (const [x, y, w] of graph.edges) {
        let v = x === u ? y : y === u ? x : null;
        // Update a route if going through this vertex is shorter.
        if (v && unseen.has(v) && dist[u] + w < dist[v]) {
          const nextDistance = dist[u] + w;
          log.push(`Route to ${v} through ${u}: ${dist[u]} + ${w} = ${nextDistance}. Update its distance.`);
          dist[v] = nextDistance;
          prev[v] = u;
        }
      }
    }
    if (dist[end] === Infinity) {
      path = [];
      renderGraph();
      $("#pathOut").innerHTML = `<div class="graph-path-answer"><span>No path exists between ${esc(start)} and ${esc(end)}.</span></div>`;
      return;
    }
    // Follow the saved links back to the start to build the path.
    path = [];
    for (let v = end; v; v = prev[v]) {
      path.unshift(v);
      if (v === start) break;
    }
    renderGraph();
    $("#pathFrom").value = start;
    $("#pathTo").value = end;
    $("#pathOut").innerHTML = `<div class="graph-path-answer"><span>${path.map(esc).join(" → ")}</span><strong>Total weight: ${dist[end]}</strong></div><div class="graph-path-steps"><b>STEP-BY-STEP SOLUTION</b><ol class="steps">${log.map((x) => `<li>${esc(x)}</li>`).join("")}<li>Follow the saved links backward to get ${path.map(esc).join(" → ")}.</li><li>The total path weight is ${dist[end]}.</li></ol></div>`;
    return;
  }
  path = [];
  $("#pathOut").innerHTML = "";
  $("#graphActionError").textContent = "";
  renderGraph();
}
