"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ServicesMegaMenu from "./ServicesMegaMenu";
import OfficesMegaMenu from "./OfficesMegaMenu";
import ResourceMegaMenu from "./ResourceMegaMenu";

export default function Navbar() {
  const [showServices, setShowServices] = useState(false);
  const [showOffices, setShowOffices] = useState(false);
  const [showResources, setShowResources] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/92 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#1d57d7] via-[#4f46e5] to-[#f59e0b]" />

      <div className="mx-auto grid h-[94px] max-w-7xl grid-cols-[220px_1fr_260px] items-center gap-6 px-6">
        <Link
          href="/"
          className="flex h-[72px] items-center rounded-[22px] border border-slate-100 bg-gradient-to-br from-white to-[#f8fbff] px-4 shadow-[0_12px_24px_rgba(37,99,235,0.06)] transition hover:shadow-[0_16px_30px_rgba(37,99,235,0.10)]"
        >
          <div className="relative h-full w-full">
            <Image
              src="/logo.png"
              alt="United Worldwide Couriers"
              fill
              priority
              className="object-contain object-left"
            />
          </div>
        </Link>

        <nav className="hidden h-full items-center justify-center gap-8 lg:flex">
          <Link
            href="/"
            className="inline-flex h-[44px] items-center text-[17px] font-semibold text-slate-700 transition hover:text-[#1d57d7]"
          >
            Home
          </Link>

          <div
            className="relative flex h-[44px] items-center"
            onMouseEnter={() => setShowServices(true)}
            onMouseLeave={() => setShowServices(false)}
          >
            <button
              type="button"
              className="inline-flex h-[44px] items-center gap-1 text-[17px] font-semibold text-slate-700 transition hover:text-[#1d57d7]"
            >
              Services
              <span className="text-[10px] leading-none">▼</span>
            </button>

            {showServices && (
              <div className="absolute left-1/2 top-[44px] z-50 -translate-x-1/2 pt-2">
                <ServicesMegaMenu />
              </div>
            )}
          </div>

          <div
            className="relative flex h-[44px] items-center"
            onMouseEnter={() => setShowResources(true)}
            onMouseLeave={() => setShowResources(false)}
          >
            <button
              type="button"
              className="inline-flex h-[44px] items-center gap-1 text-[17px] font-semibold text-slate-700 transition hover:text-[#1d57d7]"
            >
              Resource
              <span className="text-[10px] leading-none">▼</span>
            </button>

            {showResources && (
              <div className="absolute left-1/2 top-[44px] z-50 -translate-x-1/2 pt-2">
                <ResourceMegaMenu />
              </div>
            )}
          </div>

          <div
            className="relative flex h-[44px] items-center"
            onMouseEnter={() => setShowOffices(true)}
            onMouseLeave={() => setShowOffices(false)}
          >
            <button
              type="button"
              className="inline-flex h-[44px] items-center gap-1 text-[17px] font-semibold text-slate-700 transition hover:text-[#1d57d7]"
            >
              Offices
              <span className="text-[10px] leading-none">▼</span>
            </button>

            {showOffices && (
              <div className="absolute left-1/2 top-[44px] z-50 -translate-x-1/2 pt-2">
                <OfficesMegaMenu />
              </div>
            )}
          </div>

          <Link
            href="/tracking"
            className="inline-flex h-[44px] items-center text-[17px] font-semibold text-slate-700 transition hover:text-[#1d57d7]"
          >
            Tracking
          </Link>

          <Link
            href="/contact"
            className="inline-flex h-[44px] items-center text-[17px] font-semibold text-slate-700 transition hover:text-[#1d57d7]"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center justify-end gap-3 whitespace-nowrap">
          <Link
            href="/login"
            className="hidden whitespace-nowrap rounded-2xl border border-[#d6e4ff] bg-white px-5 py-3 text-sm font-semibold text-[#1d57d7] shadow-sm transition hover:border-[#1d57d7] hover:bg-blue-50 md:inline-flex"
          >
            Log In
          </Link>

          <Link
            href="/register"
            className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#1d57d7_0%,#2563eb_55%,#f59e0b_100%)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(37,99,235,0.24)] transition duration-200 hover:scale-[1.02] hover:shadow-[0_18px_40px_rgba(37,99,235,0.30)]"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}