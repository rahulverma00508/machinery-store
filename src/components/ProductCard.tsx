import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      data-testid="product-card"
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-lg"
    >
      <div className="relative aspect-[400/260] w-full bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold">
          {product.condition}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
          {product.category}
        </p>
        <h3 className="font-semibold leading-snug group-hover:underline">
          {product.name}
        </h3>
        <p className="text-sm text-slate-600">{product.shortDescription}</p>
        <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-1 pt-3 text-xs text-slate-500">
          <div className="flex justify-between">
            <dt>Year</dt>
            <dd className="font-medium text-slate-700">{product.year}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Hours</dt>
            <dd className="font-medium text-slate-700">
              {product.hours.toLocaleString()}
            </dd>
          </div>
        </dl>
        <p className="pt-2 text-lg font-bold">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
