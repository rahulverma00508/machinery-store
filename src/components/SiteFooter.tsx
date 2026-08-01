import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm sm:grid-cols-3">
        <div>
          <p className="font-bold">IronLine Machinery</p>
          <p className="mt-2 text-slate-600">
            Heavy equipment marketplace for contractors, fabricators and plant
            operators.
          </p>
        </div>
        <div>
          <p className="font-semibold">Browse</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <Link href="/catalog" className="hover:text-slate-900">
                All machines
              </Link>
            </li>
            <li>
              <Link href="/catalog?condition=New" className="hover:text-slate-900">
                New arrivals
              </Link>
            </li>
            <li>
              <Link href="/catalog?condition=Used" className="hover:text-slate-900">
                Used equipment
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Support</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <Link href="/contact" className="hover:text-slate-900">
                Talk to sales
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-slate-900">
                Inspection &amp; warranty
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-slate-100 px-4 py-4 text-center text-xs text-slate-500">
        Demo storefront. Prices and listings are illustrative; checkout is
        simulated and no payment is taken.
      </p>
    </footer>
  );
}
