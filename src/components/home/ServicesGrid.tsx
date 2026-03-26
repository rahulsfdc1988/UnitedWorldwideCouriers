import Section from "../layout/Section";
import Badge from "../ui/Badge";
import Card from "../ui/Card";

const services = [
  ["✈️", "Air Freight", "Fast international movement for urgent shipments."],
  ["🚚", "Ground Delivery", "Reliable pickup and last-mile delivery workflows."],
  ["📦", "Parcel Handling", "Secure packaging and shipment preparation support."],
  ["🌍", "Worldwide Reach", "Cross-border support for multiple destinations."],
  ["🛃", "Customs Support", "Smooth document and customs readiness."],
  ["📍", "Live Tracking", "Visibility across pickup, movement, and delivery."],
];

export default function ServicesGrid() {
  return (
    <Section className="bg-[#f6f9ff]">
      <div className="text-center">
        <Badge>Why Customers Choose Us</Badge>
        <h2 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900">
          Smart Shipping Experience
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-xl leading-9 text-slate-500">
          Built for fast logistics, clean visibility, international parcel movement, and reliable support.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {services.map(([icon, title, desc]) => (
          <Card key={title}>
            <div className="mb-4 text-5xl">{icon}</div>
            <h3 className="text-3xl font-bold text-[#1d57d7]">{title}</h3>
            <p className="mt-4 text-lg leading-8 text-slate-600">{desc}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}