import * as d3 from "npm:d3";
import * as Plot from "npm:@observablehq/plot";
import * as topojson from "npm:topojson-client";

// blue = mental illness, pink = substance use disorder, purple = both conditions.
export const COLORS = {
  mental: "#2468A2",
  drug: "#E58A9D",
  both: "#754387",
  neutral: "#D4D6D8",
  text: "#222222",
  muted: "#777D85"
};

// Short aliases keep chart calls readable while preserving a single source of truth.
COLORS.mi = COLORS.mental;
COLORS.dud = COLORS.drug;
COLORS.demand = COLORS.both;
COLORS.supply = COLORS.both;
// Light-to-dark color range for one hue; optional stops let choropleths use stronger contrast.
export const ramp = (c, {light = 0.12, dark = 0.4} = {}) => [
  d3.interpolateRgb("white", c)(light),
  d3.color(c).darker(dark).formatHex()
];

// Choropleth of one percentage measure. Default scale is a fixed 0-100 so color differences are honest; pass domain for rare measures.
export function stateMap(us, rows, {value, scheme, range, label, width, detail, domain = [0, 100]}) {
  const byName = new Map(rows.map((r) => [r.state, r]));
  // keep the 50 states + DC; drop territories (no data, and they sit outside the map frame)
  const states = topojson.feature(us, us.objects.states).features.filter((f) => byName.has(f.properties.name));
  const borders = topojson.mesh(us, us.objects.states, (a, b) => a !== b);
  return Plot.plot({
    width,
    height: Math.round(width * 0.62),
    projection: "albers-usa",
    color: {
      type: "linear",
      domain,
      ...(range ? {range} : {scheme}),
      width: 180,
      height: 38,
      marginTop: 12,
      marginRight: 8,
      marginBottom: 16,
      marginLeft: 8,
      ticks: domain[1] === 35 ? [0, 10, 20, 30] : [0, 50, 100],
      tickSize: 3,
      label,
      legend: true,
      unknown: "#d9d9d9",
      tickFormat: (d) => d + "%"
    },
    marks: [
      Plot.geo(states, {
        fill: (d) => byName.get(d.properties.name)?.[value],
        tip: true,
        title: (d) => {
          const r = byName.get(d.properties.name);
          return detail(r);
        }
      }),
      Plot.geo(borders, {stroke: "white", strokeOpacity: 0.8, strokeWidth: 0.7})
    ]
  });
}

// Demand for integrated care (x) vs. facilities offering it (y). Dashed lines = medians across states.
export function demandSupplyScatter(rows, {width}) {
  const medX = d3.median(rows, (d) => d.cooc_pct);
  const medY = d3.median(rows, (d) => d.cooc_facilities_pct);
  // Highlight states clearly above-median on co-occurring demand and clearly below-median on integrated-care supply.
  const demandThreshold = medX + 0.5;
  const supplyThreshold = medY - 5;
  const flag = (d) => d.cooc_pct >= demandThreshold && d.cooc_facilities_pct <= supplyThreshold;
  const clear = rows.filter(flag);
  const medianColor = "#C43D3D";
  const chart = Plot.plot({
    width,
    height: Math.round(Math.min(560, width * 0.7)),
    marginLeft: 60,
    x: {domain: [5, 13], label: "Adults with both a substance use disorder and a mental illness (%)", tickFormat: (d) => d + "%", grid: false},
    y: {domain: [0, 100], label: "Substance use treatment facilities offering co-occurring care (%)", tickFormat: (d) => d + "%", grid: false},
    marks: [
      Plot.ruleX([medX], {stroke: medianColor, strokeWidth: 2, strokeDasharray: "6,4"}),
      Plot.ruleY([medY], {stroke: medianColor, strokeWidth: 2, strokeDasharray: "6,4"}),
      Plot.dot(rows, {
        x: "cooc_pct", y: "cooc_facilities_pct", r: 4.5, fill: (d) => (flag(d) ? COLORS.demand : COLORS.muted), fillOpacity: (d) => (flag(d) ? 1 : 0.6), tip: true,
        title: (d) =>
          `${d.state}\n${d.cooc_pct.toFixed(1)}% of adults have both a substance use disorder and a mental illness\n(95% interval: ${d.cooc_lo.toFixed(1)}%–${d.cooc_hi.toFixed(1)}%)\n${d.cooc_facilities_pct.toFixed(0)}% of substance use treatment facilities offer co-occurring care`
      }),
      Plot.text(clear, {x: "cooc_pct", y: "cooc_facilities_pct", text: "state", dy: -10, fill: COLORS.demand, fontWeight: "bold"}),
      Plot.text([{x: medX, y: 100, label: `${medX.toFixed(1)}%`}], {
        x: "x", y: "y", text: "label", dx: 8, dy: 12, fill: medianColor,
        fontWeight: "bold", textAnchor: "start"
      }),
      Plot.text([{x: 13, y: medY, label: `${medY.toFixed(1)}%`}], {
        x: "x", y: "y", text: "label", dx: -6, dy: -8, fill: medianColor,
        fontWeight: "bold", textAnchor: "end"
      }),
      Plot.text(["Higher demand, fewer facilities offering integrated care"], {frameAnchor: "bottom-right", dx: -8, dy: -8, fill: COLORS.demand, fontWeight: "bold"})
    ]
  });
  return Object.assign(chart, {clear});
}
