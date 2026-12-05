"use client";

import { useState } from "react";
import { inUnit, type MeasurementRow } from "@/lib/sizeChart";

interface MeasurementsTableProps {
  rows: MeasurementRow[];
  caption: string;
  note?: string;
  fit?: string;
  highlightSize?: string | null;
}

export default function MeasurementsTable({ rows, caption, note, fit, highlightSize }: MeasurementsTableProps) {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  if (!rows.length) return null;

  const hasFits = rows.some((r) => r.fitsChestMin !== undefined && r.fitsChestMax !== undefined);
  const hasIndianSize = rows.some((r) => r.indianSize !== undefined);
  const hasShoulder = rows.some((r) => r.shoulder !== undefined);
  const hasSleeve = rows.some((r) => r.sleeve !== undefined);
  const u = unit === "in" ? '"' : " cm";
  const cell = (v?: number) => (v === undefined ? "–" : `${inUnit(v, unit)}${u}`);

  return (
    <div className="space-y-3">
      {/* Header row with caption, fit badge, and unit toggle */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5 flex-wrap">
          <p className="text-sm font-medium text-ink">{caption}</p>
          {fit && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium tracking-wide uppercase bg-surface-muted text-ink-secondary border border-line">
              {fit}
            </span>
          )}
        </div>
        <div className="inline-flex border border-line rounded-lg bg-surface p-0.5" role="group" aria-label="Units">
          {(["in", "cm"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={unit === v}
              onClick={() => setUnit(v)}
              className={`rounded-md px-3.5 min-h-8 text-xs font-medium transition-colors ${
                unit === v ? "bg-surface-muted text-ink shadow-sm" : "text-ink-secondary hover:text-ink"
              }`}
            >
              {v === "in" ? "Inches" : "CM"}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[460px] text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-surface-muted text-ink text-xs uppercase tracking-wider">
              <th scope="col" className="py-3 px-3 font-semibold">Size</th>
              {hasFits && (
                <th scope="col" className="py-3 px-3 font-semibold">
                  <span className="hidden sm:inline">To Fit Chest</span>
                  <span className="sm:hidden">Fit Chest</span>
                </th>
              )}
              <th scope="col" className="py-3 px-3 font-semibold">Chest</th>
              {hasShoulder && <th scope="col" className="py-3 px-3 font-semibold">Shoulder</th>}
              {hasSleeve && (
                <th scope="col" className="py-3 px-3 font-semibold">
                  <span className="hidden sm:inline">Sleeve Length</span>
                  <span className="sm:hidden">Sleeve</span>
                </th>
              )}
              <th scope="col" className="py-3 px-3 font-semibold">Length</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink text-sm">
            {rows.map((r, i) => {
              const isHighlighted = r.size === highlightSize;
              return (
                <tr
                  key={r.size}
                  className={
                    isHighlighted
                      ? "bg-primary/5 font-medium"
                      : i % 2 === 1
                        ? "bg-surface-muted/40"
                        : undefined
                  }
                >
                  <th scope="row" className="py-3 px-3 font-semibold text-left whitespace-nowrap">
                    <span>{r.size}</span>
                    {hasIndianSize && r.indianSize && (
                      <span className="text-ink-secondary font-normal text-xs ml-1">({r.indianSize})</span>
                    )}
                  </th>
                  {hasFits && (
                    <td className="py-3 px-3 text-ink-secondary">
                      {r.fitsChestMin !== undefined && r.fitsChestMax !== undefined
                        ? `${inUnit(r.fitsChestMin, unit)} – ${inUnit(r.fitsChestMax, unit)}${u}`
                        : "–"}
                    </td>
                  )}
                  <td className="py-3 px-3 font-medium">{cell(r.chest)}</td>
                  {hasShoulder && <td className="py-3 px-3">{cell(r.shoulder)}</td>}
                  {hasSleeve && <td className="py-3 px-3">{cell(r.sleeve)}</td>}
                  <td className="py-3 px-3">{cell(r.length)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {note && <p className="text-xs leading-relaxed text-ink-secondary">{note}</p>}
    </div>
  );
}
