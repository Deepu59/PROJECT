const itemBase = "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition";
const itemActive = "bg-slate-950 text-white shadow-sm";
const itemInactive =
  "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900";

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="w-full border-b border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 md:min-h-screen md:w-60 md:border-b-0 md:border-r">
      <div className="mb-5 flex items-center gap-3 px-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-sm font-black text-white">S</div>
        <div>
          <div className="text-sm font-black text-slate-950 dark:text-white">StudyFlow</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Student workspace</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
        <button
          className={`${itemBase} ${active === "overview" ? itemActive : itemInactive}`}
          onClick={() => setActive("overview")}
        >
          <span className="h-2 w-2 rounded-full bg-cyan-500" /> Overview
        </button>

        <button
          className={`${itemBase} ${active === "tasks" ? itemActive : itemInactive}`}
          onClick={() => setActive("tasks")}
        >
          <span className="h-2 w-2 rounded-full bg-blue-500" /> Tasks
        </button>

        <button
          className={`${itemBase} ${active === "timer" ? itemActive : itemInactive}`}
          onClick={() => setActive("timer")}
        >
          <span className="h-2 w-2 rounded-full bg-violet-500" /> Timer
        </button>

        <button
          className={`${itemBase} ${active === "summary" ? itemActive : itemInactive}`}
          onClick={() => setActive("summary")}
        >
          <span className="h-2 w-2 rounded-full bg-amber-500" /> Summary
        </button>
      </div>
    </aside>
  );
}