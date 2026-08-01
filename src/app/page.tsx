import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/lib/products";

const highlights = [
  {
    title: "Inspected before listing",
    body: "Every machine gets a 120-point mechanical and hydraulic inspection with a written report.",
  },
  {
    title: "Transparent hour meters",
    body: "Service history and verified hours are published on each listing — no surprises on delivery.",
  },
  {
    title: "Nationwide logistics",
    body: "Low-loader and flat-rack transport arranged from any of our twelve regional yards.",
  },
];

export default function HomePage() {
  const featured = products.filter((product) => product.condition === "New").slice(0, 3);

  return (
    <div>
      <section className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 md:grid-cols-[3fr_2fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
              Heavy equipment marketplace
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Buy jobsite-ready machinery without the guesswork.
            </h1>
            <p className="mt-4 max-w-xl text-slate-300">
              Excavators, loaders, cranes, CNC machines, generators and
              forklifts — inspected, documented and priced up front.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/catalog"
                className="rounded-md bg-amber-500 px-5 py-3 font-semibold text-slate-900 hover:bg-amber-400"
              >
                Browse the catalog
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-slate-600 px-5 py-3 font-semibold hover:border-white"
              >
                Talk to a specialist
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 text-center">
            {[
              ["1,200+", "machines sold"],
              ["12", "regional yards"],
              ["120-pt", "inspection"],
              ["48h", "average dispatch"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl bg-slate-800 p-5">
                <dt className="text-2xl font-black text-amber-400">{value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">Shop by category</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/catalog?category=${encodeURIComponent(category)}`}
              className="rounded-lg border border-slate-200 bg-white px-4 py-5 text-center text-sm font-semibold hover:border-slate-900"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured new machines</h2>
          <Link href="/catalog" className="text-sm font-semibold underline">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title}>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
