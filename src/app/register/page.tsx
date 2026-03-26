import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eef4ff]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.22),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.18),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(251,191,36,0.18),_transparent_24%),linear-gradient(180deg,_#f7fbff_0%,_#eef4ff_45%,_#e8f0ff_100%)]" />

      <div className="absolute -left-24 top-20 h-72 w-72 animate-pulse rounded-full bg-blue-300/30 blur-3xl" />
      <div className="absolute right-0 top-10 h-80 w-80 animate-pulse rounded-full bg-violet-300/25 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-pulse rounded-full bg-amber-200/30 blur-3xl" />

      <div className="absolute -top-16 left-0 h-64 w-full rotate-[-4deg] rounded-[100%] bg-white/40 blur-2xl" />
      <div className="absolute bottom-0 left-0 h-56 w-full rotate-[3deg] rounded-[100%] bg-blue-100/40 blur-2xl" />

      <div className="pointer-events-none absolute left-[8%] top-[18%] animate-bounce text-4xl opacity-70">
        ✈️
      </div>
      <div className="pointer-events-none absolute right-[12%] top-[24%] animate-bounce text-5xl opacity-70 [animation-delay:0.5s]">
        📦
      </div>
      <div className="pointer-events-none absolute left-[8%] bottom-[18%] animate-bounce text-4xl opacity-70 [animation-delay:0.9s]">
        🚚
      </div>
      <div className="pointer-events-none absolute right-[12%] bottom-[24%] animate-bounce text-4xl opacity-70 [animation-delay:1.2s]">
        🌍
      </div>

      <div className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="text-3xl font-extrabold tracking-tight">
          <span className="text-[#1d57d7]">United</span>
          <span className="text-[#f59e0b]">Couriers</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-full border border-[#cfe0ff] bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#1d57d7] shadow-sm backdrop-blur transition hover:bg-white"
          >
            Home
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-gradient-to-r from-[#1d57d7] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
          >
            Login
          </Link>
        </div>
      </div>

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl items-center px-6 pb-12 pt-4 md:px-10">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <div className="inline-flex rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-[#1d57d7] shadow-sm backdrop-blur">
              New Generation Shipping Experience
            </div>

            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-[#111827] md:text-7xl">
              Start Shipping
              <span className="block bg-gradient-to-r from-[#1d57d7] via-[#4f46e5] to-[#f59e0b] bg-clip-text text-transparent">
                Smarter & Faster
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 md:text-xl">
              Create your UnitedCouriers account to book shipments, manage
              pickups, track every movement in real time, and unlock a cleaner
              logistics experience built for modern users.
            </p>

            <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_15px_40px_rgba(29,87,215,0.08)] backdrop-blur">
                <div className="text-3xl">⚡</div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Faster Onboarding
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Create your account quickly and start booking in minutes.
                </p>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_15px_40px_rgba(29,87,215,0.08)] backdrop-blur">
                <div className="text-3xl">📍</div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Live Tracking
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Stay updated from pickup to customs to delivery milestones.
                </p>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_15px_40px_rgba(29,87,215,0.08)] backdrop-blur">
                <div className="text-3xl">🌍</div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Global Reach
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Built for India to USA and expanding international corridors.
                </p>
              </div>

              <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_15px_40px_rgba(29,87,215,0.08)] backdrop-blur">
                <div className="text-3xl">🛡️</div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  Trusted Handling
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Safer movement with visibility across the shipping lifecycle.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-blue-200/50 blur-2xl" />
            <div className="absolute -bottom-6 right-0 h-24 w-24 rounded-full bg-violet-200/50 blur-2xl" />

            <div className="relative rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[0_30px_80px_rgba(30,64,175,0.16)] backdrop-blur-xl sm:p-8">
              <div className="mb-6">
                <div className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                  Create Account
                </div>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Join UnitedCouriers
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  One account for booking, tracking, delivery updates, and shipment management.
                </p>
              </div>

              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-800">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter first name"
                      className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-800">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Enter last name"
                      className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter mobile number"
                    className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                  />
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Shipment alerts can be sent to this number via SMS or WhatsApp.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-800">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="Create password"
                        className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 pr-11 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-slate-500">
                        👁️
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-800">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="Confirm password"
                        className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 pr-11 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-base text-slate-500">
                        👁️
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Referral Code <span className="text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter referral code"
                    className="w-full rounded-2xl border border-[#dbe5f5] bg-white/90 px-4 py-3 text-sm outline-none transition focus:border-[#1d57d7] focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3">
                  <input type="checkbox" className="mt-1 h-4 w-4 accent-[#1d57d7]" />
                  <span className="text-xs leading-6 text-slate-600">
                    By creating an account, you agree to the{" "}
                    <span className="font-semibold text-[#1d57d7]">Terms of Service</span>{" "}
                    and{" "}
                    <span className="font-semibold text-[#1d57d7]">Privacy Policy</span>.
                  </span>
                </label>

                <button
                  type="submit"
                  className="h-14 w-full rounded-2xl bg-gradient-to-r from-[#1d57d7] via-[#2563eb] to-[#4f46e5] text-base font-bold text-white shadow-[0_16px_34px_rgba(37,99,235,0.28)] transition hover:scale-[1.01]"
                >
                  Create My Account
                </button>

                <p className="text-center text-sm text-slate-500">
                  Already have an account?{" "}
                  <Link href="/login" className="font-bold text-[#1d57d7] hover:underline">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}