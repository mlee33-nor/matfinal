/* =====================================================================
   REFLECTIONS — Match the Graph (MCQ with SVG-rendered graphs)
   Loaded by index.html. Defines window.REFLECTIONS_GRAPH and svgGraph().
   ===================================================================== */

/* ---- SVG graph renderer ---- */
window.svgGraph = function(fn, opts = {}) {
  const xMin = opts.xMin ?? -5;
  const xMax = opts.xMax ?? 5;
  const yMin = opts.yMin ?? -5;
  const yMax = opts.yMax ?? 5;
  const w = 220, h = 220;
  const sx = w / (xMax - xMin);
  const sy = h / (yMax - yMin);
  const tx = x => (x - xMin) * sx;
  const ty = y => h - (y - yMin) * sy;

  let svg = `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" style="display:block">`;
  svg += `<rect width="${w}" height="${h}" fill="#fafbfc"/>`;

  // Grid
  for (let i = Math.ceil(xMin); i <= Math.floor(xMax); i++) {
    if (i === 0) continue;
    svg += `<line x1="${tx(i).toFixed(1)}" y1="0" x2="${tx(i).toFixed(1)}" y2="${h}" stroke="#e5e7eb" stroke-width="0.5"/>`;
  }
  for (let i = Math.ceil(yMin); i <= Math.floor(yMax); i++) {
    if (i === 0) continue;
    svg += `<line x1="0" y1="${ty(i).toFixed(1)}" x2="${w}" y2="${ty(i).toFixed(1)}" stroke="#e5e7eb" stroke-width="0.5"/>`;
  }

  // Axes
  svg += `<line x1="0" y1="${ty(0).toFixed(1)}" x2="${w}" y2="${ty(0).toFixed(1)}" stroke="#9ca3af" stroke-width="1.2"/>`;
  svg += `<line x1="${tx(0).toFixed(1)}" y1="0" x2="${tx(0).toFixed(1)}" y2="${h}" stroke="#9ca3af" stroke-width="1.2"/>`;

  // Tick labels at ±2, ±4
  [-4, -2, 2, 4].forEach(i => {
    if (i >= xMin && i <= xMax) svg += `<text x="${tx(i).toFixed(1)}" y="${ty(0)+11}" font-size="9" fill="#6b7280" text-anchor="middle">${i}</text>`;
    if (i >= yMin && i <= yMax) svg += `<text x="${tx(0)-4}" y="${(ty(i)+3).toFixed(1)}" font-size="9" fill="#6b7280" text-anchor="end">${i}</text>`;
  });

  // Plot function (handle discontinuities & undefined regions)
  let path = "";
  let prev = false;
  const step = (xMax - xMin) / 400;
  for (let x = xMin; x <= xMax; x += step) {
    let y;
    try { y = fn(x); } catch (e) { prev = false; continue; }
    if (typeof y !== "number" || !isFinite(y)) { prev = false; continue; }
    if (y > yMax + 8 || y < yMin - 8) { prev = false; continue; }
    const yc = Math.max(yMin - 0.5, Math.min(yMax + 0.5, y));
    const px = tx(x).toFixed(1);
    const py = ty(yc).toFixed(1);
    path += prev ? ` L ${px} ${py}` : `M ${px} ${py}`;
    prev = true;
  }
  svg += `<path d="${path}" stroke="#4f46e5" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  svg += `</svg>`;
  return svg;
};

/* ---- Reflection MCQ data ---- */
window.REFLECTIONS_GRAPH = {
  title: "Reflections — Match the Graph",
  desc: "Click the graph that matches the function. Watch out for tricks like (-x)² = x². ⓘ Use Show Answer to reveal which is correct.",
  type: "graph-mcq",
  problems: [

    {
      q: "y = -x²",
      options: [
        { fn: x => x*x, label: "y = x²" },
        { fn: x => -x*x, label: "y = -x²" },
        { fn: x => (x-2)*(x-2), label: "y = (x-2)²" },
        { fn: x => -(x*x*x), label: "y = -x³" }
      ],
      correct: 1,
      explanation: "Negating outside the function reflects the parent y = x² over the x-axis. Vertex (0,0), opens DOWN."
    },

    {
      q: "y = (-x)²    (Trick! Watch carefully.)",
      options: [
        { fn: x => -x*x, label: "y = -x²" },
        { fn: x => x*x, label: "y = x² (same as parent)" },
        { fn: x => x*x*x, label: "y = x³" },
        { fn: x => -(x-1)*(x-1), label: "y = -(x-1)²" }
      ],
      correct: 1,
      explanation: "TRICK: (-x)² = x², because squaring removes the negative. So this is identical to the parent y = x²."
    },

    {
      q: "y = -x³",
      options: [
        { fn: x => x*x*x, label: "y = x³" },
        { fn: x => -x*x*x, label: "y = -x³" },
        { fn: x => (-x)*(-x)*(-x), label: "y = (-x)³" },
        { fn: x => -x*x, label: "y = -x²" }
      ],
      correct: 1,
      explanation: "Negating outside reflects y = x³ over the x-axis. Note: (-x)³ = -x³ would look identical to option B!"
    },

    {
      q: "y = (-x)³    (Same as -x³? Test it.)",
      options: [
        { fn: x => x*x*x, label: "y = x³" },
        { fn: x => -(x*x*x), label: "y = -x³" },
        { fn: x => -(x*x), label: "y = -x²" },
        { fn: x => 1/x, label: "y = 1/x" }
      ],
      correct: 1,
      explanation: "(-x)³ = -x³ (an odd power keeps the sign). So reflection over y-axis ≡ reflection over x-axis for odd functions."
    },

    {
      q: "y = -|x|",
      options: [
        { fn: x => Math.abs(x), label: "y = |x|" },
        { fn: x => -Math.abs(x), label: "y = -|x|" },
        { fn: x => Math.abs(-x), label: "y = |-x|" },
        { fn: x => -Math.abs(x-2), label: "y = -|x-2|" }
      ],
      correct: 1,
      explanation: "y = -|x| reflects the V over the x-axis — opens DOWN with vertex at (0,0)."
    },

    {
      q: "y = |-x|    (Trick!)",
      options: [
        { fn: x => -Math.abs(x), label: "y = -|x|" },
        { fn: x => Math.abs(x), label: "y = |x| (same as parent)" },
        { fn: x => Math.abs(x-3), label: "y = |x-3|" },
        { fn: x => -Math.abs(x+1), label: "y = -|x+1|" }
      ],
      correct: 1,
      explanation: "TRICK: |-x| = |x| because absolute value strips the sign. Identical to the parent V."
    },

    {
      q: "y = -√x",
      options: [
        { fn: x => x >= 0 ? Math.sqrt(x) : NaN, label: "y = √x" },
        { fn: x => x >= 0 ? -Math.sqrt(x) : NaN, label: "y = -√x" },
        { fn: x => x <= 0 ? Math.sqrt(-x) : NaN, label: "y = √(-x)" },
        { fn: x => x <= 0 ? -Math.sqrt(-x) : NaN, label: "y = -√(-x)" }
      ],
      correct: 1,
      explanation: "y = -√x reflects √x over the x-axis. Domain still [0, ∞), but range is now (-∞, 0]."
    },

    {
      q: "y = √(-x)    (Note the negative INSIDE the radical.)",
      options: [
        { fn: x => x >= 0 ? Math.sqrt(x) : NaN, label: "y = √x" },
        { fn: x => x >= 0 ? -Math.sqrt(x) : NaN, label: "y = -√x" },
        { fn: x => x <= 0 ? Math.sqrt(-x) : NaN, label: "y = √(-x)" },
        { fn: x => x <= 0 ? -Math.sqrt(-x) : NaN, label: "y = -√(-x)" }
      ],
      correct: 2,
      explanation: "Negative INSIDE reflects over the y-axis. Domain becomes (-∞, 0], range still [0, ∞). Curve opens to the LEFT."
    },

    {
      q: "y = -e^x",
      options: [
        { fn: x => Math.exp(x), label: "y = e^x" },
        { fn: x => -Math.exp(x), label: "y = -e^x" },
        { fn: x => Math.exp(-x), label: "y = e^(-x)" },
        { fn: x => -Math.exp(-x), label: "y = -e^(-x)" }
      ],
      correct: 1,
      explanation: "Negating outside reflects over x-axis. Curve approaches y = 0 from BELOW; passes through (0, -1)."
    },

    {
      q: "y = e^(-x)    (Negative in the EXPONENT.)",
      options: [
        { fn: x => Math.exp(x), label: "y = e^x  (growth)" },
        { fn: x => -Math.exp(x), label: "y = -e^x" },
        { fn: x => Math.exp(-x), label: "y = e^(-x)  (decay)" },
        { fn: x => Math.exp(-x) - 2, label: "y = e^(-x) - 2" }
      ],
      correct: 2,
      explanation: "Negative INSIDE the exponent reflects over the y-axis. Growth becomes decay — curve falls from upper-left to (0,1)."
    },

    {
      q: "y = -ln(x)",
      options: [
        { fn: x => x > 0 ? Math.log(x) : NaN, label: "y = ln(x)" },
        { fn: x => x > 0 ? -Math.log(x) : NaN, label: "y = -ln(x)" },
        { fn: x => x < 0 ? Math.log(-x) : NaN, label: "y = ln(-x)" },
        { fn: x => x < 0 ? -Math.log(-x) : NaN, label: "y = -ln(-x)" }
      ],
      correct: 1,
      explanation: "Negating outside reflects over x-axis. Domain still (0, ∞), VA still x = 0, but the curve falls from upper-left rather than rising."
    },

    {
      q: "y = ln(-x)",
      options: [
        { fn: x => x > 0 ? Math.log(x) : NaN, label: "y = ln(x)" },
        { fn: x => x > 0 ? -Math.log(x) : NaN, label: "y = -ln(x)" },
        { fn: x => x < 0 ? Math.log(-x) : NaN, label: "y = ln(-x)" },
        { fn: x => Math.log(Math.abs(x)), label: "y = ln|x|" }
      ],
      correct: 2,
      explanation: "Negative INSIDE reflects over y-axis. Domain flips to (-∞, 0). VA remains at x = 0 but curve lives on the LEFT."
    },

    {
      q: "y = -1/x",
      options: [
        { fn: x => Math.abs(x) > 0.05 ? 1/x : NaN, label: "y = 1/x" },
        { fn: x => Math.abs(x) > 0.05 ? -1/x : NaN, label: "y = -1/x" },
        { fn: x => Math.abs(x) > 0.05 ? 1/(x-2) : NaN, label: "y = 1/(x-2)" },
        { fn: x => x > 0 ? Math.log(x) : NaN, label: "y = ln(x)" }
      ],
      correct: 1,
      explanation: "Negating outside flips the hyperbola: branches now in QII and QIV (instead of QI and QIII)."
    },

    {
      q: "y = -2(x - 1)² + 3    (Reflection + stretch + shifts)",
      options: [
        { fn: x => 2*(x-1)*(x-1) + 3, label: "y = 2(x-1)² + 3" },
        { fn: x => -2*(x-1)*(x-1) + 3, label: "y = -2(x-1)² + 3" },
        { fn: x => -2*(x+1)*(x+1) + 3, label: "y = -2(x+1)² + 3" },
        { fn: x => -2*(x-1)*(x-1) - 3, label: "y = -2(x-1)² - 3" }
      ],
      correct: 1,
      explanation: "Vertex (1, 3), opens DOWN due to negative, narrower because of |2| > 1. Max value = 3 at x = 1."
    },

    {
      q: "y = -|x - 3|    (Watch the sign carefully!)",
      options: [
        { fn: x => Math.abs(x-3), label: "y = |x-3|" },
        { fn: x => -Math.abs(x-3), label: "y = -|x-3|" },
        { fn: x => Math.abs(x+3), label: "y = |x+3|" },
        { fn: x => -Math.abs(x+3), label: "y = -|x+3|" }
      ],
      correct: 1,
      explanation: "Right 3 (because x - 3 inside), then reflect over x-axis. Vertex (3, 0), opens DOWN."
    },

    {
      q: "y = -(x + 2)² + 4",
      options: [
        { fn: x => (x+2)*(x+2) + 4, label: "y = (x+2)² + 4" },
        { fn: x => -(x+2)*(x+2) + 4, label: "y = -(x+2)² + 4" },
        { fn: x => -(x-2)*(x-2) + 4, label: "y = -(x-2)² + 4" },
        { fn: x => -(x+2)*(x+2) - 4, label: "y = -(x+2)² - 4" }
      ],
      correct: 1,
      explanation: "Left 2 (x + 2 inside), reflect over x-axis, up 4. Vertex (-2, 4), opens DOWN. Maximum value = 4."
    },

    {
      q: "y = (-(x - 1))²    (Expand mentally first!)",
      options: [
        { fn: x => (x-1)*(x-1), label: "y = (x-1)²" },
        { fn: x => -(x-1)*(x-1), label: "y = -(x-1)²" },
        { fn: x => (x+1)*(x+1), label: "y = (x+1)²" },
        { fn: x => -(x+1)*(x+1), label: "y = -(x+1)²" }
      ],
      correct: 0,
      explanation: "TRICK: (-(x-1))² = (x-1)² because squaring kills the negative. The reflection inside gets cancelled by the square."
    },

    {
      q: "y = -e^(-x)    (Two reflections!)",
      options: [
        { fn: x => Math.exp(x), label: "y = e^x" },
        { fn: x => -Math.exp(x), label: "y = -e^x" },
        { fn: x => Math.exp(-x), label: "y = e^(-x)" },
        { fn: x => -Math.exp(-x), label: "y = -e^(-x)" }
      ],
      correct: 3,
      explanation: "Two reflections: over y-axis (negative in exponent) AND over x-axis (negative outside). Approaches y = 0 from below as x → -∞; falls to -∞ as x → ∞."
    },

    {
      q: "y = -log(x - 2)    (Reflection AND horizontal shift)",
      options: [
        { fn: x => x > 0 ? Math.log(x)/Math.log(10) : NaN, label: "y = log(x)" },
        { fn: x => x > 2 ? Math.log(x-2)/Math.log(10) : NaN, label: "y = log(x-2)" },
        { fn: x => x > 2 ? -Math.log(x-2)/Math.log(10) : NaN, label: "y = -log(x-2)" },
        { fn: x => x < 2 ? Math.log(2-x)/Math.log(10) : NaN, label: "y = log(2-x)" }
      ],
      correct: 2,
      explanation: "Right 2 (VA at x = 2), then reflect over x-axis. Domain (2, ∞); curve falls instead of rising."
    },

    {
      q: "Two ways to think — same graph: y = -1/x  vs  y = 1/(-x)",
      options: [
        { fn: x => Math.abs(x) > 0.05 ? 1/x : NaN, label: "y = 1/x" },
        { fn: x => Math.abs(x) > 0.05 ? -1/x : NaN, label: "Both produce the same graph" },
        { fn: x => Math.abs(x-1) > 0.05 ? 1/(x-1) : NaN, label: "y = 1/(x-1)" },
        { fn: x => Math.abs(x) > 0.05 ? 1/(x*x) : NaN, label: "y = 1/x²" }
      ],
      correct: 1,
      explanation: "1/(-x) = -1/x. Both reflect 1/x over an axis — and for an odd function, those reflections produce the same graph."
    }

  ]
};
