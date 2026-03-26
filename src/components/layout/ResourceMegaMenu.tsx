import Link from "next/link";

const resourceLinks = [
  { name: "Volumetric Calculator", href: "/resources#volumetric-calculator" },
  { name: "World Time", href: "/resources#world-time" },
  { name: "Document Download", href: "/resources#document-download" },
  { name: "Currency Calculator", href: "/resources#currency-calculator" },
];

export default function ResourceMegaMenu() {
  return (
    <div className="w-[320px] rounded-[24px] border border-white/70 bg-white/95 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-xl">
      <div className="mb-3 px-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
      </div>
      <div className="space-y-2">
        {resourceLinks.map((item) => (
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