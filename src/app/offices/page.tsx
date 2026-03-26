import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const offices = [
  {
    id: "india",
    title: "India",
    subtitle: "Head office and India branch network",
    items: [
      {
        city: "New Delhi (Head Office)",
        address:
          "UNITED WORLDWIDE COURIERS PVT LTD BUILDING NO. 1, BYPASS ROAD, MAHIPALPUR NEW DELHI -110037",
        phone: "+91-11-46122222",
        mobile: "+91-9810349167, 981098488, 9810445501",
        fax: "+91-11-26161261 / 46122232",
        email: "uwc@vsnl.com",
        contactPerson: "",
      },
      {
        city: "Agra Branch",
        address:
          "SHOP No 01, BLOCK NO 13, CLOTH MARKET, SANJAY PALACE AGRA -282002, INDIA",
        phone: "+91 0562-4000845",
        mobile: "+91 9997361415",
        fax: "",
        email: "uocagra@yahoo.co.in",
        contactPerson: "Mr. VIJAY BAGHEL",
      },
      {
        city: "Bangalore Branch",
        address: "BANGLORE -560027 KARNATAKA INDIA",
        phone: "+91 99110 92854",
        mobile: "",
        fax: "",
        email: "gothwalramesh@yahoo.com",
        contactPerson: "Mr. RAMESH GOTHWAL",
      },
      {
        city: "Delhi Branch",
        address: "R-39, MAIN VIKAS MARG, SHAKARPUR DELHI-110092",
        phone: "011-22459800, 22509800",
        mobile: "+91 9873004009",
        fax: "011-22509800",
        email: "",
        contactPerson: "Mr. PARVEEN",
      },
      {
        city: "Gurgaon Branch",
        address:
          "SHANKAR CHOWK ROAD, NEAR INDIAN OVERSEAS BANK DUNDAHERA, GURUGRAM, 122016",
        phone: "0124-2439847, 2439877, 2397770, 2438177",
        mobile: "+91 98110 12907",
        fax: "",
        email: "uocpl@rediffmail.com, nitin@unitedcouriers.biz",
        contactPerson: "Mr. NITIN DARA",
      },
      {
        city: "Hyderabad Branch",
        address: "HYDERABAD TELANGANA 500016 INDIA",
        phone: "",
        mobile: "+91 99110 92854",
        fax: "",
        email: "gothwalramesh@yahoo.com",
        contactPerson: "Mr. RAMESH GOTHWAL",
      },
      {
        city: "Mumbai Branch",
        address:
          "FLAT No A 103, 1st FLOOR ALANKAR SOCIETY N.N.P., PLOT No 26, GOREGAON EAST, MUMBAI 400065",
        phone: "",
        mobile: "+91-9136199100",
        fax: "",
        email: "uwcmumbai@gmail.com",
        contactPerson: "Mr. RAHUL SHARMA",
      },
      {
        city: "Panipat Branch",
        address:
          "498 / 8 (Basement) OPP. NAWAL CINEMA Near KOTAK MAHINDRA BANK G. T. ROAD PANIPAT 132103",
        phone: "0180 4015408, 0180 - 4016408",
        mobile: "+91 92539 22390",
        fax: "",
        email: "unitedpnp@gmail.com",
        contactPerson: "Mr RAMESH SAINI",
      },
      {
        city: "Chennai Branch",
        address:
          "GEMINI PARSN COMMERCIAL COMPLEX B12, BASEMENT, KODAMBAKKAM HIGH ROAD, NEAR PARK HOTEL, NUNGAMBAKKAM, CHENNAI TAMIL NADU 600006 INDIA",
        phone: "+91 444 264 0112, 444 264 0006",
        mobile: "+91 9810098488",
        fax: "",
        email: "uwcchennai@unitedcouriers.biz",
        contactPerson: "Mr. MANOHAR VERMA",
      },
    ],
  },
  {
    id: "united-states",
    title: "United States",
    subtitle: "United States office locations",
    items: [
      {
        city: "New York",
        address: "218 WEST, 37TH STREET, 6TH FLOOR, NEW YORK-10018",
        phone: "001-646-674-1258",
        mobile: "",
        fax: "001-646-674-1261",
        email: "uwcnyc@aol.com",
        contactPerson: "Mr SANDEEP KAPUR",
      },
    ],
  },
  {
    id: "europe",
    title: "Europe",
    subtitle: "European office locations",
    items: [
      {
        city: "France",
        address: "14 AVENUE EDOUARD VAILLANT 93500 PANTIN",
        phone: "+33-1-56960902",
        mobile: "",
        fax: "+33-1-79728034",
        email: "customerservice@alliance-service.com",
        contactPerson: "Mr. Albane",
      },
      {
        city: "Germany",
        address: "GMBH AN DER LACHE 21, 65479, RAUNHEIM GERMANY",
        phone: "0049-6142-836-9938",
        mobile: "",
        fax: "0049-6142-409-470",
        email: "uwcfra@unitexworldwide.de",
        contactPerson: "MR GINNY/JASVEER SINGH",
      },
    ],
  },
  {
    id: "united-kingdom",
    title: "United Kingdom",
    subtitle: "United Kingdom office location",
    items: [
      {
        city: "UK",
        address: "Airhub 1425, 6 Poyle Trading Est. Poyle Road, Off Colndale Road, Colnbrook, Slough, SL3 0AA",
        phone: "01753762860",
        mobile: "",
        fax: "",
        email: "www.ubx.uk.com",
        contactPerson: "Mr Ravi Soni",
      },
    ],
  },
  {
    id: "others",
    title: "Others",
    subtitle: "Additional international office locations",
    items: [
      {
        city: "Hong Kong",
        address:
          "UNIT B01-02, 4/F, YEUNG YIU CHUN (NO.8) INDUSTRIAL BLDG, 20 WANG HOI ROAD, KOWLOON BAY, KOWLOON, HONG KONG",
        phone: "00 852 2580 0000",
        mobile: "",
        fax: "00 852 2580 5200",
        email: "gloria@dreamcoexpress.com, heather_hk@dreamcoexpress.com",
        contactPerson: "MS GLORIA / HEATHER",
      },
      {
        city: "Nepal",
        address:
          "KATHMANDU MUNICIPALITY WARD NO.31 AIRPORT ROADE, MINBHAWAN SANTI NAGAR KATHMANDU NEPAL",
        phone: "+977-1-4620441 / 4620143 / 4620458",
        mobile: "",
        fax: "",
        email: "linkageexp@gmail.com / nkhatiwada15@gmail.com",
        contactPerson: "MR NARENDRA KHATIWADA (Nirmal)",
      },
    ],
  },
];

export default function OfficesPage() {
  return (
    <main className="min-h-screen bg-[#f7fbff] text-slate-900">
      <Navbar />

      <section className="border-b border-slate-200 bg-[linear-gradient(120deg,#1d57d7_0%,#2563eb_45%,#4f46e5_80%,#f59e0b_120%)] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            Global Presence
          </div>
          <h1 className="mt-5 text-5xl font-extrabold tracking-tight md:text-6xl">
            Our Offices
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">
            Explore UnitedCouriers office locations and regional contact details
            across India, USA, Europe, UK, and other operating regions.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-[260px_1fr]">
        {/* Left sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_35px_rgba(15,23,42,0.06)]">
            <h2 className="mb-4 text-lg font-bold text-slate-900">
              Office Locations
            </h2>

            <nav className="space-y-2">
              {offices.map((office) => (
                <Link
                  key={office.id}
                  href={`/offices#${office.id}`}
                  className="block rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-[#1d57d7]"
                >
                  {office.title}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right content */}
        <div className="space-y-8">
          {offices.map((office) => (
            <section
              key={office.id}
              id={office.id}
              className="scroll-mt-28 rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="inline-flex rounded-full bg-gradient-to-r from-blue-50 to-orange-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#1d57d7]">
                    {office.title}
                  </div>
                  <h3 className="mt-3 text-3xl font-extrabold text-slate-900">
                    {office.title}
                  </h3>
                  <p className="mt-2 text-base text-slate-500">
                    {office.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {office.items.map((item) => (
                  <div
                    key={item.city}
                    className="rounded-[24px] border border-slate-100 bg-[#fbfdff] p-5 shadow-sm"
                  >
                    <h4 className="text-xl font-bold text-slate-900">
                      {item.city}
                    </h4>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.address}
                    </p>
                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                {item.phone && (
                  <p>
                    <span className="font-semibold text-slate-900">Phone:</span> {item.phone}
                  </p>
                )}

                {item.mobile && (
                  <p>
                    <span className="font-semibold text-slate-900">Mobile:</span> {item.mobile}
                  </p>
                )}

                {item.fax && (
                  <p>
                    <span className="font-semibold text-slate-900">Fax:</span> {item.fax}
                  </p>
                )}

                {item.email && (
                  <p>
                    <span className="font-semibold text-slate-900">Email:</span> {item.email}
                  </p>
                )}

                {item.contactPerson && (
                  <p>
                    <span className="font-semibold text-slate-900">Contact Person:</span> {item.contactPerson}
                  </p>
                )}
              </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}