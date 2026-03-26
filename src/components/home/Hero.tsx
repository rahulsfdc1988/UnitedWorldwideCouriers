import Image from "next/image";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import Card from "../ui/Card";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,#1d57d7_0%,#2563eb_40%,#4f46e5_72%,#f59e0b_120%)] text-white">
      {/* ambient glow */}
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
      <div className="absolute right-10 top-10 h-80 w-80 rounded-full bg-fuchsia-300/20 blur-3xl" />
      <div className="absolute right-[24%] bottom-[8%] h-72 w-72 rounded-full bg-orange-300/20 blur-3xl" />

      {/* right-side visual zone only */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] lg:block">
        <div className="absolute inset-0 bg-gradient-to-l from-white/12 via-white/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-white/8" />

        <div className="absolute inset-0 animate-[heroFloat_8s_ease-in-out_infinite] opacity-70">
          <Image
            src="/bcg.png"
            alt="Global shipping network"
            fill
            priority
            className="object-contain object-right-bottom"
          />
        </div>
      </div>

      {/* readability layer */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1d57d7]/92 via-[#2563eb]/70 to-transparent" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        {/* Left side */}
        <div className="relative z-10 max-w-2xl">
          <Badge>India to USA Shipping Made Easy</Badge>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Delivering More Than Parcels
            <span className="block bg-gradient-to-r from-[#ffd34d] to-[#f59e0b] bg-clip-text text-transparent">
              — We Deliver Trust.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-xl leading-9 text-blue-50 md:text-2xl">
            Fast, secure logistics with live tracking, pickup booking,
            customs-ready movement, and dependable delivery support.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/register" variant="secondary">
              Book a Shipment
            </Button>
            <Button href="/tracking" variant="outline">
              Track Shipment
            </Button>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["220+", "Countries"],
              ["24/7", "Tracking"],
              ["99%", "Safe Handling"],
              ["10k+", "Shipments"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/15 bg-white/12 p-4 text-center backdrop-blur"
              >
                <div className="text-3xl font-extrabold">{value}</div>
                <div className="mt-1 text-sm text-white/80">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - quote card as foreground */}
        <div className="relative z-20">
          {/* optional soft glow under card */}
          <div className="absolute -bottom-8 left-8 right-8 h-24 rounded-full bg-[#1d57d7]/25 blur-3xl" />

          <Card>
            <h3 className="text-3xl font-extrabold text-slate-900">
              Quick Quote
            </h3>
            <p className="mt-2 text-base text-slate-500">
              Tell us a few details and get started.
            </p>

            <form className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="h-14 w-full rounded-2xl border border-blue-200 bg-white px-5 text-base text-slate-900 outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
              />

              <input
                type="email"
                placeholder="Email"
                className="h-14 w-full rounded-2xl border border-blue-200 bg-white px-5 text-base text-slate-900 outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
              />

              <input
                type="text"
                placeholder="Phone"
                className="h-14 w-full rounded-2xl border border-blue-200 bg-white px-5 text-base text-slate-900 outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Weight"
                  className="h-14 w-full rounded-2xl border border-blue-200 bg-white px-5 text-base text-slate-900 outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                />

                <input
                  type="text"
                  placeholder="Destination"
                  className="h-14 w-full rounded-2xl border border-blue-200 bg-white px-5 text-base text-slate-900 outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button className="h-14 w-full rounded-2xl bg-gradient-to-r from-[#1d57d7] via-[#2563eb] to-[#f59e0b] text-lg font-bold text-white shadow-[0_12px_30px_rgba(37,99,235,0.3)] transition hover:scale-[1.02]">
                Get Quote
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                Express Delivery
              </span>
              <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                Air Cargo
              </span>
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                Live Updates
              </span>
            </div>
          </Card>
        </div>
      </div>

      <div className="border-t border-white/15 bg-white/10 py-4 backdrop-blur">
        <div className="animate-[marquee_22s_linear_infinite] whitespace-nowrap text-lg font-semibold text-white/95">
          <span className="mx-8">✈️ Air Freight Solutions</span>
          <span className="mx-8">🚚 Last Mile Delivery</span>
          <span className="mx-8">📦 Secure Packaging</span>
          <span className="mx-8">🌍 International Shipping</span>
          <span className="mx-8">🛃 Customs Support</span>
          <span className="mx-8">📍 Real-Time Tracking</span>
          <span className="mx-8">✈️ Air Freight Solutions</span>
          <span className="mx-8">🚚 Last Mile Delivery</span>
        </div>
      </div>
    </section>
  );
}