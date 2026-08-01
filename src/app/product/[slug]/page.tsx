import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import { formatPrice, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  return { title: product ? `${product.name} — IronLine Machinery` : "Machine not found" };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav className="text-sm text-slate-500">
        <Link href="/catalog" className="hover:text-slate-900">
          Catalog
        </Link>
        <span className="px-2">/</span>
        <Link
          href={`/catalog?category=${encodeURIComponent(product.category)}`}
          className="hover:text-slate-900"
        >
          {product.category}
        </Link>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[400/260] overflow-hidden rounded-xl border border-slate-200 bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
            {product.brand} · {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-black">{product.name}</h1>
          <p className="mt-3 text-slate-600">{product.description}</p>

          <p data-testid="product-price" className="mt-6 text-3xl font-black">
            {formatPrice(product.price)}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Ex-yard {product.location} · {product.inStock} available ·{" "}
            {product.condition}
          </p>

          <AddToCartButton slug={product.slug} />

          <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-2 border-t border-slate-200 pt-6 text-sm sm:grid-cols-2">
            <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
              <dt className="text-slate-500">Year</dt>
              <dd className="font-medium">{product.year}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-100 py-1.5">
              <dt className="text-slate-500">Hours</dt>
              <dd className="font-medium">{product.hours.toLocaleString()}</dd>
            </div>
            {Object.entries(product.specs).map(([key, value]) => (
              <div
                key={key}
                className="flex justify-between gap-4 border-b border-slate-100 py-1.5"
              >
                <dt className="text-slate-500">{key}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">Similar machines</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
