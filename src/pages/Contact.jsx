import { useState } from "react";

function Input({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-800">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function Textarea({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-slate-800">
        {label}
      </span>
      <textarea
        {...props}
        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function InfoCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="text-xs font-black uppercase tracking-[0.16em] text-slate-400">
        {title}
      </div>
      <div className="mt-2 text-slate-800">{children}</div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  function update(key) {
    return (e) => setForm((p) => ({ ...p, [key]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    const body = `From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:dc7090210@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("Your email app should open with this message ready to send.");
  }

  return (
    <main className="bg-slate-50">
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">Contact</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">We&apos;d love to hear from you.</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Share a question, report an issue, or tell us how StudyFlow could work better for you.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div className="space-y-4">
            <InfoCard title="Email">
              <a className="font-bold text-blue-700 hover:underline" href="mailto:dc7090210@gmail.com">dc7090210@gmail.com</a>
              <div className="mt-2 text-sm text-slate-500">The quickest way to reach us directly.</div>
            </InfoCard>

            <InfoCard title="Based in">
              <div className="font-bold">Nepalgunj, Banke, Nepal</div>
              <div className="mt-1 text-sm text-slate-500">StudyFlow is built for students wherever they study.</div>
            </InfoCard>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2">
              <iframe
                title="Map of Nepalgunj, Nepal"
                src="https://www.openstreetmap.org/export/embed.html?bbox=81.5500%2C27.9800%2C81.6800%2C28.1200&amp;layer=mapnik&amp;marker=28.0500%2C81.6150"
                className="aspect-[16/9] w-full rounded-xl border-0"
                loading="lazy"
              />
              <p className="px-3 py-2 text-xs font-medium text-slate-500">Nepalgunj, Banke, Nepal</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">Send a message</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">Complete the form and it will open a draft in your email app.</p>
            {status ? <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">{status}</p> : null}
            <form onSubmit={onSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Input label="Full name" value={form.name} onChange={update("name")} placeholder="Your name" required />
                <Input label="Email" type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" required />
              </div>
              <Input label="Subject" value={form.subject} onChange={update("subject")} placeholder="How can we help?" required />
              <Textarea label="Message" rows={6} value={form.message} onChange={update("message")} placeholder="Write your message..." required />
              <button type="submit" className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 sm:w-auto">
                Open email draft <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
      </section>
    </main>
  );
}
