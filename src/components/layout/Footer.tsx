export default function Footer() {
  return (
    <footer className="bg-[#0f172a] py-14 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
        <div>
          <div className="text-3xl font-extrabold">
            <span className="text-white">United</span>
            <span className="text-[#f59e0b]">Couriers</span>
          </div>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Modern logistics from India to the US with shipment visibility,
            fast booking, and reliable delivery support.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xl font-bold text-white">Company</h4>
          <ul className="space-y-3 text-lg">
            <li>About Us</li>
            <li>Services</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xl font-bold text-white">Support</h4>
          <ul className="space-y-3 text-lg">
            <li>Track Shipment</li>
            <li>Help Center</li>
            <li>Terms</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xl font-bold text-white">Contact</h4>
          <ul className="space-y-3 text-lg">
            <li>Email: support@unitedcouriers.com</li>
            <li>Phone: +1 000 000 0000</li>
            <li>India to USA Logistics</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}