import Section from "../layout/Section";

export default function TrackingCTA() {
  return (
    <Section className="overflow-hidden bg-gradient-to-r from-[#1d57d7] to-[#5b21b6] text-white">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />

      <div className="relative text-center">
        <h2 className="text-5xl font-extrabold tracking-tight">
          Track Your Shipment Anytime
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-xl leading-9 text-blue-100">
          Enter your tracking number to get instant real-time updates across pickup, movement, customs, and delivery milestones.
        </p>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4 rounded-[2rem] bg-white/10 p-4 backdrop-blur md:flex-row">
          <input
            type="text"
            placeholder="Enter Tracking Number"
            className="h-16 flex-1 rounded-2xl border border-white/20 bg-white px-5 text-lg text-slate-900 outline-none"
          />
          <button className="h-16 rounded-2xl bg-gradient-to-r from-[#ffd34d] to-[#f59e0b] px-8 text-lg font-bold text-slate-900 shadow-lg transition hover:scale-[1.03]">
            Track Now
          </button>
        </div>
      </div>
    </Section>
  );
}