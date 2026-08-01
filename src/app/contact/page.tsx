import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact — IronLine Machinery" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-3xl font-black">Talk to a specialist</h1>
      <p className="mt-4 text-slate-600">
        Tell us what the machine needs to do and we will shortlist the stock
        that fits, including units not yet listed publicly.
      </p>
      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_260px]">
        <ContactForm />
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 text-sm">
          <h2 className="font-semibold">Sales desk</h2>
          <p className="mt-2 text-slate-600">Mon–Fri, 07:00–18:00 CT</p>
          <p className="mt-3 font-semibold">+1 (555) 018-4420</p>
          <p className="text-slate-600">sales@ironline.example</p>
        </aside>
      </div>
    </div>
  );
}
