"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function AddToCartButton({ slug }: { slug: string }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 text-sm">
        Qty
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(event) =>
            setQuantity(Math.max(1, Number(event.target.value) || 1))
          }
          className="w-20 rounded-md border border-slate-300 px-3 py-2"
        />
      </label>
      <button
        type="button"
        data-testid="add-to-cart"
        onClick={() => {
          add(slug, quantity);
          setAdded(true);
        }}
        className="rounded-md bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
      >
        Add to cart
      </button>
      {added && (
        <Link href="/cart" className="text-sm font-semibold underline">
          Added — view cart
        </Link>
      )}
    </div>
  );
}
