"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
};

const emptyFields: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  postcode: "",
};

const labels: Record<keyof Fields, string> = {
  name: "Full name",
  company: "Company",
  email: "Email",
  phone: "Phone",
  address: "Delivery address",
  city: "City",
  postcode: "Postal code",
};

const optional: (keyof Fields)[] = ["company"];

export default function CheckoutView() {
  const { entries, subtotal, clear } = useCart();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const delivery = entries.length === 0 ? 0 : 2500 * entries.length;
  const total = subtotal + delivery;

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof Fields, string>> = {};
    (Object.keys(fields) as (keyof Fields)[]).forEach((key) => {
      if (optional.includes(key)) return;
      if (!fields[key].trim()) nextErrors[key] = "Required";
    });
    if (fields.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email)) {
      nextErrors.email = "Enter a valid email address";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setOrderRef(`IL-${Date.now().toString().slice(-8)}`);
    clear();
  };

  if (orderRef) {
    return (
      <div
        data-testid="order-confirmation"
        className="mx-auto max-w-2xl px-4 py-20 text-center"
      >
        <p className="text-5xl">✅</p>
        <h1 className="mt-4 text-3xl font-black">Order request received</h1>
        <p className="mt-3 text-slate-600">
          Reference <span data-testid="order-ref" className="font-mono font-semibold">{orderRef}</span>.
          A sales specialist will confirm availability, transport and final
          pricing by email within one business day.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          This is a demo storefront — no payment has been taken.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-block rounded-md bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
        >
          Back to catalog
        </Link>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-3xl font-black">Nothing to check out</h1>
        <p className="mt-3 text-slate-600">Add a machine to your cart first.</p>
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
      <h1 className="text-3xl font-black">Checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <form onSubmit={submit} noValidate className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold">Buyer &amp; delivery details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {(Object.keys(fields) as (keyof Fields)[]).map((key) => (
              <label
                key={key}
                className={`block text-sm font-medium ${key === "address" ? "sm:col-span-2" : ""}`}
              >
                {labels[key]}
                {optional.includes(key) && (
                  <span className="text-slate-400"> (optional)</span>
                )}
                <input
                  name={key}
                  data-testid={`field-${key}`}
                  value={fields[key]}
                  onChange={(event) =>
                    setFields((current) => ({ ...current, [key]: event.target.value }))
                  }
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                />
                {errors[key] && (
                  <span className="mt-1 block text-xs font-semibold text-red-600">
                    {errors[key]}
                  </span>
                )}
              </label>
            ))}
          </div>

          <button
            type="submit"
            data-testid="place-order"
            className="mt-6 w-full rounded-md bg-amber-500 px-6 py-3 font-semibold text-slate-900 hover:bg-amber-400"
          >
            Place order request
          </button>
          <p className="mt-3 text-xs text-slate-500">
            No card details are collected. Payment terms are agreed with your
            sales specialist after the machine is reserved.
          </p>
        </form>

        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {entries.map(({ product, quantity }) => (
              <li key={product.slug} className="flex justify-between gap-3">
                <span className="text-slate-600">
                  {product.name} × {quantity}
                </span>
                <span className="font-semibold">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600">Subtotal</dt>
              <dd className="font-semibold">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Estimated delivery</dt>
              <dd className="font-semibold">{formatPrice(delivery)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-black">{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
