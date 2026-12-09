import heroImg from "./home/hero.png";
import { Link } from "react-router-dom";

const features = [
  { title: "Plan the day", text: "See your calendar and date-based tasks in one place.", icon: "01" },
  { title: "Choose your focus", text: "Organize tasks with categories, priorities, and notes.", icon: "02" },
  { title: "Work in sessions", text: "Use a simple adjustable timer to protect study time.", icon: "03" },
  { title: "Review your progress", text: "See completed and remaining work in your monthly summary.", icon: "04" },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 md:py-20 lg:grid-cols-[0.88fr_1.12fr] lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              A study planner made for real life
            </div>
            <h1 className="mt-7 max-w-xl text-5xl font-black leading-[1.02] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-[68px]">
              Your study week, with room to think.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Bring your tasks, schedule, and focus sessions together in one calm workspace—and make your next step easier to see.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/signup" className="rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
                Start for free
              </Link>
              <Link to="/tour" className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50">
                Explore the product
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[620px]">
            <div className="absolute -inset-5 rounded-[36px] bg-blue-100/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-2.5 shadow-[0_28px_70px_-28px_rgba(15,23,42,0.38)]">
              <img
                src={heroImg}
                alt="Students planning and organizing their work"
                className="aspect-[16/10] w-full rounded-[17px] object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-5 left-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xl sm:left-8">
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Your next step</p>
              <p className="mt-1 text-sm font-black text-slate-950">Make a plan that feels doable</p>
            </div>
            <div className="absolute -right-2 top-5 hidden rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 shadow-lg sm:block">
              <p className="text-sm font-black text-blue-700">Stay focused</p>
              <p className="mt-0.5 text-xs font-semibold text-blue-600">Plan with purpose</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">One organized workflow</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">A little structure can make a big difference.</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-sm font-black text-blue-700">{feature.icon}</div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{feature.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-slate-950 p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-sm font-bold text-blue-300">Start small. Keep going.</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Make a little more room for learning.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">Create your plan, choose one priority, and build your next study session around it.</p>
          </div>
          <Link to="/signup" className="shrink-0 rounded-xl bg-blue-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-400">
            Get started
          </Link>
        </div>
      </section>
    </main>
  );
}