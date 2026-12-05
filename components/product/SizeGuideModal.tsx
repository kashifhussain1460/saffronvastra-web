"use client";

import { BRAND } from "@/lib/brand";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, Ruler } from "lucide-react";
import MeasurementsTable from "./MeasurementsTable";
import { measurementRows, STANDARD_JACKET, type ProductMeasurements } from "@/lib/sizeChart";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  measurements?: ProductMeasurements | null;
  selectedSize?: string | null;
}

const HOW_TO_MEASURE = [
  { label: "Chest", desc: "Measure around the fullest part of your chest, keeping the tape horizontal under your arms." },
  { label: "Shoulder", desc: "Measure across your back from the edge of one shoulder seam to the other." },
  { label: "Sleeve", desc: "From shoulder edge, over a slightly bent elbow, down to where you want the cuff." },
  { label: "Length", desc: "From the shoulder seam near the collar, straight down to your desired hemline." },
];

export default function SizeGuideModal({ isOpen, onClose, measurements, selectedSize }: SizeGuideModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = [...panelRef.current.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])")];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const own = measurementRows(measurements);
  const rows = own.length ? own : STANDARD_JACKET.rows;
  const note = own.length ? measurements?.note : STANDARD_JACKET.note;
  const fit = own.length ? measurements?.fit : STANDARD_JACKET.fit;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end md:items-center justify-center md:p-4 bg-ink/40 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Size Guide"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={panelRef} className="relative w-full md:max-w-[680px] bg-surface rounded-t-2xl md:rounded-xl shadow-2xl max-h-[85vh] overflow-y-auto p-5 pt-14 sm:p-8 sm:pt-14 md:p-10 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] animate-in slide-in-from-bottom md:slide-in-from-bottom-0">

        {/* Close Button */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 md:top-5 md:right-5 w-11 h-11 rounded-full bg-surface-muted flex items-center justify-center text-ink transition-colors hover:bg-primary hover:text-on-primary"
          aria-label="Close size guide"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2.5 mb-1">
          <Ruler className="w-5 h-5 text-ink" />
          <h2 className="text-xl md:text-2xl text-ink font-medium">
            Size Guide
          </h2>
        </div>
        <p className="text-sm text-ink-secondary mb-5 leading-relaxed">
          {BRAND.displayName} &mdash; Handcrafted Embroidered Jackets &amp; Kimonos
        </p>

        {/* Size Chart Table */}
        <MeasurementsTable
          rows={rows}
          caption={own.length ? "Measurements for this piece" : "Standard garment measurements"}
          note={note}
          fit={fit}
          highlightSize={selectedSize}
        />

        {/* Size selection tip */}
        <div className="mt-4 p-3 bg-surface-muted rounded-lg">
          <p className="text-xs text-ink-secondary leading-relaxed">
            <strong className="text-ink">How to choose:</strong> Measure your body chest and pick the size whose &ldquo;To Fit Chest&rdquo; range includes your measurement. If between two sizes, go one size up for a relaxed fit or one size down for a closer fit.
          </p>
        </div>

        {/* How to Measure */}
        <div className="mt-5">
          <p className="text-xs font-semibold text-ink uppercase tracking-wider mb-2.5">How to Measure</p>
          <div className="grid grid-cols-2 gap-2">
            {HOW_TO_MEASURE.map((m) => (
              <div key={m.label} className="p-2.5 bg-surface-muted rounded-lg">
                <p className="text-xs font-semibold text-ink">{m.label}</p>
                <p className="text-[11px] text-ink-secondary leading-snug mt-0.5">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fit Advice + Custom Sizing */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 bg-surface-muted rounded-lg">
            <p className="text-xs font-semibold text-ink">Unisex Fit</p>
            <p className="text-[11px] text-ink-secondary leading-snug mt-0.5">
              Men: fits true-to-size. Women: order your regular size for a relaxed drape, or size down for a tailored profile.
            </p>
          </div>
          <div className="p-3 bg-surface-muted rounded-lg">
            <p className="text-xs font-semibold text-ink">Free Custom Sizing</p>
            <p className="text-[11px] text-ink-secondary leading-snug mt-0.5">
              Made to order — request custom sleeve, shoulder, or body length at checkout at no extra charge.
            </p>
          </div>
        </div>

        <p className="mt-4 text-center">
          <Link href="/size-guide" className="text-xs underline underline-offset-2 text-ink-secondary hover:text-primary-hover">
            View full size guide with measurement instructions
          </Link>
        </p>
      </div>
    </div>
  );
}
