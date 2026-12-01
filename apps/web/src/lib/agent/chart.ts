/**
 * Geometry and French formatting of the answer charts (KPI, line, horizontal bars).
 *
 * The charts are plain SVG and HTML drawn from these helpers: no chart library, no
 * script or style injected at run time, so they live under the strict CSP and take
 * their colours from the ForjaApp tokens (light and dark). See docs/decisions.md.
 */
import type { components } from "@/lib/api/schema";

export type Insight = components["schemas"]["Insight"];
export type InsightPoint = components["schemas"]["InsightPoint"];

const integer = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });
const compact = new Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 });
const money = (code: string, digits = 2) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: code,
    maximumFractionDigits: digits,
  });
/** An ISO currency code (EUR, BRL…): an amount shows a symbol only when it is known. */
export const isCurrencyCode = (unit: string | null | undefined): unit is string =>
  !!unit && /^[A-Z]{3}$/.test(unit);
const percent = new Intl.NumberFormat("fr-FR", { style: "percent", maximumFractionDigits: 1 });

/** « 3 845 164 entrées », « 12 345,6 € » (EUR), « 4,5 »: the unit of the metric, never €
 * by default. */
export function formatValue(
  value: number | null | undefined,
  format: string | null | undefined,
  unit?: string | null,
): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  if (isCurrencyCode(unit)) return money(unit).format(value);
  if (format === "currency") return decimal.format(value);
  if (format === "percent") return percent.format(value);
  const text =
    format === "integer" || Number.isInteger(value) ? integer.format(value) : decimal.format(value);
  return unit && unit !== "lignes" ? `${text} ${unit}` : text;
}

/** A cell of a result table: measures with thousands separators (« 3 845 164 »), the
 * unit left to the column header; axes as they are (a year stays « 2023 »). */
export function formatCell(
  value: unknown,
  column: { kind?: string | null; format?: string | null },
): string {
  if (value === null || value === undefined) return "—";
  if (column.kind === "metric" && typeof value === "number") {
    return formatValue(value, column.format === "currency" ? "currency" : column.format);
  }
  return String(value);
}

/** Axis ticks: « 1,2 M », « 350 k ». */
export function formatTick(value: number, format?: string | null): string {
  if (format === "currency") return compact.format(value);
  if (format === "percent") return percent.format(value);
  return Math.abs(value) >= 10_000 ? compact.format(value) : decimal.format(value);
}

/** Round bounds and 3 to 5 ticks covering [min, max], zero included. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  const low = Math.min(0, min);
  const high = Math.max(0, max);
  if (high === low) return [low, low + 1];
  const raw = (high - low) / count;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= raw) ?? raw;
  const first = Math.floor(low / step) * step;
  const ticks: number[] = [];
  for (let tick = first; tick <= high + step * 0.5; tick += step) {
    ticks.push(Number(tick.toPrecision(12)));
    if (ticks.length > 8) break;
  }
  return ticks;
}

export type LineGeometry = {
  path: string;
  dots: { x: number; y: number; label: string; value: number | null }[];
  ticks: { y: number; value: number }[];
  labels: { x: number; text: string }[];
};

export type InsightSeries = components["schemas"]["InsightSeries"];

/** Stroke and fill classes of each series, in order: the accent first, then the run,
 * validation and proposal tokens (all defined in both themes). */
export const SERIES_COLORS = [
  { stroke: "stroke-acc", fill: "bg-acc" },
  { stroke: "stroke-run-fg", fill: "bg-run-fg" },
  { stroke: "stroke-val-fg", fill: "bg-val-fg" },
  { stroke: "stroke-prop-fg", fill: "bg-prop-fg" },
] as const;

/** The series of a line: several metrics asked are all drawn; an older answer has only
 * ``points``. */
export function seriesOf(insight: Insight): InsightSeries[] {
  if (insight.series && insight.series.length) return insight.series;
  return [
    {
      metric: insight.metric,
      label: insight.metric_label,
      unit: insight.unit ?? null,
      format: insight.format ?? "decimal",
      points: insight.points ?? [],
    },
  ];
}

/** Lines of several series on one scale (``lineGeometry`` per series, shared ticks). */
export function seriesGeometry(series: InsightSeries[], width: number, height: number) {
  const values = series
    .flatMap((s) => s.points ?? [])
    .map((p) => p.value)
    .filter((v): v is number => v !== null);
  const bounds = { min: Math.min(...values, 0), max: Math.max(...values, 0) };
  return series.map((s) => lineGeometry(s.points ?? [], width, height, undefined, bounds));
}

/** Points of a line chart in a ``width`` × ``height`` box with left and bottom margins;
 * ``bounds`` shares one scale between several series. */
export function lineGeometry(
  points: InsightPoint[],
  width: number,
  height: number,
  margin = { left: 56, right: 12, top: 12, bottom: 28 },
  bounds?: { min: number; max: number },
): LineGeometry {
  const known = points.map((p) => p.value).filter((v): v is number => v !== null);
  const ticks = niceTicks(
    bounds ? bounds.min : Math.min(...known, 0),
    bounds ? bounds.max : Math.max(...known, 0),
  );
  const low = ticks[0]!;
  const high = ticks[ticks.length - 1]!;
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  const x = (index: number) =>
    margin.left + (points.length > 1 ? (index * innerWidth) / (points.length - 1) : innerWidth / 2);
  const y = (value: number) =>
    margin.top + innerHeight - ((value - low) / (high - low)) * innerHeight;
  const dots = points.map((p, index) => ({
    x: x(index),
    y: p.value === null ? NaN : y(p.value),
    label: p.label,
    value: p.value,
  }));
  let path = "";
  let drawing = false;
  for (const dot of dots) {
    if (Number.isNaN(dot.y)) {
      drawing = false;
      continue;
    }
    path += `${drawing ? "L" : "M"}${dot.x.toFixed(1)} ${dot.y.toFixed(1)} `;
    drawing = true;
  }
  // Labels under the axis never overlap: months abbreviated (« janv. 17 »), and one label
  // every so many points, from the width they need; the last one only when it has room.
  const texts = dots.map((d) => shortTimeLabel(d.label));
  const widest = Math.max(0, ...texts.map((text) => text.length)) * LABEL_CHAR_WIDTH + 10;
  const every = Math.max(1, Math.ceil((points.length * widest) / Math.max(1, innerWidth)));
  const kept = dots.map((_, index) => index).filter((index) => index % every === 0);
  const last = dots.length - 1;
  if (last > 0 && !kept.includes(last) && last - kept[kept.length - 1]! >= every) kept.push(last);
  const labels = kept.map((index) => ({ x: dots[index]!.x, text: texts[index]! }));
  return {
    path: path.trim(),
    dots,
    ticks: ticks.map((value) => ({ y: y(value), value })),
    labels,
  };
}

// Average width of a character of the axis labels (11 px Instrument Sans), in SVG units.
const LABEL_CHAR_WIDTH = 6.2;

const SHORT_MONTHS: Record<string, string> = {
  janvier: "janv.",
  février: "févr.",
  mars: "mars",
  avril: "avr.",
  mai: "mai",
  juin: "juin",
  juillet: "juil.",
  août: "août",
  septembre: "sept.",
  octobre: "oct.",
  novembre: "nov.",
  décembre: "déc.",
};

/** « janvier 2017 » → « janv. 17 »; other labels unchanged. */
export function shortTimeLabel(label: string): string {
  const match = /^(\p{L}+) (\d{4})$/u.exec(label);
  const month = match ? SHORT_MONTHS[match[1]!.toLowerCase()] : undefined;
  return match && month ? `${month} ${match[2]!.slice(2)}` : label;
}

/** Share of the largest bar, in percent of the track (bars start at zero). */
export function barShares(points: InsightPoint[]): number[] {
  const max = Math.max(0, ...points.map((p) => p.value ?? 0));
  return points.map((p) => (max > 0 && p.value !== null ? Math.max(0, (p.value / max) * 100) : 0));
}

/** CSV of rows as shown (personal values already pseudonymized), « ; » separated. */
export function toCsv(columns: { name: string; label: string }[], rows: Record<string, unknown>[]) {
  const cell = (value: unknown) => {
    const text = value === null || value === undefined ? "" : String(value);
    return /[;"\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const lines = [columns.map((c) => cell(c.label)).join(";")];
  for (const row of rows) lines.push(columns.map((c) => cell(row[c.name])).join(";"));
  return `﻿${lines.join("\r\n")}\r\n`;
}
