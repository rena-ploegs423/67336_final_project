---
toc: false
theme: [air, wide]
---

# Drug Addiction Crisis in America

## By Eu-Rway Chew, Serena Ploeger, Zdenek Rusek Kotva

```js
const treatmentGapsImage = await FileAttachment("image/treatment_gaps.jpg").url();
display(html`
  <figure class="landing-hero">
    <img src="${treatmentGapsImage}" alt="A person looking over several prescription bottles on a table." />
  </figure>
`);
```

<p class="story-intro">
America's overdose crisis came in three waves. Scroll to see what drove each one,
and what has started to bring deaths down.
</p>

```js
const raw = await FileAttachment("data/overdose_by_drug.csv").csv({typed: true});

// Series drawn on the chart.
const series = [
  {key: "all",             label: "All drugs",                 color: "#222222", width: 2.6, dash: null},
  {key: "rx_opioid",       label: "Prescription opioids",      color: "#2a78d6", width: 2.2, dash: null},
  {key: "heroin",          label: "Heroin",                    color: "#eb6834", width: 2.2, dash: null},
  {key: "synthetic",       label: "Fentanyl (synthetic opioids)", color: "#1baf7a", width: 2.2, dash: null},
  {key: "cocaine",         label: "Cocaine",                   color: "#6b6f76", width: 2,   dash: "8,4"},
  {key: "psychostimulant", label: "Meth (psychostimulants)",   color: "#6b6f76", width: 2,   dash: "2,3"}
];

const byDrug = d3.group(raw, d => d.drug);
const valueAt = (drug, year) => byDrug.get(drug)?.find(d => d.year === year)?.deaths;
const fmt = d3.format(",");
```

<style>
  #observablehq-main {
    max-width: none !important;
    width: 100%;
    box-sizing: border-box;
    padding-left: clamp(24px, 3vw, 64px);
    padding-right: clamp(24px, 3vw, 64px);
  }

  .story-intro {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(17px, 1.3vw, 20px);
    line-height: 1.55;
    max-width: 720px;
    margin: 18px 0 8px;
  }

  .landing-hero {
    max-width: 1000px;
    margin: 20px 0 24px;
  }

  .landing-hero img {
    display: block;
    width: 100%;
    height: clamp(220px, 36vw, 400px);
    max-width: 100%;
    object-fit: cover;
    object-position: center 45%;
    border-radius: 8px;
  }

  /* SCROLLYTELLING LAYOUT (same mechanism and sizing as dashboard 1) */

  .scrolly {
    display: grid;
    grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr);
    column-gap: clamp(28px, 3vw, 60px);
    align-items: start;
    width: 100%;
    margin-top: 20px;
  }

  .scrolly-text { min-width: 0; }

  .step {
    min-height: 82vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 30px 0;
    box-sizing: border-box;
    opacity: 0.35;
    transition: opacity 300ms ease;
  }

  .step.is-active { opacity: 1; }

  .step .eyebrow {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--theme-foreground-muted);
    margin-bottom: 10px;
  }

  .step h2 {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(24px, 2vw, 32px);
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: -0.015em;
    margin: 0 0 14px;
    max-width: 490px;
  }

  .step p {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(16px, 1.2vw, 18px);
    line-height: 1.55;
    margin: 0 0 12px;
    max-width: 460px;
  }

  .step .key {
    display: inline-block;
    width: 18px;
    height: 0;
    border-top: 3px solid currentColor;
    vertical-align: middle;
    margin-right: 6px;
  }

  .step a { font-weight: 600; }

  .sticky-chart {
    position: sticky;
    top: 10vh;
    height: 80vh;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
  }

  .chart-frame { position: relative; }

  .sticky-chart svg {
    display: block;
    width: 100%;
    height: auto;
    max-height: 68vh;
    max-width: none;
    overflow: visible;
  }

  .chart-title {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 6px;
  }

  .story-tooltip {
    position: absolute;
    pointer-events: none;
    background: #ffffff;
    border: 1px solid #E5E7EB;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    padding: 8px 10px;
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 13px;
    line-height: 1.45;
    color: #222222;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 120ms ease;
  }

  .story-tooltip .tt-year { font-weight: 700; margin-bottom: 4px; }
  .story-tooltip .tt-row { display: flex; align-items: center; gap: 8px; justify-content: space-between; }
  .story-tooltip .tt-name { display: inline-flex; align-items: center; gap: 6px; }
  .story-tooltip .tt-swatch { width: 14px; height: 0; border-top-width: 3px; border-top-style: solid; }
  .story-tooltip .tt-value { font-variant-numeric: tabular-nums; font-weight: 600; }

  /* DASHBOARD HAND-OFF */

  .dashboard-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    margin: 20px 0 36px;
  }

  .dashboard-card {
    display: block;
    border: 1px solid #E5E7EB;
    border-radius: 8px;
    padding: 18px 20px;
    color: inherit;
    text-decoration: none;
    font-family: "Helvetica Neue", Arial, sans-serif;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }

  .dashboard-card:hover {
    border-color: #2468A2;
    box-shadow: 0 2px 10px rgba(36, 104, 162, 0.12);
  }

  .dashboard-card strong { display: block; font-size: 17px; margin-bottom: 6px; }
  .dashboard-card span { font-size: 14px; line-height: 1.5; color: var(--theme-foreground-muted); }

  .section-source {
    font-size: 13px;
    line-height: 1.6;
    color: var(--theme-foreground-muted);
  }

  .section-source li { margin-bottom: 4px; }

  @media (max-width: 900px) {
    .scrolly {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      column-gap: 24px;
    }
  }

  @media (max-width: 700px) {
    #observablehq-main {
      padding-left: 16px;
      padding-right: 16px;
    }

    .scrolly {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .scrolly-text { width: 100%; }

    .sticky-chart {
      order: -1;
      align-self: stretch;
      position: sticky;
      top: 0;
      height: auto;
      background: var(--theme-background);
      z-index: 2;
      padding: 12px 0;
    }

    .sticky-chart svg { max-height: 42vh; }

    .step {
      min-height: 72vh;
      padding: 24px 0;
    }

    .step h2 { font-size: 23px; }
  }
</style>

```js
// ---- Chart scaffold (built once; renderStory() changes what is shown) ----

const W = 760, H = 470;
const margin = {top: 34, right: 150, bottom: 34, left: 62};

const x = d3.scaleLinear().domain([1999, 2024]).range([margin.left, W - margin.right]);
const y = d3.scaleLinear().domain([0, 115000]).range([H - margin.bottom, margin.top]);

const svg = d3.create("svg")
  .attr("viewBox", `0 0 ${W} ${H}`)
  .attr("role", "img")
  .style("font-family", '"Helvetica Neue", Arial, sans-serif');

// Reveal window: lines are clipped to the years up to the current step's `through` year.
const revealRect = svg.append("defs").append("clipPath").attr("id", "story-reveal")
  .append("rect")
  .attr("x", 0).attr("y", 0)
  .attr("width", x(1999) + 3).attr("height", H);

// Shaded span (X-waiver years), drawn under everything else.
const band = svg.append("g").attr("opacity", 0);
band.append("rect")
  .attr("x", x(2000)).attr("width", x(2023) - x(2000))
  .attr("y", margin.top).attr("height", H - margin.bottom - margin.top)
  .attr("fill", "#F0F1F3");
band.append("text")
  .attr("x", x(2000) + 8).attr("y", margin.top + 16)
  .attr("font-size", 13).attr("font-weight", 600).attr("fill", "#52514e")
  .text("2000–2023: special federal waiver needed to prescribe buprenorphine");

// Gridlines + axes (recessive).
svg.append("g")
  .attr("transform", `translate(${margin.left},0)`)
  .call(d3.axisLeft(y).ticks(6).tickSize(-(W - margin.left - margin.right)).tickFormat(d => d === 0 ? "0" : `${d / 1000}k`))
  .call(g => g.select(".domain").remove())
  .call(g => g.selectAll(".tick line").attr("stroke", "#E5E7EB"))
  .call(g => g.selectAll(".tick text").attr("fill", "#777D85").attr("font-size", 12));

svg.append("g")
  .attr("transform", `translate(0,${H - margin.bottom})`)
  .call(d3.axisBottom(x).tickValues([1999, 2005, 2010, 2015, 2020, 2024]).tickFormat(d3.format("d")).tickSizeOuter(0))
  .call(g => g.select(".domain").attr("stroke", "#B8BBC0"))
  .call(g => g.selectAll(".tick line").attr("stroke", "#B8BBC0"))
  .call(g => g.selectAll(".tick text").attr("fill", "#777D85").attr("font-size", 12));

svg.append("text")
  .attr("x", margin.left - 50).attr("y", margin.top - 14)
  .attr("font-size", 12).attr("fill", "#777D85")
  .text("Overdose deaths per year");

// Event markers + annotations live in their own layer, redrawn per step.
const markerLayer = svg.append("g");

// Lines (overlapping, never stacked).
const line = d3.line().x(d => x(d.year)).y(d => y(d.deaths));

const lineGroups = svg.append("g").selectAll("g")
  .data(series)
  .join("g")
  .attr("opacity", 0);

lineGroups.append("path")
  .attr("fill", "none")
  .attr("stroke", d => d.color)
  .attr("stroke-width", d => d.width)
  .attr("stroke-dasharray", d => d.dash)
  .attr("stroke-linejoin", "round")
  .attr("stroke-linecap", "round")
  .attr("clip-path", "url(#story-reveal)")
  .attr("d", d => line(byDrug.get(d.key)));

// Direct labels that ride the edge of the reveal (positioned by renderStory).
// Text stays in ink colors; a short key carries identity.
const endLabels = lineGroups.append("g")
  .attr("transform", d => {
    const first = byDrug.get(d.key)[0];
    return `translate(${x(first.year) + 8},${y(first.deaths)})`;
  });

endLabels.append("line")
  .attr("x1", 0).attr("x2", 14).attr("y1", 0).attr("y2", 0)
  .attr("stroke", d => d.color).attr("stroke-width", 3)
  .attr("stroke-dasharray", d => d.dash);

const endLabelText = endLabels.append("text")
  .attr("x", 19).attr("dy", "0.35em")
  .attr("font-size", 12).attr("font-weight", 600).attr("fill", "#222222")
  .attr("paint-order", "stroke").attr("stroke", "#ffffff").attr("stroke-width", 3).attr("stroke-linejoin", "round")
  .text(d => d.label.replace(/ \(.*\)/, ""));

// Annotation layer sits above the lines.
const noteLayer = svg.append("g");

// Hover layer.
const hoverRule = svg.append("line")
  .attr("y1", margin.top).attr("y2", H - margin.bottom)
  .attr("stroke", "#9CA3AF").attr("stroke-width", 1)
  .attr("opacity", 0).attr("pointer-events", "none");

const hoverDots = svg.append("g").attr("pointer-events", "none");

const hitArea = svg.append("rect")
  .attr("x", margin.left).attr("y", margin.top)
  .attr("width", W - margin.left - margin.right)
  .attr("height", H - margin.top - margin.bottom)
  .attr("fill", "transparent");

const storySvg = svg.node();
```

```js
// ---- What each scroll step shows ----

const stages = [
  {
    through: 1999,
    visible: ["all", "rx_opioid"], focus: ["all", "rx_opioid"],
    aria: "In 1999, 16,849 Americans died of a drug overdose, 3,442 of them involving prescription opioids.",
    markers: [],
    notes: [
      {drug: "all", year: 1999, text: "", dx: 0, dy: 0, anchor: "start"},
      {drug: "rx_opioid", year: 1999, text: "", dx: 0, dy: 0, anchor: "start"}
    ]
  },
  {
    through: 2010,
    visible: ["all", "rx_opioid"], focus: ["rx_opioid"],
    aria: "Prescription opioid deaths rose from 3,442 in 1999 to 17,087 in 2016.",
    markers: [],
    notes: [
      {drug: "rx_opioid", year: 1999, text: fmt(valueAt("rx_opioid", 1999)), dx: 6, dy: 16, anchor: "start"}
    ]
  },
  {
    through: 2010,
    visible: ["all", "rx_opioid"], focus: ["rx_opioid"],
    aria: "A 1980 letter claiming addiction was rare was used to downplay opioid risks.",
    markers: [],
    notes: []
  },
  {
    through: 2016,
    visible: ["all", "rx_opioid", "heroin"], focus: ["heroin"],
    aria: "After the 2010 OxyContin reformulation, heroin deaths rose from 3,036 in 2010 to 15,469 in 2016.",
    markers: [{year: 2010, text: "2010: OxyContin reformulated", row: 0}],
    notes: [
      {drug: "heroin", year: 2010, text: fmt(valueAt("heroin", 2010)), dx: 6, dy: 16, anchor: "start"}
    ]
  },
  {
    through: 2016,
    visible: ["all", "rx_opioid", "heroin"], focus: ["all", "rx_opioid", "heroin"], band: true,
    aria: "From 2000 to 2023, doctors needed a special federal waiver to prescribe buprenorphine.",
    markers: [],
    notes: []
  },
  {
    through: 2022,
    visible: ["all", "rx_opioid", "heroin", "synthetic"], focus: ["synthetic"],
    aria: "Synthetic opioid deaths, mostly fentanyl, reached 73,838 in 2022.",
    markers: [{year: 2013, text: "~2013: fentanyl enters the supply", row: 0}],
    notes: []
  },
  {
    through: 2023,
    visible: ["all", "rx_opioid", "heroin", "synthetic", "cocaine", "psychostimulant"], focus: ["cocaine", "psychostimulant"],
    aria: "Cocaine deaths reached 29,449 and psychostimulant deaths 34,855 in 2023.",
    markers: [],
    notes: []
  },
  {
    through: 2024,
    visible: ["all", "rx_opioid", "heroin", "synthetic", "cocaine", "psychostimulant"],
    focus: ["all", "rx_opioid", "heroin", "synthetic", "cocaine", "psychostimulant"],
    aria: "Total overdose deaths fell from 105,007 in 2023 to 79,384 in 2024.",
    markers: [{year: 2023, text: "2023: X-waiver ends; OTC naloxone", row: 0, anchor: "end"}],
    notes: [
      {drug: "all", year: 2023, text: fmt(valueAt("all", 2023)), dx: -8, dy: -12, anchor: "end"},
      {drug: "all", year: 2024, text: fmt(valueAt("all", 2024)), dx: -8, dy: 18, anchor: "end"}
    ]
  },
  {
    through: 2024,
    visible: ["all", "rx_opioid", "heroin", "synthetic", "cocaine", "psychostimulant"], focus: [], fade: true,
    aria: "About half of adults with a drug use disorder also have a mental illness.",
    markers: [],
    notes: []
  }
];

// Shared, mutable state: other cells read storyState.stage (a reassigned `let` would not update across cells).
const storyState = {stage: stages[0]};

function renderStory(index) {
  const stage = stages[index];
  storyState.stage = stage;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = reduced ? 0 : 600;

  storySvg.setAttribute("aria-label", stage.aria);

  lineGroups.transition().duration(dur)
    .attr("opacity", d => {
      if (!stage.visible.includes(d.key)) return 0;
      if (stage.fade) return 0.15;
      return stage.focus.includes(d.key) ? 1 : 0.3;
    });

  band.transition().duration(dur).attr("opacity", stage.band ? 1 : 0);

  // Reveal the lines up to this step's year (the chart fills in left to right).
  const revealDur = reduced ? 0 : 800;
  revealRect.transition().duration(revealDur).ease(d3.easeCubicInOut)
    .attr("width", x(stage.through) + 3);

  // End labels ride the reveal edge: each sits at its line's last revealed point.
  // Focused lines also show their value when only one or two lines are in focus.
  const showValues = !stage.fade && stage.focus.length <= 2;
  const ends = new Map(series.map(s => {
    const last = byDrug.get(s.key).filter(d => d.year <= stage.through).at(-1);
    return [s.key, {year: last.year, value: last.deaths, y: y(last.deaths)}];
  }));
  // Nudge visible labels apart so none sit closer than 14px vertically.
  const shownEnds = [...ends.entries()]
    .filter(([key]) => stage.visible.includes(key))
    .map(([, e]) => e)
    .sort((a, b) => a.y - b.y);
  for (let i = 1; i < shownEnds.length; i++) {
    if (shownEnds[i].y - shownEnds[i - 1].y < 14) shownEnds[i].y = shownEnds[i - 1].y + 14;
  }
  endLabels.transition().duration(revealDur).ease(d3.easeCubicInOut)
    .attr("transform", d => {
      const e = ends.get(d.key);
      return `translate(${x(e.year) + 8},${e.y})`;
    });
  endLabelText.text(d => {
    const name = d.label.replace(/ \(.*\)/, "");
    return showValues && stage.focus.includes(d.key) ? `${name} ${fmt(ends.get(d.key).value)}` : name;
  });

  // Event markers: dashed rule + label at the top of the plot.
  markerLayer.selectAll("*").remove();
  for (const m of stage.markers) {
    const g = markerLayer.append("g").attr("opacity", 0);
    g.append("line")
      .attr("x1", x(m.year)).attr("x2", x(m.year))
      .attr("y1", margin.top + 6 + m.row * 18).attr("y2", H - margin.bottom)
      .attr("stroke", "#52514e").attr("stroke-width", 1).attr("stroke-dasharray", "3,3");
    g.append("text")
      .attr("x", x(m.year) + (m.anchor === "end" ? -6 : 6))
      .attr("y", margin.top + 2 + m.row * 18)
      .attr("text-anchor", m.anchor ?? "start")
      .attr("font-size", 12).attr("font-weight", 600).attr("fill", "#222222")
      .text(m.text);
    g.transition().duration(dur).attr("opacity", 1);
  }

  // Value annotations: dot on the data point + label.
  noteLayer.selectAll("*").remove();
  for (const n of stage.notes) {
    const value = valueAt(n.drug, n.year);
    const s = series.find(d => d.key === n.drug);
    const g = noteLayer.append("g").attr("opacity", 0);
    g.append("circle")
      .attr("cx", x(n.year)).attr("cy", y(value)).attr("r", 4.5)
      .attr("fill", s.color).attr("stroke", "#ffffff").attr("stroke-width", 2);
    g.append("text")
      .attr("x", x(n.year) + n.dx).attr("y", y(value) + n.dy)
      .attr("text-anchor", n.anchor)
      .attr("font-size", 13).attr("font-weight", 700).attr("fill", "#222222")
      .attr("paint-order", "stroke").attr("stroke", "#ffffff").attr("stroke-width", 4).attr("stroke-linejoin", "round")
      .text(n.text);
    g.transition().delay(reduced ? 0 : 250).duration(dur).attr("opacity", 1);
  }
}
```

```js
// ---- Hover: crosshair + tooltip listing the lines currently shown ----

const tooltip = html`<div class="story-tooltip" aria-hidden="true"></div>`;

function showHover(event) {
  const stage = storyState.stage;
  const shown = series.filter(s => stage.visible.includes(s.key) && !stage.fade);
  if (!shown.length) return hideHover();

  const [px] = d3.pointer(event, storySvg);
  const year = Math.max(1999, Math.min(stage.through, Math.round(x.invert(px))));
  const rows = shown
    .map(s => ({s, value: valueAt(s.key, year)}))
    .filter(d => d.value != null)
    .sort((a, b) => b.value - a.value);

  hoverRule.attr("x1", x(year)).attr("x2", x(year)).attr("opacity", 1);
  hoverDots.selectAll("circle")
    .data(rows)
    .join("circle")
    .attr("cx", x(year)).attr("cy", d => y(d.value)).attr("r", 4)
    .attr("fill", d => d.s.color).attr("stroke", "#ffffff").attr("stroke-width", 2);

  tooltip.innerHTML = `<div class="tt-year">${year}</div>` + rows.map(d => `
    <div class="tt-row">
      <span class="tt-name"><span class="tt-swatch" style="border-top-color:${d.s.color};border-top-style:${d.s.dash ? (d.s.dash.startsWith("2") ? "dotted" : "dashed") : "solid"}"></span>${d.s.label}</span>
      <span class="tt-value">${fmt(d.value)}</span>
    </div>`).join("");

  // Position relative to the chart frame, flipping to stay inside it.
  const frame = tooltip.parentElement.getBoundingClientRect();
  const svgBox = storySvg.getBoundingClientRect();
  const scale = svgBox.width / W;
  const left = svgBox.left - frame.left + x(year) * scale;
  const top = svgBox.top - frame.top + margin.top * scale + 30;
  tooltip.style.opacity = 1;
  const tw = tooltip.offsetWidth;
  tooltip.style.left = `${left + 12 + tw > frame.width ? left - tw - 12 : left + 12}px`;
  tooltip.style.top = `${top}px`;
}

function hideHover() {
  hoverRule.attr("opacity", 0);
  hoverDots.selectAll("circle").remove();
  tooltip.style.opacity = 0;
}

hitArea.on("pointermove", showHover).on("pointerleave", hideHover);
```

```js
const storyNarrative = html`
  <div class="scrolly-text">

    <div class="step" data-stage="0">
      <div class="eyebrow">1999–2022</div>
      <h2>Overdose deaths rose for more than two decades.</h2>
    </div>

    <div class="step" data-stage="1">
      <div class="eyebrow">Wave 1 · Prescription opioids</div>
      <h2>It started with aggressive marketing.</h2>
      <p>
        After OxyContin's approval in 1995, drug makers like Purdue Pharma marketed opioid painkillers
        heavily to doctors while downplaying the risk of addiction.
      </p>
    </div>

    <div class="step" data-stage="2">
      <div class="eyebrow">1980 · The letter</div>
      <h2>“Addiction rare in patients treated with narcotics”</h2>
      <p>
        The title of a 1980 letter that drug companies like Purdue Pharma cited to downplay the risk of addiction to painkillers. The letter only looked at short-term use in hospitals, and said nothing about long-term use at home.
      </p>
    </div>

    <div class="step" data-stage="3">
      <div class="eyebrow">Wave 2 · Heroin</div>
      <h2>A fix for one drug pushed people toward another.</h2>
      <p>
        When OxyContin was reformulated in 2010 to prevent abuse, many users switched to heroin,
        which was cheaper and easier to get.
      </p>
    </div>

    <div class="step" data-stage="4">
      <div class="eyebrow">Treatment · 2000–2023</div>
      <h2>Getting addiction treatment was hard.</h2>
      <p>
        Buprenorphine is one of the best treatments for opioid addiction, but from 2000 to 2023
        doctors needed a special “X-waiver” to prescribe it. Few ever got one.
      </p>
    </div>

    <div class="step" data-stage="5">
      <div class="eyebrow">Wave 3 · Fentanyl</div>
      <h2>Then fentanyl took over the illegal drug supply.</h2>
      <p>
        Around 2013, fentanyl, which is cheaper, more potent, and easier to smuggle, began replacing heroin.
      </p>
    </div>

    <div class="step" data-stage="6">
      <div class="eyebrow">Stimulants</div>
      <h2>Stimulant deaths climbed alongside.</h2>
      <p>
        Because cocaine and meth were often mixed with fentanyl, deaths involving cocaine
        and meth and other stimulants rose too. 
      </p>
    </div>

    <div class="step" data-stage="7">
      <div class="eyebrow">2023–2024</div>
      <h2>Now, for the first time in years, deaths are falling.</h2>
      <p>
        In 2023, the X-waiver ended and naloxone went over the counter. Deaths fell from
        ${fmt(valueAt("all", 2023))} in 2023 to ${fmt(valueAt("all", 2024))} in 2024, though researchers
        are still working out why.
      </p>
      <p><a href="./d0-overdose-trend.html">See the latest monthly numbers →</a></p>
    </div>

    <div class="step" data-stage="8">
      <div class="eyebrow">The bigger picture</div>
      <h2>But addiction rarely comes alone.</h2>
      <p>
        About half of adults with a drug use disorder (51.3%) also have a mental illness, and few
        get treatment for both.
      </p>
      <p><a href="./d1-mental-health-and-drug-use.html">Explore how often the two occur together →</a></p>
    </div>

  </div>
`;

const storySection = html`
  <div class="scrolly">
    ${storyNarrative}
    <div class="sticky-chart">
      <div class="chart-title">U.S. overdose deaths by drug involved, 1999–2024</div>
      <div class="chart-frame">
        ${storySvg}
        ${tooltip}
      </div>
    </div>
  </div>
`;

// display() keeps the section full-width (an inline ${} would be wrapped in a 640px paragraph).
display(storySection);
```

```js
// ---- Scroll tracking (same approach as dashboard 1) ----

const storySteps = storyNarrative.querySelectorAll(".step");

function getStoryStage() {
  const screenMiddle = window.innerHeight / 2;
  let closestStage = 0;
  let closestDistance = Infinity;

  storySteps.forEach(step => {
    const bounds = step.getBoundingClientRect();
    const distance = Math.abs(bounds.top + bounds.height / 2 - screenMiddle);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestStage = Number(step.dataset.stage);
    }
  });

  return closestStage;
}

let activeStoryStage = -1;

function handleStoryScroll() {
  if (!storySection.isConnected) return;
  const nextStage = getStoryStage();
  if (nextStage !== activeStoryStage) {
    activeStoryStage = nextStage;
    storySteps.forEach(step => step.classList.toggle("is-active", Number(step.dataset.stage) === nextStage));
    hideHover();
    renderStory(nextStage);
  }
}

window.addEventListener("scroll", handleStoryScroll, {passive: true});
window.addEventListener("resize", handleStoryScroll);
const storyFrame = requestAnimationFrame(handleStoryScroll);

invalidation.then(() => {
  cancelAnimationFrame(storyFrame);
  lineGroups.interrupt();
  window.removeEventListener("scroll", handleStoryScroll);
  window.removeEventListener("resize", handleStoryScroll);
});
```

---

## Explore the dashboards

<div class="dashboard-cards">
  <a class="dashboard-card" href="./d0-overdose-trend">
    <strong>Overdose Deaths</strong>
    <span>Monthly provisional data through 2026: how far deaths have fallen since the peak.</span>
  </a>
  <a class="dashboard-card" href="./d1-mental-health-and-drug-use">
    <strong>Mental Illness &amp; Drug Use</strong>
    <span>How often mental illness and drug use disorders occur together among U.S. adults.</span>
  </a>
  <a class="dashboard-card" href="./d2-treatment-gap">
    <strong>The Treatment Gap</strong>
    <span>Among adults with both conditions, only 14.9% got any drug treatment, while 57% got mental health treatment.</span>
  </a>
  <a class="dashboard-card" href="./d3-state-treatment-gaps">
    <strong>Geographic Treatment Gaps</strong>
    <span>Where demand for care outpaces the supply of integrated treatment, state by state.</span>
  </a>
</div>

<div class="section-source">

**About this data.** Final annual counts through 2024; the Overdose Deaths dashboard uses newer monthly provisional data, so its numbers may differ. Lines overlap and are not additive: a death involving several drugs counts in each line. Three lines end in 2023 because comparable 2024 counts were not available. Policy events are context, not proof of cause, except the 2010 reformulation–heroin link, which strong research supports.

**Sources**

- Hero image: The Villa Treatment Center, [“How Does Addiction Impact Mental Health?”](https://thevillatreatmentcenter.com/how-does-addiction-impact-mental-health/)
- National Institute on Drug Abuse, [Drug Overdose Deaths: Facts and Figures](https://nida.nih.gov/research-topics/trends-statistics/overdose-death-rates) (CDC WONDER data, 1999–2023)
- CDC, [FastStats: Drug Overdoses](https://www.cdc.gov/nchs/fastats/drug-overdoses.htm) (final 2024 counts)
- NCHS, [Data Brief 549](https://cdc.gov/nchs/products/databriefs/db549.htm) (age-adjusted overdose death rates, 2023–2024)
- Porter & Jick, [“Addiction Rare in Patients Treated with Narcotics”](https://www.nejm.org/doi/full/10.1056/NEJM198001103020221), <em>New England Journal of Medicine</em> 302:123 (1980)
- Leung, Kalant, Juurlink & Gomes, [“A 1980 Letter on the Risk of Opioid Addiction”](https://www.nejm.org/doi/full/10.1056/NEJMc1700150), <em>New England Journal of Medicine</em> 376:2194–2195 (2017) (how the letter was cited)
- Alpert, Powell & Pacula, [study of the OxyContin reformulation and the rise in heroin deaths](https://pmc.ncbi.nlm.nih.gov/articles/PMC8317673)
- Powell & Pacula, [longer-term effects of the OxyContin reformulation](https://www.nber.org/papers/w26988.pdf) (NBER Working Paper 26988)
- KFF Health News, [on the removal of the X-waiver](https://kffhealthnews.org/republish/mental-health/some-roadblocks-to-lifesaving-addiction-treatment-are-gone-now-what/)
- Cato Institute, [congressional testimony on the fentanyl crisis](https://www.cato.org/testimony/fentanyl-crisis-america-inaction-no-longer-option.md) (advocacy source, cited for the argument that prohibition favors more potent drugs)
- SAMHSA, 2025 National Survey on Drug Use and Health (mental illness and drug use disorder overlap)

</div>
