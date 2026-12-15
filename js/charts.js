// SVG/HTML renderers for IELTS Task 1 prompts. No external libraries.
import { escapeHTML } from "./core.js";

const COLORS = ["#ef8ab0", "#e5b16f", "#b99ad9", "#f2a6b8", "#c986a9", "#e59a7e"];
const esc = escapeHTML;

function niceMax(max) {
  if (!Number.isFinite(max) || max <= 0) return 10;
  const rounded = Math.ceil(max / 10) * 10;
  return Math.max(10, rounded);
}

function legend(items) {
  if (!items.length) return "";
  return `<div class="chart-legend">${items.map((item, i) => `<span><i style="background:${COLORS[i % COLORS.length]}"></i>${esc(item)}</span>`).join("")}</div>`;
}

function lineChart(chart) {
  const width = 620, height = 280, left = 42, right = 18, top = 20, bottom = 34;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const all = chart.series.flatMap((s) => s.values);
  const max = niceMax(Math.max(...all));
  const n = chart.xLabels.length;
  const x = (i) => left + (n <= 1 ? plotW / 2 : (i / (n - 1)) * plotW);
  const y = (v) => top + plotH - (v / max) * plotH;
  const grid = [0, 0.25, 0.5, 0.75, 1].map((r) => {
    const gy = top + plotH - r * plotH;
    return `<line x1="${left}" y1="${gy}" x2="${width - right}" y2="${gy}" stroke="#f4e0e8" stroke-width="1"/>` +
      `<text x="${left - 8}" y="${gy + 4}" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#a47d91">${chart.unit === "$" ? "$" : ""}${Math.round(max * r)}${chart.unit === "$" ? "" : esc(chart.unit || "")}</text>`;
  }).join("");
  const lines = chart.series.map((s, si) => {
    const color = COLORS[si % COLORS.length];
    const points = s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
    const dots = s.values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.4" fill="#fff" stroke="${color}" stroke-width="2.4"/>`).join("");
    return `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}`;
  }).join("");
  const labels = chart.xLabels.map((label, i) => `<text x="${x(i)}" y="${height - 12}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#947183">${esc(label)}</text>`).join("");
  return `
    <div class="chart-box">
      <div class="chart-title">${esc(chart.title)}</div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(chart.title)}">
        ${grid}
        ${lines}
        ${labels}
      </svg>
      ${legend(chart.series.map((s) => s.name))}
    </div>`;
}

function barChart(chart) {
  const width = 620, height = 280, left = 42, right = 18, top = 24, bottom = 44;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const all = chart.series.flatMap((s) => s.values);
  const max = niceMax(Math.max(...all));
  const n = chart.categories.length;
  const m = chart.series.length;
  const groupW = plotW / n;
  const barW = Math.min(30, (groupW * 0.72) / m);
  const gap = Math.max(1, barW * 0.18);
  const y = (v) => top + plotH - (v / max) * plotH;
  const grid = [0, 0.25, 0.5, 0.75, 1].map((r) => {
    const gy = top + plotH - r * plotH;
    return `<line x1="${left}" y1="${gy}" x2="${width - right}" y2="${gy}" stroke="#f4e0e8" stroke-width="1"/>` +
      `<text x="${left - 8}" y="${gy + 4}" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#a47d91">${chart.unit === "$" ? "$" : ""}${Math.round(max * r)}${chart.unit === "$" ? "" : esc(chart.unit || "")}</text>`;
  }).join("");
  let bars = "";
  chart.categories.forEach((cat, ci) => {
    const gx = left + groupW * ci + (groupW - (barW * m + gap * (m - 1))) / 2;
    chart.series.forEach((s, si) => {
      const v = s.values[ci];
      const bx = gx + si * (barW + gap);
      const by = y(v);
      const color = COLORS[si % COLORS.length];
      bars += `<rect x="${bx}" y="${by}" width="${barW}" height="${top + plotH - by}" rx="4" fill="${color}"/>`;
      bars += `<text x="${bx + barW / 2}" y="${by - 4}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#8a6477">${v}</text>`;
    });
    bars += `<text x="${left + groupW * ci + groupW / 2}" y="${height - 18}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#947183">${esc(cat)}</text>`;
  });
  return `
    <div class="chart-box">
      <div class="chart-title">${esc(chart.title)}</div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(chart.title)}">
        ${grid}${bars}
      </svg>
      ${legend(chart.series.map((s) => s.name))}
    </div>`;
}

function polar(cx, cy, r, angle) {
  const rad = (angle - 90) * Math.PI / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function pieSlice(cx, cy, r, startAngle, endAngle) {
  const start = polar(cx, cy, r, endAngle);
  const end = polar(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function pieCharts(chart) {
  const width = 620, height = 290;
  const count = chart.series.length;
  const centers = count === 2 ? [165, 455] : [310];
  const cy = 132, r = 92;
  let svg = "";
  chart.series.forEach((pie, pi) => {
    const cx = centers[pi];
    const total = pie.values.reduce((a, b) => a + b, 0) || 1;
    let angle = 0;
    const titleY = pi === 0 ? 28 : 28;
    svg += `<text x="${cx}" y="${titleY}" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#5a3b4c">${esc(pie.name)}</text>`;
    pie.values.forEach((v, i) => {
      const slice = (v / total) * 360;
      const start = angle, end = angle + slice;
      svg += `<path d="${pieSlice(cx, cy, r, start, end)}" fill="${COLORS[i % COLORS.length]}" stroke="#fff" stroke-width="2"/>`;
      const mid = start + slice / 2;
      if (v / total >= 0.075) {
        const p = polar(cx, cy, r * 0.64, mid);
        svg += `<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#fff">${v}%</text>`;
      }
      angle = end;
    });
  });
  const labels = chart.series[0]?.labels || [];
  const rows = labels.map((label, i) => `<span><i style="background:${COLORS[i % COLORS.length]}"></i>${esc(label)}</span>`).join("");
  return `
    <div class="chart-box">
      <div class="chart-title">${esc(chart.title)}${chart.unit ? ` (${esc(chart.unit)})` : ""}</div>
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(chart.title)}">${svg}</svg>
      <div class="chart-legend">${rows}</div>
    </div>`;
}

function tableChart(chart) {
  return `
    <div class="chart-box">
      <div class="chart-title">${esc(chart.title)}${chart.unit ? ` (${esc(chart.unit)})` : ""}</div>
      <table class="chart-data-table">
        <thead><tr>${chart.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${chart.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
      ${chart.note ? `<p class="muted" style="margin-top:9px;font-size:11px">${esc(chart.note)}</p>` : ""}
    </div>`;
}

function processChart(chart) {
  return `
    <div class="chart-box">
      <div class="chart-title">${esc(chart.title)}</div>
      <div class="process-list">${chart.steps.map((step, i) => `<div class="process-step"><span class="n">${i + 1}</span><span>${esc(step)}</span></div>`).join("")}</div>
    </div>`;
}

function imageChart(chart) {
  return `
    <div class="chart-box">
      <img src="${esc(chart.src)}" alt="${esc(chart.alt || "Task 1 visual")}" style="width:100%;height:auto;border-radius:14px" loading="lazy" />
    </div>`;
}

export function renderChart(chart) {
  if (!chart) return "";
  if (chart.src) return imageChart(chart);
  switch (chart.kind || chart.chartKind) {
    case "line": return lineChart(chart);
    case "bar": return barChart(chart);
    case "pies": return pieCharts(chart);
    case "table": return tableChart(chart);
    case "process": return processChart(chart);
    case "image": return imageChart(chart);
    default: return "";
  }
}
