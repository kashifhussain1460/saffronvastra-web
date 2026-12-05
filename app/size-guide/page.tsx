import { BRAND } from "@/lib/brand";
import MeasurementsTable from "@/components/product/MeasurementsTable";
import { STANDARD_JACKET, STANDARD_LONG_KIMONO, STANDARD_NOTE, STANDARD_VEST } from "@/lib/sizeChart";
import { buildMetadata } from "@/lib/seo";
import React from "react";
import Link from "next/link";
import { Scissors, Sparkles, MessageSquare, ShieldCheck } from "lucide-react";
import PageTitle from "@/components/checkout/PageTitle";

export const metadata = buildMetadata({
  title: "Size Guide — Jacket & Kimono Measurement Chart",
  description:
    `Indian size chart (S to XXL) in inches & centimetres with how-to-measure guide for ${BRAND.displayName} embroidered jackets, kimonos & vests.`,
  path: "/size-guide",
});

const HOW_TO_MEASURE = [
  {
    step: 1,
    title: "Chest / Bust",
    desc: "Measure around the fullest part of your chest or bust, keeping the measuring tape comfortably snug and parallel to the floor. Measure over a light shirt for the most accurate result.",
  },
  {
    step: 2,
    title: "Across Shoulder",
    desc: "Measure straight across your back from the outer edge of one shoulder seam to the other. Keep the tape flat — don't let it dip down.",
  },
  {
    step: 3,
    title: "Sleeve Length",
    desc: "Measure from the shoulder edge, over a slightly bent elbow, down to where you want the cuff to end (usually the wrist bone).",
  },
  {
    step: 4,
    title: "Front Length",
    desc: "Measure from the high point of your shoulder seam near the collar, straight down the front to your desired hemline.",
  },
];

export default function SizeGuidePage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <PageTitle
        title="Size & Measurement Guide"
        crumbs={[{ label: "Home", href: "/" }, { label: "Size Guide" }]}
      >
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
          Our jackets and kimonos feature a relaxed, versatile unisex silhouette. Find your perfect fit by matching your body chest measurement to the &ldquo;To Fit Chest&rdquo; column, or submit custom measurements at checkout.
        </p>
      </PageTitle>

      <section className="py-12 md:py-20 max-w-[1320px] mx-auto px-4 lg:px-[15px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[30px]">

          {/* Main Tables (8 cols) */}
          <div className="lg:col-span-8 space-y-10">

            {/* Size Charts */}
            <div className="bg-surface p-6 sm:p-8 rounded-xl border border-line space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-medium text-ink">
                    Size Chart (Indian Sizes)
                  </h2>
                  <p className="text-sm text-ink-secondary mt-1">
                    &quot;To Fit Chest&quot; is your body measurement; the other columns are the finished garment dimensions.
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 px-3 py-1 bg-surface-muted text-ink text-xs font-medium rounded-full">
                  <Scissors className="w-3.5 h-3.5" />
                  <span>Custom Sizing Available</span>
                </span>
              </div>

              <MeasurementsTable rows={STANDARD_JACKET.rows} caption="Embroidered Jackets (Suzani, Nehru & Boho)" fit={STANDARD_JACKET.fit} />
              <MeasurementsTable rows={STANDARD_LONG_KIMONO.rows} caption="Long Kimonos (Open Front, Relaxed Fit)" fit={STANDARD_LONG_KIMONO.fit} />
              <MeasurementsTable rows={STANDARD_VEST.rows} caption="Vests & Waistcoats (Sleeveless)" fit={STANDARD_VEST.fit} />
              <p className="text-xs leading-relaxed text-ink-secondary">
                {STANDARD_NOTE} Each product page shows the measurements for that specific piece under &quot;Size Guide&quot;.
              </p>
            </div>

            {/* Unisex Fit Guidance */}
            <div className="bg-surface p-6 sm:p-8 rounded-xl border border-line space-y-4">
              <h3 className="text-xl font-medium text-ink">
                Unisex Sizing — How It Works
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-ink-secondary">
                <div className="p-4 rounded-lg bg-surface-muted space-y-1">
                  <p className="font-semibold text-ink">For Men</p>
                  <p className="leading-relaxed">
                    Fits true to standard Indian jacket sizes. If you prefer a slim, structured fit, consider ordering one size down.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-surface-muted space-y-1">
                  <p className="font-semibold text-ink">For Women</p>
                  <p className="leading-relaxed">
                    Features a modern, relaxed drape. Order your regular size for an easy, slightly oversized look, or size down for a tailored profile.
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="font-semibold text-ink text-sm">Between Two Sizes?</p>
                <p className="text-sm text-ink-secondary leading-relaxed mt-1">
                  If your measurement falls between two sizes, choose the larger size for a comfortable, relaxed fit or the smaller size for a closer, tailored look. When in doubt, compare with a jacket you already own.
                </p>
              </div>
            </div>

            {/* How to Measure */}
            <div className="bg-surface p-6 sm:p-8 rounded-xl border border-line space-y-6">
              <div>
                <h3 className="text-2xl font-medium text-ink">
                  How to Take Accurate Measurements
                </h3>
                <p className="text-sm text-ink-secondary mt-1">
                  Measure over a light shirt and keep the tape snug but not tight. It helps to have someone assist you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-ink-secondary leading-relaxed">
                {HOW_TO_MEASURE.map((m) => (
                  <div key={m.step} className="p-5 bg-surface-muted rounded-xl space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary text-xs font-semibold shrink-0">
                        {m.step}
                      </span>
                      <strong className="text-ink font-medium text-base">{m.title}</strong>
                    </div>
                    <p className="pl-8">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">

            {/* Custom Sizing Card */}
            <div className="bg-inverse text-on-primary p-8 rounded-xl space-y-4">
              <div className="flex items-center gap-2 text-highlight text-xs uppercase tracking-widest font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Free Custom Sizing</span>
              </div>
              <h4 className="text-2xl font-medium text-on-primary">
                Custom Tailored Fit
              </h4>
              <p className="text-sm text-on-inverse-muted leading-relaxed">
                Need extra sleeve length, broader shoulders, or custom dimensions? Enter your exact chest, shoulder, sleeve and length in the order notes during checkout. Our master tailors will customize your pattern at no extra cost.
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/919252129396?text=Hello%20Saffron%20Vastra,%20I%20have%20a%20question%20regarding%20sizing."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 px-6 bg-surface text-ink text-xs uppercase tracking-[0.08em] font-semibold hover:bg-primary-hover hover:text-on-primary transition-colors rounded-full"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Fit Consultation</span>
                </a>
              </div>
            </div>

            {/* Fit Guarantee Card */}
            <div className="bg-surface-muted p-6 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-ink text-sm font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>7-Day Fit Guarantee</span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                If your finished made-to-order garment requires minor adjustments upon arrival, we offer one round of free alterations with free doorstep pickup across India.
              </p>
              <Link
                href="/policies/returns"
                className="text-sm font-medium text-ink hover:text-primary-hover underline underline-offset-4 block pt-1"
              >
                Read Alterations Policy &rarr;
              </Link>
            </div>

            {/* Quick Reference */}
            <div className="bg-surface p-6 rounded-xl border border-line space-y-3">
              <p className="text-sm font-semibold text-ink">Quick Reference</p>
              <div className="text-xs text-ink-secondary space-y-2">
                <div className="flex justify-between py-1 border-b border-line">
                  <span>Sizes available</span>
                  <span className="font-medium text-ink">S – XXL, Free Size</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line">
                  <span>Indian sizes</span>
                  <span className="font-medium text-ink">36, 38, 40, 42, 44</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line">
                  <span>Fit type</span>
                  <span className="font-medium text-ink">Relaxed / Unisex</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Tolerance</span>
                  <span className="font-medium text-ink">&plusmn; 0.5&quot; (1.3 cm)</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
