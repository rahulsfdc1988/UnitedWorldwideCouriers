import Link from "next/link";

const serviceLinks = [
  { name: "Air Freight", href: "/services/air-freight" },
  { name: "Sea Freight", href: "/services/sea-freight" },
  { name: "Express Service", href: "/services/express-service" },
];

export default function ServicesMegaMenu() {
  return (
    <div className="w-[300px] rounded-[24px] border border-white/70 bg-white/95 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-xl">
      {serviceLinks.map((item, index) => (
        <Link
          key={item.name}
          href={item.href}
          className={`block px-7 py-4 text-[17px] font-semibold transition hover:bg-[#02456f] ${
            index !== serviceLinks.length - 1 ? "border-b border-white/10" : ""
          }`}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}