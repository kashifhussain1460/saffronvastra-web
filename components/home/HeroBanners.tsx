import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Truck, Scissors } from "lucide-react";

const ATELIER_PILLARS = [
  {
    icon: Sparkles,
    label: "Expressive Needlework",
    detail: "Distinctive Suzani Stitchwork",
  },
  {
    icon: Scissors,
    label: "Made-to-Order Sizing",
    detail: "Tailored to your measurements",
  },
  {
    icon: Truck,
    label: "Direct Workshop Dispatch",
    detail: "Doorstep delivery with live tracking",
  },
  {
    icon: ShieldCheck,
    label: "Authentic Craftsmanship",
    detail: "Zero synthetic prints or shortcuts",
  },
];

export default function HeroBanners() {
  return (
    <section aria-label="Hero Editorial Banner" className="relative bg-[#1A1817] text-white overflow-hidden">

      {/* Background Hero Photography */}
      <div className="relative min-h-[580px] sm:min-h-[640px] lg:min-h-[720px] flex items-center">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Product photo of the Brown Woven Embroidered Jacket, mirrored so the model sits on the right, clear of the
              headline. The share image in lib/seo.ts is the same photo unmirrored. */}
          <Image
            src="/images/hero/brown-woven-jacket-hero.jpg"
            alt="Brown woven jacket with pink and peach hand embroidery by Saffron Vastra"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[80%_10%] filter brightness-[0.85]"
          />

          {/* Multi-stage Luxury Vignette Gradients */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#141211] via-[#141211]/50 to-[#141211]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#141211]/90 via-[#141211]/50 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Editorial Content */}
        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl lg:max-w-3xl">

            {/* Atelier Crest Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/40 text-accent-cream text-xs uppercase tracking-[0.22em] font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span>Suzani Needlework</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-heading font-serif text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-normal leading-[1.1] tracking-tight text-white">
              The Art of Suzani. <br />
              <span className="italic font-light text-[#F6DFC1]">
                Reimagined for Today.
              </span>
            </h1>

            {/* Brand Supporting Narrative */}
            <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed font-sans max-w-2xl font-light">
              Discover our curated collection of Suzani embroidered jackets and kimonos, where expressive traditional needlework meets contemporary style.
            </p>

            {/* Clear Call to Action Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/collections?category=suzani-jackets"
                className="inline-flex items-center justify-center gap-2.5 h-12 sm:h-14 px-8 rounded-full bg-primary text-on-primary text-sm sm:text-base font-semibold tracking-wide uppercase shadow-[0_4px_20px_rgba(217,119,36,0.35)] hover:bg-primary-hover hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Explore Suzani Jackets</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/collections?category=suzani-kimonos"
                className="inline-flex items-center justify-center gap-2.5 h-12 sm:h-14 px-8 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white text-sm sm:text-base font-semibold tracking-wide uppercase hover:bg-white/20 hover:border-white/50 active:scale-[0.98] transition-all"
              >
                <span>Discover Suzani Kimonos</span>
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Atelier Trust Ribbon */}
      <div className="relative z-10 border-t border-white/10 bg-[#141211]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {ATELIER_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div key={idx} className="flex items-center gap-3 py-1">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 shrink-0 grid place-items-center text-primary">
                    <Icon className="w-5 h-5 stroke-[1.75]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold tracking-wide text-white truncate">
                      {pillar.label}
                    </p>
                    <p className="text-[11px] sm:text-xs text-white/60 truncate">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
