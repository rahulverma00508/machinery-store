"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export default function CartView() {
  const { entries, subtotal, setQuantity, remove } = useCart();
  const delivery = entries.length === 0 ? 0 : 2500 * entries.length;

  if (entries.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-black">Your cart is empty</h1>
        <p className="mt-3 text-slate-600">
          Browse the catalog and add machines to request a quote.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-block rounded-md bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
        >
          Browse catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-black">Your cart</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-4">
          {entries.map(({ product, quantity }) => (
            <li
              key={product.slug}
              data-testid="cart-line"
              className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <Link
                  href={`/product/${product.slug}`}
                  className="font-semibold hover:underline"
                >
                  {product.name}
                </Link>
                <p className="text-sm text-slate-500">
                  {product.condition} · {product.location}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm">
                    Qty
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(event) =>
                        setQuantity(product.slug, Number(event.target.value) || 1)
                      }
                      className="w-20 rounded-md border border-slate-300 px-2 py-1.5"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => remove(product.slug)}
                    className="text-sm font-semibold text-red-600 underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-bold">{formatPrice(product.price * quantity)}</p>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600">Subtotal</dt>
              <dd data-testid="cart-subtotal" className="font-semibold">
                {formatPrice(subtotal)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Estimated delivery</dt>
              <dd className="font-semibold">{formatPrice(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
              <dt className="font-semibold">Total</dt>
              <dd data-testid="cart-total" className="font-black">
                {formatPrice(subtotal + delivery)}
              </dd>
            </div>
          </dl>
          <Link
            href="/checkout"
            data-testid="checkout-link"
            className="mt-6 block rounded-md bg-amber-500 px-6 py-3 text-center font-semibold text-slate-900 hover:bg-amber-400"
          >
            Proceed to checkout
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            Checkout is simulated — no payment is taken.
          </p>
        </aside>
      </div>
    </div>
  );
}
