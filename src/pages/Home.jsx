import heroImg from "./home/hero.png";
import { Link } from "react-router-dom";

const features = [
  { title: "Clear priorities", text: "Know what matters today and what can wait.", icon: "01" },
  { title: "Flexible planning", text: "Move from daily focus to a full monthly view.", icon: "02" },
  { title: "Visible progress", text: "Complete work and see progress build over time.", icon: "03" },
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
              Built for student life
            </div>
            <h1 className="mt-7 max-w-xl text-5xl font-black leading-[1.02] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-[68px]">
              Make every study hour count.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Plan classes, organize assignments, and build focus with one calm workspace designed for real academic life.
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
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">This week</p>
              <p className="mt-1 text-sm font-black text-slate-950">12 tasks completed</p>
            </div>
            <div className="absolute -right-2 top-5 hidden rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 shadow-lg sm:block">
              <p className="text-sm font-black text-blue-700">Stay focused</p>
              <p className="mt-0.5 text-xs font-semibold text-blue-600">Plan with purpose</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-600">One organized workflow</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Less mental clutter. More meaningful progress.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-950 text-sm font-black text-white">{feature.icon}</div>
                <h3 className="mt-6 text-lg font-bold text-slate-950">{feature.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}