import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const resourceSections = [
  {
    id: "volumetric-calculator",
    title: "Volumetric Calculator",
    description:
      "Use this section to calculate volumetric weight based on package dimensions.",
  },
  {
    id: "world-time",
    title: "World Time",
    description:
      "Use this section to show time differences across key shipping regions and countries.",
  },
  {
    id: "document-download",
    title: "Document Download",
    description:
      "Use this section to let customers download forms, invoices, shipping labels, or declarations.",
  },
  {
    id: "currency-calculator",
    title: "Currency Calculator",
    description:
      "Use this section to estimate converted currency values for international shipping charges.",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#f7fbff] text-slate-900">
      <Navbar />

      <section className="border-b border-slate-200 bg-[linear-gradient(120deg,#1d57d7_0%,#2563eb_45%,#4f46e5_80%,#f59e0b_120%)] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            Utility Tools & Downloads
          </div>
          <h1 className="mt-5 text-5xl font-extrabold tracking-tight md:text-6xl">
            Resources
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">
            Explore logistics utility tools and downloadable resources in one
            place.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-[280px_1fr]">
        {/* Left sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.06)]">
            <h2 className="mb-4 text-lg font-bold text-slate-900">
              Resource Sections
            </h2>

            <nav className="space-y-2">
              {resourceSections.map((section) => (
                <Link
                  key={section.id}
                  href={`/resources#${section.id}`}
                  className="block rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#1d57d7]"
                >
                  {section.title}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right content */}
        <div className="space-y-8">
          {resourceSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
            >
              <div className="border-b border-slate-100 pb-5">
                <div className="inline-flex rounded-full bg-gradient-to-r from-blue-50 to-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#1d57d7]">
                  Resource
                </div>

                <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
                  {section.title}
                </h3>

                <p className="mt-2 text-base text-slate-500">
                  {section.description}
                </p>
              </div>

              <div className="mt-6 rounded-[24px] border border-dashed border-slate-200 bg-[#fbfdff] p-6 text-slate-500">
                Content for <span className="font-semibold text-slate-800">{section.title}</span> will go here.
              </div>
            </section>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}