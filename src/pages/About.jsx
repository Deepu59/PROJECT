import { Link } from "react-router-dom";
import problemImg from "./about/problem.png";
import solutionImg from "./about/solution.png";
import diversityImg from "./about/diversity.png";

const principles = [
  {
    number: "01",
    title: "Clarity over clutter",
    text: "A useful plan should make the next step easier to see, not add more noise.",
  },
  {
    number: "02",
    title: "Progress at your pace",
    text: "Build a routine that works for your real life, one focused session at a time.",
  },
  {
    number: "03",
    title: "Room for everyone",
    text: "We believe every student deserves tools that help them feel capable and included.",
  },
];

function StorySection({ eyebrow, title, text, image, alt, reverse = false }) {
  return (
    <section className="py-14 sm:py-20">
      <div className={`mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-3 shadow-sm">
          <img src={image} alt={alt} loading="lazy" decoding="async" className="h-full w-full rounded-[20px] object-contain" />
        </div>
        <div className="max-w-xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">{eyebrow}</p>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{text}</p>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:py-28 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">About StudyFlow</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            Helping students make space for the work that matters.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            StudyFlow brings your tasks, schedule, and focus time into one simple workspace—so you can spend less energy keeping track and more time learning.
          </p>
        </div>
      </section>

      <StorySection
        eyebrow="The challenge"
        title="A busy semester is hard to hold in your head."
        text="Classes, assignments, personal plans, and deadlines compete for attention. When everything lives in a different place, it is easy to lose sight of what needs your focus next."
        image={problemImg}
        alt="Illustration representing the challenges of staying organized"
      />

      <StorySection
        eyebrow="Our approach"
        title="Turn a long list into a plan you can follow."
        text="StudyFlow connects a monthly calendar with day-by-day tasks, priorities, and a focus timer. Plan ahead, work through one next step, and review your progress when you need a reset."
        image={solutionImg}
        alt="Illustration representing a more organized study routine"
        reverse
      />

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">What guides us</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Productivity should feel supportive.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map((item) => (
              <article key={item.number} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-xs font-black text-blue-700">{item.number}</span>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-700">Built with belonging in mind</p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl">Different students. Different ways to thrive.</h2>
            <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
              We want StudyFlow to be a welcoming tool for students with different backgrounds, routines, and goals. A good planner should adapt to your life—not the other way around.
            </p>
            <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800">
              Share your feedback <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-50 p-3 shadow-sm">
            <img src={diversityImg} alt="Illustration celebrating diversity and belonging" loading="lazy" decoding="async" className="h-full w-full rounded-[20px] object-contain" />
          </div>
        </div>
      </section>

      <section className="bg-blue-700 px-5 py-16 text-center text-white sm:py-20">
        <p className="text-sm font-bold text-blue-100">Ready for a calmer study routine?</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">Start with one small plan.</h2>
        <Link to="/signup" className="mt-7 inline-flex rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50">
          Create your free account
        </Link>
      </section>
    </main>
  );
}
