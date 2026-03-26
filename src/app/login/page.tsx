import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#f8fbff_0%,_#eef4ff_42%,_#e7efff_100%)]">
      <section className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* Left side */}
        <div className="relative hidden overflow-hidden lg:flex">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#6d4df2_0%,#7c3aed_30%,#5b5ff6_70%,#2563eb_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.16),_transparent_26%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.10),_transparent_24%)]" />

          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-14 text-center text-white">
            <div className="rounded-[28px] bg-white/12 p-6 backdrop-blur">
              <Image
                src="/logo.png"
                alt="United Worldwide Couriers"
                width={140}
                height={140}
                className="mx-auto object-contain"
                priority
              />
            </div>

            <h1 className="mt-8 text-5xl font-extrabold tracking-tight">
              United Worldwide Couriers
            </h1>

            <p className="mt-5 text-2xl font-medium text-white/90">
              Smart | Reliable | Global
            </p>

            <div className="mt-8 h-px w-32 bg-white/40" />

            <p className="mt-8 max-w-xl text-xl leading-9 text-white/85">
              Delivering excellence and trust across global boundaries with
              precision and care.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-4 text-left text-lg text-white/95">
              <div>✓ Global Shipping</div>
              <div>✓ Real-time Tracking</div>
              <div>✓ Secure Handling</div>
              <div>✓ 24/7 Support</div>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-[560px] rounded-[32px] border border-white/80 bg-white/85 p-8 shadow-[0_24px_60px_rgba(30,64,175,0.12)] backdrop-blur sm:p-10">
            <div className="mb-8 text-center">
              <div className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#1d57d7]">
                Login
              </div>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#25315f] sm:text-5xl">
                Welcome Back
              </h2>

              <p className="mt-3 text-lg text-slate-500">
                Sign in to your dashboard
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Username / Email
                </label>
                <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <span className="mr-3 text-slate-400">👤</span>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    className="w-full bg-transparent text-base outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <span className="mr-3 text-slate-400">🔒</span>
                  <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-base outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-500">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 accent-[#6d4df2]" />
                  Remember me
                </label>

                <Link href="#" className="font-semibold text-[#7c3aed] hover:underline">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="h-14 w-full rounded-2xl bg-gradient-to-r from-[#7c3aed] via-[#6d4df2] to-[#5b5ff6] text-lg font-semibold text-white shadow-[0_16px_32px_rgba(109,77,242,0.24)] transition hover:scale-[1.01]"
              >
                Login
              </button>
            </form>

            <div className="mt-8 border-t border-slate-100 pt-6 text-center">
              <p className="text-sm text-slate-500">
                New here?{" "}
                <Link href="/register" className="font-bold text-[#1d57d7] hover:underline">
                  Create Account
                </Link>
              </p>

              <p className="mt-6 text-xs text-slate-400">
                © 2026 United Worldwide Couriers. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}