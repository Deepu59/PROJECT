import { Link } from "react-router-dom";

const features = [
  {
    id: "plan",
    number: "01",
    title: "See your month. Plan today.",
    description: "Use the monthly calendar to spot busy days, jump to a date, and see how many tasks are already planned.",
    detail: "Monthly calendar · Daily schedule · Date-based planning",
    icon: "▦",
    tone: "blue",
  },
  {
    id: "organize",
    number: "02",
    title: "Keep every task in context.",
    description: "Add a due date, time, category, priority, and notes. Search your tasks and filter by the kind of work you need to do.",
    detail: "Categories · Priorities · Search and filters",
    icon: "✓",
    tone: "violet",
  },
  {
    id: "focus",
    number: "03",
    title: "Make time for focused work.",
    description: "Set a countdown for a study session, pause when you need to, and reset when it is time for another round.",
    detail: "Adjustable countdown · Start · Pause · Reset",
    icon: "◷",
    tone: "amber",
  },
  {
    id: "review",
    number: "04",
    title: "Notice the progress you make.",
    description: "Review completed and remaining tasks for the month, with a breakdown by category and priority.",
    detail: "Monthly totals · Completion count · Task breakdown",
    icon: "↗",
    tone: "emerald",
  },
];

function FeatureCard({ feature, reverse }) {
  const iconTones = {
    blue: "bg-blue-100 text-blue-700",
    violet: "bg-violet-100 text-violet-700",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
  };

  return (
    <article id={feature.id} className={`scroll-mt-28 grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div>
        <div className={`grid h-12 w-12 place-items-center rounded-2xl text-xl font-black ${iconTones[feature.tone]}`} aria-hidden="true">{feature.icon}</div>
        <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-slate-400">Feature {feature.number}</p>
        <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{feature.title}</h3>
        <p className="mt-4 text-base leading-7 text-slate-600">{feature.description}</p>
        <p className="mt-5 text-xs font-bold leading-6 text-slate-500">{feature.detail}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-4 sm:p-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${feature.tone === "blue" ? "bg-blue-500" : feature.tone === "violet" ? "bg-violet-500" : feature.tone === "amber" ? "bg-amber-500" : "bg-emerald-500"}`} />
              <span className="text-sm font-bold text-slate-800">StudyFlow</span>
            </div>
            <span className="text-xs font-medium text-slate-400">Your workspace</span>
          </div>
          <div className="mt-4 space-y-3">
            {(feature.id === "plan"
              ? ["Review biology notes", "Finish problem set", "Plan tomorrow"]
              : feature.id === "organize"
                ? ["Biology · High priority", "Problem set · Study", "Reading · Personal"]
                : feature.id === "focus"
                  ? ["Focused study session", "Stay with one task", "Take a short break"]
                  : ["Tasks completed", "Study · 6 tasks", "Personal · 3 tasks"]
            ).map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-3">
                <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${index === 0 ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                  {index === 0 ? "✓" : index + 1}
                </span>
                <span className="flex-1 text-sm font-medium text-slate-700">{item}</span>
                <span className="h-2 w-2 rounded-full bg-slate-300" />
              </div>
            ))}
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full ${feature.tone === "blue" ? "bg-blue-500" : feature.tone === "violet" ? "bg-violet-500" : feature.tone === "amber" ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${(feature.number.charCodeAt(1) - 48) * 18 + 10}%` }} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Tour() {
  return (
    <main className="bg-slate-50">
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> A closer look at StudyFlow
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-6xl">
              From a busy calendar to a plan you can actually follow.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              One simple workspace for your study tasks, schedule, focus sessions, and monthly progress.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700">Try StudyFlow</Link>
              <Link to="/login" className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50">Log in</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-5 px-5 py-12 sm:py-16 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2" aria-label="Product features">
          {features.map((feature) => (
            <a key={feature.id} href={`#${feature.id}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:text-blue-700">
              {feature.title.split(".")[0]}
            </a>
          ))}
        </div>
        {features.map((feature, index) => (
          <FeatureCard key={feature.id} feature={feature} reverse={index % 2 === 1} />
        ))}
      </section>

      <section className="bg-slate-950 px-5 py-16 text-center text-white sm:py-20">
        <p className="text-sm font-bold text-blue-300">A little structure goes a long way</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Make your next study session count.</h2>
        <Link to="/signup" className="mt-7 inline-flex rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-400">
          Get started for free
        </Link>
      </section>
    </main>
  );
}
