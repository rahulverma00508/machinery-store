export const metadata = { title: "Why IronLine — IronLine Machinery" };

const steps = [
  {
    title: "1. Intake & inspection",
    body: "Machines are inspected across 120 mechanical, hydraulic and electrical checkpoints before a listing goes live. Findings are published, including the faults.",
  },
  {
    title: "2. Verified documentation",
    body: "Hour meters, service records and ownership history are cross-checked against dealer databases so the listing reflects reality.",
  },
  {
    title: "3. Reserve & transport",
    body: "Reserve a machine online and a specialist confirms availability, arranges low-loader transport and issues final pricing including delivery.",
  },
  {
    title: "4. Warranty & support",
    body: "New machines carry full manufacturer warranty. Used machines include a 90-day powertrain and hydraulics guarantee.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <h1 className="text-3xl font-black">Why buy through IronLine</h1>
      <p className="mt-4 text-slate-600">
        Buying heavy equipment usually means trusting a photo and a phone call.
        We publish the inspection report, the hours and the faults up front so
        you can price the machine accurately before it leaves the yard.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {steps.map((step) => (
          <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold">{step.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
