import Link from "next/link";

const officeLinks = [
  { name: "India", href: "/offices#india" },
  { name: "United States", href: "/offices#united-states" },
  { name: "Europe", href: "/offices#europe" },
  { name: "United Kingdom", href: "/offices#united-kingdom" },
  { name: "Others", href: "/offices#others" },
];

export default function OfficesMegaMenu() {
  return (
    <div className="w-[300px] rounded-[24px] border border-white/70 bg-white/95 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-xl">
      <div className="mb-3 px-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
      </div>

      <div className="space-y-2">
        {officeLinks.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="block rounded-2xl px-4 py-3 text-base font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#1d57d7]"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}