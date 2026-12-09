import { format, parseISO } from "date-fns";

export default function DashboardOverview({
  user,
  tasks,
  onOpenTasks,
  onOpenTimer,
  onOpenSummary,
  onSelectTask,
}) {
  const today = format(new Date(), "yyyy-MM-dd");
  const todayTasks = tasks.filter((task) => task.date === today);
  const completedToday = todayTasks.filter((task) => task.done).length;
  const overdueTasks = tasks.filter((task) => task.date < today && !task.done);
  const upcomingTasks = tasks
    .filter((task) => task.date >= today && !task.done)
    .sort((a, b) => `${a.date} ${a.start || "99:99"}`.localeCompare(`${b.date} ${b.start || "99:99"}`))
    .slice(0, 5);
  const firstName = user?.displayName?.trim().split(/\s+/)[0] || "there";
  const progress = todayTasks.length
    ? Math.round((completedToday / todayTasks.length) * 100)
    : 0;

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-6 text-white shadow-lg shadow-blue-900/10 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-100">{format(new Date(), "EEEE, MMMM d")}</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Good day, {firstName}.</h1>
            <p className="mt-2 max-w-xl text-sm text-blue-100 sm:text-base">
              A clear plan makes room for focused work. Here&apos;s where your day stands.
            </p>
          </div>
          <button
            onClick={onOpenTasks}
            className="w-fit rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            View my schedule
          </button>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Task overview">
        <StatCard label="Tasks today" value={todayTasks.length} detail="Scheduled for today" tone="blue" />
        <StatCard label="Completed today" value={completedToday} detail={`${progress}% of today's plan`} tone="emerald" />
        <StatCard label="Still to do" value={todayTasks.length - completedToday} detail="Remaining today" tone="violet" />
        <StatCard label="Overdue" value={overdueTasks.length} detail="Unfinished past tasks" tone="amber" />
      </section>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.8fr)]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Coming up</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your next unfinished tasks</p>
            </div>
            <button onClick={onOpenTasks} className="text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400">
              All tasks
            </button>
          </div>

          {upcomingTasks.length ? (
            <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {upcomingTasks.map((task) => (
                <li key={task.id}>
                  <button
                    onClick={() => onSelectTask(parseISO(task.date))}
                    className="flex w-full items-center gap-3 py-3 text-left transition hover:px-2"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-center text-xs font-bold leading-tight text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      {format(parseISO(task.date), "MMM")}<br />{format(parseISO(task.date), "d")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900 dark:text-slate-100">{task.title}</span>
                      <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                        {task.date === today ? "Today" : format(parseISO(task.date), "EEEE")}
                        {task.start ? ` · ${task.start}` : ""}
                      </span>
                    </span>
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${task.priority === "high" ? "bg-rose-500" : task.priority === "low" ? "bg-emerald-500" : "bg-amber-500"}`} aria-label={`${task.priority || "medium"} priority`} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 p-6 text-center dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">You&apos;re all caught up.</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Add a task whenever you&apos;re ready to plan ahead.</p>
              <button onClick={onOpenTasks} className="mt-3 text-sm font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400">
                Open schedule
              </button>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Quick actions</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Jump back into your workflow</p>
          <div className="mt-4 grid gap-2">
            <QuickAction title="Plan your tasks" description="Create or update your schedule" onClick={onOpenTasks} />
            <QuickAction title="Start a focus session" description="Use the study timer" onClick={onOpenTimer} />
            <QuickAction title="Review your progress" description="See this month's activity" onClick={onOpenSummary} />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value, detail, tone }) {
  const toneClasses = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    emerald: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    violet: "bg-violet-50 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
    amber: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  };

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <span className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${toneClasses[tone]}`}>{label}</span>
      <div className="mt-3 text-3xl font-black tracking-tight text-slate-950 dark:text-white">{value}</div>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{detail}</p>
    </article>
  );
}

function QuickAction({ title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:border-blue-300 hover:bg-blue-50/60 dark:border-slate-800 dark:hover:border-blue-900 dark:hover:bg-slate-900"
    >
      <span>
        <span className="block text-sm font-bold text-slate-800 dark:text-slate-100">{title}</span>
        <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{description}</span>
      </span>
      <span className="text-lg text-slate-400" aria-hidden="true">→</span>
    </button>
  );
}
