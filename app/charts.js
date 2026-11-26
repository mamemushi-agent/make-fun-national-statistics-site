// charts.js — small inline-SVG chart builders. Each function takes plain data
// and returns an SVG string; there is no canvas, no library and no randomness,
// so the same data always draws the same chart.

const PALETTE = ['#1f4e79', '#c0392b', '#2e7d5b', '#8a6d1f', '#5b4a8a', '#31708e'];

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function fmt(value, decimals) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Pick a "nice" axis step (1, 2 or 5 times a power of ten) near `raw`.
function niceStep(raw) {
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const mult = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  return mult * mag;
}

// A line chart over {year, value} points. The y axis starts at `floor`
// (default: the nice step at or below the smallest value) so trends stay
// honest, and gridlines fall on round numbers.
export function lineChart(points, { width = 640, height = 300, decimals = 0, floor = null, unit = '' } = {}) {
  const pad = { left: 66, right: 16, top: 14, bottom: 30 };
  const values = points.map((p) => p.value);
  const minV = Math.min(...values);
  const maxV = Math.max(...values);
  const step = niceStep((maxV - minV || 1) / 4);
  const y0 = floor === null ? Math.floor(minV / step) * step : floor;
  const y1 = Math.ceil(maxV / step) * step;
  const xMin = points[0].year;
  const xMax = points[points.length - 1].year;
  const x = (year) => pad.left + ((year - xMin) / (xMax - xMin)) * (width - pad.left - pad.right);
  const y = (v) => pad.top + (1 - (v - y0) / (y1 - y0)) * (height - pad.top - pad.bottom);

  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  // Horizontal gridlines on the round steps between y0 and y1.
  for (let gv = y0; gv <= y1 + step / 1000; gv += step) {
    const gy = y(gv);
    out += `<line x1="${pad.left}" y1="${gy}" x2="${width - pad.right}" y2="${gy}" class="grid"/>`;
    out += `<text x="${pad.left - 8}" y="${gy + 4}" class="axis" text-anchor="end">${fmt(gv, decimals)}</text>`;
  }
  // Year labels: first, a middle one, last.
  const labelYears = [points[0], points[Math.floor(points.length / 2)], points[points.length - 1]];
  for (const p of labelYears) {
    out += `<text x="${x(p.year)}" y="${height - 8}" class="axis" text-anchor="middle">${p.year}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.year).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  out += `<path d="${path}" class="line"/>`;
  for (const p of points) {
    out += `<circle cx="${x(p.year)}" cy="${y(p.value)}" r="3.2" class="dot"><title>${p.year}: ${fmt(p.value, decimals)}${unit ? ' ' + esc(unit) : ''}</title></circle>`;
  }
  const last = points[points.length - 1];
  out += `<text x="${x(last.year) - 4}" y="${y(last.value) - 10}" class="callout" text-anchor="end">${fmt(last.value, decimals)}</text>`;
  out += '</svg>';
  return out;
}

// Horizontal bars for {label, value} rows, biggest first.
export function barChart(rows, { width = 640, rowH = 34, decimals = 0, unit = '' } = {}) {
  const pad = { left: 92, right: 64, top: 6, bottom: 6 };
  const height = pad.top + pad.bottom + rows.length * rowH;
  const maxV = Math.max(...rows.map((r) => r.value));
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" class="chart">`;
  rows.forEach((row, i) => {
    const yTop = pad.top + i * rowH;
    const w = ((width - pad.left - pad.right) * row.value) / maxV;
    out += `<text x="${pad.left - 8}" y="${yTop + rowH / 2 + 4}" class="axis" text-anchor="end">${esc(row.label)}</text>`;
    out += `<rect x="${pad.left}" y="${yTop + 5}" width="${w.toFixed(1)}" height="${rowH - 12}" rx="3" class="bar" fill="${PALETTE[i % PALETTE.length]}"/>`;
    out += `<text x="${pad.left + w + 7}" y="${yTop + rowH / 2 + 4}" class="barvalue">${fmt(row.value, decimals)}${unit ? ' ' + esc(unit) : ''}</text>`;
  });
  out += '</svg>';
  return out;
}

// A donut for {label, value, share} groups; shares are percentages of the whole.
export function donutChart(groups, { size = 300 } = {}) {
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 6;
  const rInner = rOuter * 0.62;
  let angle = -Math.PI / 2;
  let out = `<svg viewBox="0 0 ${size} ${size}" role="img" class="chart">`;
  groups.forEach((g, i) => {
    const sweep = (g.share / 100) * Math.PI * 2;
    const a0 = angle;
    const a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    out += `<path d="M${p(rOuter, a0)} A${rOuter},${rOuter} 0 ${large} 1 ${p(rOuter, a1)} L${p(rInner, a1)} A${rInner},${rInner} 0 ${large} 0 ${p(rInner, a0)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${esc(g.label)}: ${g.share}%</title></path>`;
  });
  out += `<text x="${cx}" y="${cy - 2}" class="donutcenter" text-anchor="middle">Age</text>`;
  out += `<text x="${cx}" y="${cy + 18}" class="donutcenter">structure</text>`;
  out += '</svg>';
  return out;
}
