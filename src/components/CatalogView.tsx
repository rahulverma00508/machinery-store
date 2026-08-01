"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import {
  brands,
  categories,
  products,
  type Category,
  type Condition,
} from "@/lib/products";

type SortKey = "relevance" | "price-asc" | "price-desc" | "year-desc";

function CatalogInner() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";
  const initialCondition = searchParams.get("condition") ?? "";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [condition, setCondition] = useState(initialCondition);
  const [brand, setBrand] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<SortKey>("relevance");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const priceCap = maxPrice ? Number(maxPrice) : null;

    const filtered = products.filter((product) => {
      if (category && product.category !== (category as Category)) return false;
      if (condition && product.condition !== (condition as Condition)) return false;
      if (brand && product.brand !== brand) return false;
      if (priceCap !== null && product.price > priceCap) return false;
      if (
        needle &&
        !`${product.name} ${product.brand} ${product.category} ${product.shortDescription}`
          .toLowerCase()
          .includes(needle)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "year-desc") sorted.sort((a, b) => b.year - a.year);
    return sorted;
  }, [query, category, condition, brand, maxPrice, sort]);

  const resetFilters = () => {
    setQuery("");
    setCategory("");
    setCondition("");
    setBrand("");
    setMaxPrice("");
    setSort("relevance");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-black">Machinery catalog</h1>
      <p className="mt-2 text-slate-600">
        {products.length} machines available across {categories.length} categories.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Filters</h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-slate-500 underline"
            >
              Reset
            </button>
          </div>

          <label className="mt-4 block text-sm font-medium">
            Search
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. excavator"
              data-testid="filter-search"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </label>

          <label className="mt-4 block text-sm font-medium">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              data-testid="filter-category"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 block text-sm font-medium">
            Condition
            <select
              value={condition}
              onChange={(event) => setCondition(event.target.value)}
              data-testid="filter-condition"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">New &amp; used</option>
              <option value="New">New</option>
              <option value="Used">Used</option>
            </select>
          </label>

          <label className="mt-4 block text-sm font-medium">
            Brand
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All brands</option>
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 block text-sm font-medium">
            Max price (USD)
            <input
              type="number"
              min={0}
              step={1000}
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="Any"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </aside>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p data-testid="result-count" className="text-sm text-slate-600">
              {results.length} {results.length === 1 ? "machine" : "machines"} found
            </p>
            <label className="text-sm">
              Sort by{" "}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="year-desc">Newest year</option>
              </select>
            </label>
          </div>

          {results.length === 0 ? (
            <p className="mt-10 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
              No machines match those filters. Try widening your search.
            </p>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function CatalogView() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-10">Loading catalog…</div>}>
      <CatalogInner />
    </Suspense>
  );
}
