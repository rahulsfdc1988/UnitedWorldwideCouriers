import Section from "../layout/Section";
import Badge from "../ui/Badge";

export default function FeatureShowcase() {
  return (
    <Section className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Badge>Global Logistics Network</Badge>
          <h2 className="mt-6 text-5xl font-extrabold leading-tight">
            Moving Parcels by
            <span className="block bg-gradient-to-r from-[#ffd34d] to-[#f59e0b] bg-clip-text text-transparent">
              Air, Ground & Express
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-300">
            Whether it is urgent documents, business cargo, or personal packages, we combine modern shipping workflows with live logistics visibility.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Air Cargo", "Ground Delivery", "Parcel Handling", "Worldwide Reach"].map((item) => (
              <div key={item} className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <div className="text-4xl">
                  {item === "Air Cargo" && "✈️"}
                  {item === "Ground Delivery" && "🚚"}
                  {item === "Parcel Handling" && "📦"}
                  {item === "Worldwide Reach" && "🌍"}
                </div>
                <div className="mt-3 text-2xl font-bold">{item}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
   
          <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 text-slate-900 shadow-2xl">
            <div className="text-sm font-semibold text-slate-500">Active Shipments</div>
            <div className="mt-1 text-3xl font-extrabold text-[#1d57d7]">1,284</div>
          </div>
          <div className="absolute -right-6 top-6 rounded-2xl bg-[#ffd34d] p-5 text-slate-900 shadow-2xl">
            <div className="text-sm font-semibold">Fast Lane</div>
            <div className="mt-1 text-2xl font-extrabold">Air Express</div>
          </div>
        </div>
      </div>
    </Section>
  );
}