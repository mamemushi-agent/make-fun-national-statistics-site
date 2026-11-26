// views.js — one renderer per page of the site. Each returns the HTML for the
// page's main column; every figure is printed next to the source and year it
// came from, and every chart is drawn from the same data the text quotes.

import {
  AGE_STRUCTURE,
  AGEING_TREND,
  BIRTHS_TREND,
  COUNTRY,
  ECONOMY,
  HEADLINE,
  HOUSEHOLDS,
  POPULATION_TREND,
  PROJECTION,
  SOCIETY,
  SOURCE_OFFICES,
  TOP_PREFECTURES,
  UNEMPLOYMENT_TREND,
  VITAL_2024,
} from './data.js';
import { barChart, donutChart, lineChart } from './charts.js';

function sourceLine(source) {
  return `<p class="source">Source: ${source}</p>`;
}

function kpiCards(items) {
  return `<div class="cards">${items
    .map(
      (k) => `<article class="card">
        <h3>${k.label}</h3>
        <p class="big">${k.value}</p>
        <p>${k.detail}</p>
        ${sourceLine(k.source)}
      </article>`,
    )
    .join('')}</div>`;
}

function figureRows(items) {
  return `<div class="figurerows">${items
    .map(
      (f) => `<div class="figurerow">
        <span class="flabel">${f.label}</span>
        <span class="fvalue">${f.value}</span>
        <span class="fsource">${f.source}</span>
      </div>`,
    )
    .join('')}</div>`;
}

function legend(groups) {
  const colours = ['#1f4e79', '#c0392b', '#2e7d5b'];
  return `<ul class="legend">${groups
    .map((g, i) => `<li><span class="swatch" style="background:${colours[i % colours.length]}"></span>${g.label} — ${g.share}%</li>`)
    .join('')}</ul>`;
}

export function overviewPage() {
  return `
  <section class="hero">
    <h2>Japan, measured</h2>
    <p class="lede">The essential official statistics of ${COUNTRY.name} — population, economy and society —
    each figure with the office that published it and the year it describes. No feeds, no trackers:
    every number on this site is printed in its own files.</p>
  </section>
  ${kpiCards(HEADLINE)}
  <section class="panel">
    <h3>Population since 1970</h3>
    ${lineChart(POPULATION_TREND.points, { decimals: 1, unit: POPULATION_TREND.unit })}
    ${sourceLine(POPULATION_TREND.source)}
    <p>Japan's population peaked at 128.06 million in 2010 and has fallen every year since.
    The <a href="#/population">population pages</a> follow the decline — births, ageing and the prefectures.</p>
  </section>
  <section class="panel split">
    <div>
      <h3>Who Japan is, by age</h3>
      ${donutChart(AGE_STRUCTURE.groups)}
      ${legend(AGE_STRUCTURE.groups)}
    </div>
    <div>
      <h3>At a glance</h3>
      <ul class="facts">
        <li>Capital: ${COUNTRY.capital}; ${COUNTRY.prefectures} prefectures</li>
        <li>Land area: ${COUNTRY.landAreaKm2.toLocaleString('en-US')} km² (${COUNTRY.landAreaSource})</li>
        <li>${COUNTRY.islandsNote}</li>
        <li>Households: 55.71 million, of which 38.1% are one-person (Population Census 2020)</li>
      </ul>
      <p>Start with <a href="#/economy">the economy</a> for GDP, prices and trade, or
      <a href="#/society">society</a> for health, work and education — and see
      <a href="#/sources">sources and methods</a> for who publishes what.</p>
    </div>
  </section>`;
}

export function populationPage() {
  return `
  <section class="hero">
    <h2>Population</h2>
    <p class="lede">A shrinking, ageing country: fewer births than deaths every year since 2007,
    and close to three in ten people aged 65 or over.</p>
  </section>
  <section class="panel">
    <h3>Births per year</h3>
    ${lineChart(BIRTHS_TREND.points, { decimals: 0, unit: BIRTHS_TREND.unit })}
    ${sourceLine(BIRTHS_TREND.source)}
    <p>Births fell below one million in 2016 and below 700,000 in 2024. Deaths, at 1.61 million in 2024,
    now outnumber births by more than two to one.</p>
  </section>
  <section class="panel">
    <h3>Vital statistics, 2024</h3>
    ${figureRows(VITAL_2024)}
  </section>
  <section class="panel split">
    <div>
      <h3>The ageing curve</h3>
      ${lineChart(AGEING_TREND.points, { decimals: 1, floor: 0, unit: AGEING_TREND.unit })}
      ${sourceLine(AGEING_TREND.source)}
    </div>
    <div>
      <h3>Age structure today</h3>
      ${donutChart(AGE_STRUCTURE.groups)}
      ${legend(AGE_STRUCTURE.groups)}
      <p>${AGE_STRUCTURE.note}</p>
      ${sourceLine(AGE_STRUCTURE.source)}
    </div>
  </section>
  <section class="panel">
    <h3>Largest prefectures</h3>
    ${barChart(TOP_PREFECTURES.rows, { decimals: 1, unit: TOP_PREFECTURES.unit })}
    ${sourceLine(TOP_PREFECTURES.source)}
    <p>${TOP_PREFECTURES.note}</p>
  </section>
  <section class="panel">
    <h3>Households and homes</h3>
    ${figureRows(HOUSEHOLDS)}
    <h3>What the official projection says</h3>
    <p>${PROJECTION.text}</p>
    ${sourceLine(PROJECTION.source)}
  </section>`;
}

export function economyPage() {
  return `
  <section class="hero">
    <h2>Economy</h2>
    <p class="lede">A ¥609 trillion economy with near-full employment, returning inflation,
    and a trade balance that swings with the price of imported energy.</p>
  </section>
  ${kpiCards(ECONOMY)}
  <section class="panel">
    <h3>Unemployment, annual average</h3>
    ${lineChart(UNEMPLOYMENT_TREND.points, { decimals: 1, floor: 0, unit: UNEMPLOYMENT_TREND.unit })}
    ${sourceLine(UNEMPLOYMENT_TREND.source)}
    <p>Unemployment has stayed between 2.4% and 2.8% since 2019 even as the working-age population shrinks —
    employers report labour shortages rather than layoffs. Read more on the <a href="#/society">society page</a>.</p>
  </section>
  <section class="panel">
    <h3>How to read these numbers</h3>
    <p>GDP here is the Cabinet Office's calendar-year nominal total, before seasonal adjustment arguments begin.
    Trade is on a customs basis from the Ministry of Finance: goods only, as they clear the border.
    Prices are the Statistics Bureau's all-items consumer price index for the year as a whole.
    Each card names its publisher — the <a href="#/sources">sources page</a> lists what each office covers.</p>
  </section>`;
}

export function societyPage() {
  return `
  <section class="hero">
    <h2>Society</h2>
    <p class="lede">Long lives, high participation in work and education — and a housing stock
    with nine million empty dwellings.</p>
  </section>
  ${kpiCards(SOCIETY)}
  <section class="panel">
    <h3>Homes and households</h3>
    ${figureRows(HOUSEHOLDS)}
    <p>Vacant homes — <em>akiya</em> — concentrate where the population falls fastest. The Housing and Land Survey
    counts them every five years; the 2023 survey found 13.8% of all dwellings standing empty.
    See the <a href="#/population">population page</a> for the prefecture figures behind the trend.</p>
  </section>
  <section class="panel">
    <h3>Long lives</h3>
    <p>A girl born in Japan in 2023 can expect to live 87.14 years and a boy 81.09 years
    (MHLW, Abridged Life Tables 2023). Life expectancy has risen almost without interruption since 1947,
    and the gap between women and men — about six years — is typical of the Ministry's tables.
    Combined with the fertility figures on the <a href="#/population">population page</a>, it is the arithmetic
    behind the ageing curve.</p>
  </section>`;
}

export function sourcesPage() {
  return `
  <section class="hero">
    <h2>Sources and methods</h2>
    <p class="lede">Every figure on this site comes from a published official release. This page names the
    offices, what each one publishes, and the conventions the site follows.</p>
  </section>
  <section class="panel">
    ${SOURCE_OFFICES.map((o) => `<h3>${o.name}</h3><p>${o.covers}</p>`).join('')}
  </section>
  <section class="panel">
    <h3>Conventions</h3>
    <ul class="facts">
      <li>Each figure is printed with its publisher and reference year next to it; where a value is rounded, the label says so.</li>
      <li>Population figures dated 1 October are the Statistics Bureau's estimates; census figures are as of 1 October of the census year.</li>
      <li>Births, deaths and marriages count Japanese nationals in Japan, as the Vital Statistics define them.</li>
      <li>Money values are nominal yen of the year named; GDP is the Cabinet Office calendar-year series.</li>
      <li>This is an independent explainer, not a government site: for the underlying tables, consult the publishing office.</li>
    </ul>
  </section>`;
}
