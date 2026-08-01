"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  if (sent) {
    return (
      <div
        data-testid="contact-success"
        className="rounded-xl border border-green-200 bg-green-50 p-6"
      >
        <h2 className="font-semibold">Thanks — message received</h2>
        <p className="mt-2 text-sm text-slate-600">
          A specialist will reply within one business day. (Demo form — nothing
          is actually sent.)
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
      className="rounded-xl border border-slate-200 bg-white p-6"
    >
      <label className="block text-sm font-medium">
        Name
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          data-testid="contact-name"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-4 block text-sm font-medium">
        Email
        <input
          required
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          data-testid="contact-email"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <label className="mt-4 block text-sm font-medium">
        What are you looking for?
        <textarea
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          data-testid="contact-message"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
      </label>
      <button
        type="submit"
        data-testid="contact-submit"
        className="mt-6 rounded-md bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700"
      >
        Send message
      </button>
    </form>
  );
}
