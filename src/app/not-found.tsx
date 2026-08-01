import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-black">Machine not found</h1>
      <p className="mt-3 text-slate-600">
        That listing may have sold. Browse the current catalog instead.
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
