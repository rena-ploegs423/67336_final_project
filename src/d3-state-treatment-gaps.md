---
title: Geographic Treatment Gaps
toc: false
theme: [air, wide]
---

# Geographic Treatment Gaps

```js
import * as d3 from "npm:d3";
import {
  COLORS,
  ramp,
  stateMap,
  demandSupplyScatter
} from "./components/state.js";

const states = await FileAttachment("data/state_2024_demand_supply_cleaned.csv").csv({typed: true});
const us = await fetch(import.meta.resolve("npm:us-atlas/states-10m.json")).then((response) => response.json());

const [amiLow, amiHigh] = d3.extent(states, (d) => d.ami_pct);
const [sudLow, sudHigh] = d3.extent(states, (d) => d.sud_pct);
const [demandRangeLow, demandRangeHigh] = d3.extent(states, (d) => d.cooc_pct);

const amiLowest = d3.least(states, (d) => d.ami_pct);
const amiHighest = d3.greatest(states, (d) => d.ami_pct);
const sudLowest = d3.least(states, (d) => d.sud_pct);
const sudHighest = d3.greatest(states, (d) => d.sud_pct);
const demandLowest = d3.least(states, (d) => d.cooc_pct);
const demandHighest = d3.greatest(states, (d) => d.cooc_pct);

const supplyLow = d3.least(states, (d) => d.cooc_facilities_pct);
const supplyHigh = d3.greatest(states, (d) => d.cooc_facilities_pct);
const medianDemand = d3.median(states, (d) => d.cooc_pct);
const medianSupply = d3.median(states, (d) => d.cooc_facilities_pct);

const extremesInsight = (lowState, lowValue, highState, highValue) => () => html`
  <span><strong>Lowest:</strong> ${lowState} (${lowValue.toFixed(1)}%).</span><br>
  <span><strong>Highest:</strong> ${highState} (${highValue.toFixed(1)}%).</span>
`;

const demandStories = [
  {
    mapTitle: "Prevalence of mental illness among adults",
    title: "of adults had a mental illness.",
    statistic: `${amiLow.toFixed(0)}-${amiHigh.toFixed(0)}%`,
    description: "Share of adults who experienced any mental illness in the past year.",
    insight: extremesInsight(amiLowest.state, amiLowest.ami_pct, amiHighest.state, amiHighest.ami_pct),
    value: "ami_pct",
    color: COLORS.mental,
    range: ramp(COLORS.mental, {light: 0.25, dark: 1}),
    domain: [0, 35],
    label: "% of adults",
    detail: (row) => `${row.state}\n${row.ami_pct.toFixed(1)}% of adults had a mental illness in the past year\n95% interval: ${row.ami_lo.toFixed(1)}%-${row.ami_hi.toFixed(1)}%`
  },
  {
    mapTitle: "Prevalence of drug use disorders among adults",
    title: "of adults had a drug use disorder.",
    statistic: `${sudLow.toFixed(0)}-${sudHigh.toFixed(0)}%`,
    description: "Share of adults who experienced a drug use disorder in the past year.",
    insight: extremesInsight(sudLowest.state, sudLowest.sud_pct, sudHighest.state, sudHighest.sud_pct),
    value: "sud_pct",
    color: COLORS.drug,
    range: ramp(COLORS.drug, {light: 0.25, dark: 1}),
    domain: [0, 35],
    label: "% of adults",
    detail: (row) => `${row.state}\n${row.sud_pct.toFixed(1)}% of adults had a drug use disorder in the past year\n95% interval: ${row.sud_lo.toFixed(1)}%-${row.sud_hi.toFixed(1)}%`
  },
  {
    mapTitle: "Prevalence of co-occurring mental illness and drug use disorders",
    title: "of adults had both conditions.",
    statistic: `${demandRangeLow.toFixed(0)}-${demandRangeHigh.toFixed(0)}%`,
    description: "Share of adults who experienced both a drug use disorder and a mental illness in the past year.",
    insight: extremesInsight(demandLowest.state, demandLowest.cooc_pct, demandHighest.state, demandHighest.cooc_pct),
    value: "cooc_pct",
    color: COLORS.demand,
    range: ramp(COLORS.demand, {light: 0.25, dark: 1}),
    domain: [0, 35],
    label: "% of adults",
    detail: (row) => `${row.state}\n${row.cooc_pct.toFixed(1)}% of adults had both a drug use disorder and a mental illness\n95% interval: ${row.cooc_lo.toFixed(1)}%-${row.cooc_hi.toFixed(1)}%`
  }
];

const supplyStory = {
  title: "Substance use treatment facilities reporting integrated services",
  insight: extremesInsight(supplyLow.state, supplyLow.cooc_facilities_pct, supplyHigh.state, supplyHigh.cooc_facilities_pct),
  value: "cooc_facilities_pct",
  range: ramp(COLORS.supply),
  domain: [0, 100],
  label: "% of facilities",
  detail: (row) => `${row.state}\n${row.cooc_facilities_pct.toFixed(0)}% of substance use treatment facilities report integrated services for co-occurring conditions\n(${row.cooc_facilities.toLocaleString()} of ${row.su_facilities.toLocaleString()} facilities)`
};
```

<style>
  #observablehq-main {
    max-width: none !important;
    width: 100%;
    box-sizing: border-box;
    padding-left: clamp(24px, 3vw, 64px);
    padding-right: clamp(24px, 3vw, 64px);
  }

  .state-intro {
    max-width: 820px;
    margin: 28px 0 44px;
  }

  .state-intro h2 {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(28px, 2.8vw, 42px);
    font-weight: 650;
    line-height: 1.2;
    letter-spacing: -0.02em;
    margin: 0 0 14px;
  }

  .state-intro p {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(16px, 1.2vw, 19px);
    line-height: 1.55;
    color: var(--theme-foreground-muted);
  }

  .state-intro p + p {
    margin-top: 12px;
  }

  .state-section {
    width: 100%;
    padding: 28px 0 56px;
  }

  .state-section + .state-section {
    border-top: 1px solid #E5E7EB;
  }

  .state-section h2 {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(25px, 2.2vw, 36px);
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: -0.015em;
    margin: 0 0 12px;
  }

  .state-section > h3 {
    line-height: 1.35;
    margin: 0 0 16px;
  }

  .state-section-description {
    max-width: 760px;
    margin: 0 0 24px;
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(15px, 1.1vw, 18px);
    line-height: 1.55;
    color: var(--theme-foreground-muted);
  }

  .state-section-description p {
    margin: 0;
  }

  .state-section-description p + p {
    margin-top: 12px;
  }

  .state-scrolly {
    display: grid;
    grid-template-columns: minmax(0, 0.68fr) minmax(0, 1.32fr);
    column-gap: clamp(28px, 3vw, 60px);
    align-items: start;
    width: 100%;
    margin-top: 20px;
  }

  .state-scrolly > span {
    display: contents;
  }

  .state-story {
    min-width: 0;
  }

  .state-step {
    min-height: 82vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
    padding: 30px 0;
  }

  .state-step h3 {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(25px, 2.2vw, 36px);
    font-weight: 650;
    line-height: 1.25;
    letter-spacing: -0.015em;
    margin: 0 0 14px;
    max-width: 490px;
  }

  .state-step p {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(16px, 1.2vw, 18px);
    line-height: 1.55;
    margin: 0;
    max-width: 440px;
  }

  .state-stat {
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: clamp(54px, 5vw, 86px);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.035em;
    margin-bottom: 18px;
  }

  .state-step .state-step-note {
    margin-top: 15px;
    color: var(--theme-foreground-muted);
    font-size: clamp(14px, 1.05vw, 16px);
  }

  .state-map-visual {
    position: sticky;
    top: 10vh;
    height: 80vh;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
  }

  .state-map-card {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    opacity: 0;
    pointer-events: none;
  }

  .state-map-card:first-child {
    opacity: 1;
    pointer-events: auto;
  }

  .state-card {
    min-width: 0;
  }

  .state-card figure > h2 {
    font-size: clamp(17px, 1.5vw, 21px);
    font-weight: 600;
    line-height: 1.3;
    margin: 0 0 8px;
  }

  .state-map-card h3,
  .state-card h3,
  .state-card h4 {
    font-family: "Helvetica Neue", Arial, sans-serif;
    margin: 0 0 10px;
  }

  .state-map-card svg {
    display: block;
    width: 100%;
    height: auto;
    max-height: 65vh;
  }

  .state-map-card figure > svg:first-of-type {
    width: 180px;
    max-width: 100%;
    max-height: none;
  }

  .state-map-caption {
    margin: 10px 0 0;
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 13px;
    line-height: 1.5;
    color: var(--theme-foreground-muted);
  }

  .state-year-note {
    max-width: 820px;
    margin: 0 0 36px;
    padding: 14px 16px;
    border-left: 4px solid #754387;
    background: color-mix(in srgb, #754387 7%, var(--theme-background));
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 14px;
    line-height: 1.55;
  }

  .state-source {
    margin-top: 28px;
    max-width: 900px;
    font-size: 13px;
    line-height: 1.6;
    color: var(--theme-foreground-muted);
  }

  .state-source h3 {
    margin: 0 0 8px;
    font-family: "Helvetica Neue", Arial, sans-serif;
    font-size: 16px;
  }

  .state-source p {
    margin: 0 0 10px;
  }

  .state-source p:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 700px) {
    #observablehq-main {
      padding-left: 16px;
      padding-right: 16px;
    }

    .state-scrolly {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .state-map-visual {
      order: -1;
      align-self: stretch;
      top: 0;
      height: clamp(290px, 48vh, 390px);
      background: var(--theme-background);
      z-index: 2;
    }

    .state-map-card svg {
      max-height: 30vh;
    }

    .state-step {
      min-height: 62vh;
      padding: 25px 0;
    }

    .state-stat {
      font-size: clamp(48px, 11vw, 70px);
    }

    .state-step h3 {
      font-size: 27px;
    }

  }
</style>

```js
const intro = html`
  <div class="state-intro">
    <h2>Where demand and supply diverge</h2>
    <p>
      This dashboard combines 2023–2024 state demand estimates with 2024 facility supply data.
      It compares state-level prevalence of mental illness, drug use disorders, and co-occurring
      conditions with the reported availability of integrated treatment services.
    </p>
    <p>
      Demand is the percentage of adults with each condition. It indicates potential need for care,
      not the number of people seeking treatment. Supply is the percentage of substance use treatment
      facilities reporting services for co-occurring conditions. It measures reported service
      availability, not treatment slots, capacity, or actual access.
    </p>
  </div>
`;

display(intro);

const yearNote = html`
  <div class="state-year-note">
    <b>About the years.</b> State demand estimates use the 2023–2024 NSDUH state estimates.
    State estimates from the 2025 National Survey on Drug Use and Health are not expected until early 2027.
    Facility supply uses the 2024 National Substance Use and Mental Health Services Survey.
    These figures do not represent 2025 state conditions and should not be compared directly with the 2025 national data analysis.
  </div>
`;

display(yearNote);
```

<section class="state-section">

## Demand and supply across states

### Prevalence of mental illness and drug use disorders, and reported availability of integrated treatment

<div class="state-section-description">
  <p>
    Scroll through demand for mental health and drug use care, then see the share of treatment
    facilities reporting integrated services. The first three maps show adult prevalence for mental
    illness, drug use disorder, and both conditions on a shared 0–35% scale. The fourth map shows
    facilities reporting services for co-occurring conditions on a 0–100% scale.
  </p>
  <p>
    Taken together, the maps provide geographic context for where prevalence and reported availability
    may not align. Blue represents mental illness, pink represents drug use disorder, and purple
    represents co-occurring conditions. Darker shades indicate higher percentages.
  </p>
</div>

```js
const stateStories = [
  ...demandStories.map((story) => ({
    ...story,
    stepTitle: story.title,
    caption: "State estimates. Hover over a state for details."
  })),
  {
    ...supplyStory,
    mapTitle: supplyStory.title,
    statistic: `${supplyLow.cooc_facilities_pct.toFixed(0)}-${supplyHigh.cooc_facilities_pct.toFixed(0)}%`,
    stepTitle: "of facilities report integrated services.",
    description: "Share of substance use treatment facilities reporting services for co-occurring conditions.",
    color: COLORS.supply,
    caption: "Hover over a state for details."
  }
];

const stateStory = html`
  <div class="state-story">
    ${stateStories.map((story, i) => html`
      <div class="state-step" data-stage="${i}">
        <div class="state-stat" style="color: ${story.color}">
          ${story.statistic}
        </div>
        <h3>${story.stepTitle}</h3>
        <p>${story.description}</p>
        <p class="state-step-note">
          ${story.insight()}
        </p>
      </div>
    `)}
  </div>
`;

const renderStateMap = (story, width, label = story.label) => stateMap(us, states, {
  value: story.value,
  range: story.range,
  width,
  domain: story.domain,
  label,
  detail: story.detail
});

const stateMapCards = html`
  <div class="state-map-visual">
    ${stateStories.map((story, i) => html`
      <div
        class="state-map-card"
        data-stage="${i}"
        aria-hidden="${i !== 0}"
      >
        <h3>${story.mapTitle}</h3>
        ${resize((width) => renderStateMap(story, width))}
        ${story.caption ? html`<p class="state-map-caption">${story.caption}</p>` : ""}
      </div>
    `)}
  </div>
`;

const stateScrolly = html`
  <div class="state-scrolly">
    ${stateStory}
    ${stateMapCards}
  </div>
`;

display(stateScrolly);
```

```js
const stateSteps = stateStory.querySelectorAll(".state-step");
const stateMapCardsSelection = d3.select(stateMapCards)
  .selectAll(".state-map-card");

function getStateStage() {
  const screenMiddle = window.innerHeight / 2;
  let closestStage = 0;
  let closestDistance = Infinity;

  stateSteps.forEach((step) => {
    const bounds = step.getBoundingClientRect();
    const middle = bounds.top + bounds.height / 2;
    const distance = Math.abs(middle - screenMiddle);

    if (distance < closestDistance) {
      closestDistance = distance;
      closestStage = Number(step.dataset.stage);
    }
  });

  return closestStage;
}

let activeStateStage = -1;

function handleStateScroll() {
  if (!stateScrolly.isConnected) return;

  const nextStage = getStateStage();

  if (nextStage === activeStateStage) return;
  activeStateStage = nextStage;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const duration = reducedMotion ? 0 : 600;

  stateMapCardsSelection
    .interrupt()
    .transition()
    .duration(duration)
    .style("opacity", function() {
      return Number(this.dataset.stage) === nextStage ? 1 : 0;
    });

  stateMapCardsSelection
    .style("pointer-events", function() {
      return Number(this.dataset.stage) === nextStage ? "auto" : "none";
    })
    .attr("aria-hidden", function() {
      return Number(this.dataset.stage) !== nextStage;
    });
}

window.addEventListener("scroll", handleStateScroll, {passive: true});
window.addEventListener("resize", handleStateScroll);

const stateMapFrame = requestAnimationFrame(handleStateScroll);

invalidation.then(() => {
  cancelAnimationFrame(stateMapFrame);
  stateMapCardsSelection.interrupt();
  window.removeEventListener("scroll", handleStateScroll);
  window.removeEventListener("resize", handleStateScroll);
});
```

</section>

<section class="state-section">

## Demand meets supply

```js
const scatter = demandSupplyScatter(states, {width: 640});
const highDemandLowSupply = scatter.clear.map((row) => row.state);

const formatStateList = (names) => {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`;
};
```

<h3>
${highDemandLowSupply.length
  ? `${formatStateList(highDemandLowSupply)} ${highDemandLowSupply.length === 1 ? "has" : "have"} clearly above-median co-occurring prevalence and below-median reported integrated-care supply`
  : "No state has the highest-confidence combination of above-median demand and below-median supply"}
</h3>

<div class="state-section-description">
  <p>
    Each dot represents a state. The horizontal axis shows the estimated percentage of adults with
    co-occurring conditions; the vertical axis shows the percentage of substance use treatment
    facilities reporting integrated services.
  </p>
  <p>
    Dashed red lines mark the median across states for each measure
    (${medianDemand.toFixed(1)}% prevalence and ${medianSupply.toFixed(1)}% reported availability).
    Demand estimates' 95% confidence intervals are omitted for clarity; hover over a dot to see its
    interval.
  </p>
  <p>
    Highlighted states have clearly above-median co-occurring prevalence and below-median reported
    availability. States in the lower-right area have above-median prevalence and below-median
    reported integrated-care availability, and may need closer attention when considering where
    additional integrated-care resources could be needed.
  </p>
</div>

```js
display(html`
  <div class="card state-card">
    ${resize((width) => demandSupplyScatter(states, {width}))}
  </div>
`);
```

<div class="state-source">
  <h3>Notes</h3>
  <p>
    <strong>Demand:</strong> SAMHSA NSDUH model-based state estimates for adults 18+, with 95%
    intervals. The NSDUH substance use disorder measure includes drug or alcohol use disorders;
    co-occurring demand means that measure plus any mental illness.
  </p>
  <p>
    <strong>Supply:</strong> SAMHSA N-SUMHSS 2024 facility file. “Co-occurring” means a facility
    reports offering treatment for co-occurring serious mental illness or serious emotional
    disturbance and substance use disorder. Facility shares describe reported services, not
    treatment capacity.
  </p>
  <p>
    <strong>Geography:</strong> The District of Columbia is included separately from the state map.
    Puerto Rico and other territories are not included.
  </p>
  <p>
    <strong>Sources:</strong> SAMHSA, 2023–2024 NSDUH state estimates; SAMHSA, 2024 N-SUMHSS.
  </p>
</div>

</section>
