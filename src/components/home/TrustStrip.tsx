"use client";

import { useMemo, useState } from "react";
import Section from "../layout/Section";
import Badge from "../ui/Badge";

export default function TrustStrip() {
  const [speed, setSpeed] = useState(22);

  const partners = useMemo(
    () => [
      "Aramex",
      "TNT",
      "USPS",
      "FedEx",
      "DHL",
      "UPS",
      "Blue Dart",
      "DTDC",
    ],
    []
  );

  const marqueeItems = [...partners, ...partners];

  return (
    <Section className="bg-[#f7faff]">
      <div className="overflow-hidden rounded-[32px] bg-white p-8 shadow-[0_16px_50px_rgba(29,87,215,0.08)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge>Our Partners</Badge>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900">
              Trusted by global shipping and delivery networks
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-500">Speed</span>

            <button
              type="button"
              onClick={() => setSpeed(28)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                speed === 28
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Slow
            </button>

            <button
              type="button"
              onClick={() => setSpeed(22)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                speed === 22
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Normal
            </button>

            <button
              type="button"
              onClick={() => setSpeed(16)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                speed === 16
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Fast
            </button>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-[24px] border border-slate-100 bg-[linear-gradient(120deg,#1d57d7_0%,#2563eb_45%,#4f46e5_80%,#f59e0b_120%)] py-6">
          {/* fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-[#1d57d7] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-[#f59e0b] to-transparent" />

          <div
            className="group flex w-max gap-14 px-8 text-white/95 [animation-play-state:running] hover:[animation-play-state:paused]"
            style={{
              animation: `trust-marquee ${speed}s linear infinite`,
            }}
          >
            {marqueeItems.map((name, index) => (
              <div
                key={`${name}-${index}`}
                className="flex min-w-[160px] items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-4 text-center text-2xl font-bold tracking-wide backdrop-blur transition hover:bg-white/20"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
 
      </div>
    </Section>
  );
}