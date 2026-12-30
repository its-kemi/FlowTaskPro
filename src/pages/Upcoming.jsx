import { CalendarDays } from "lucide-react";
import TaskList from "../components/tasks/TaskList";

export default function Upcoming({ tasks, onToggle, onDelete }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[var(--accent-soft)] p-3 text-[var(--accent)]">
          <CalendarDays size={22} />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Upcoming Tasks</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Plan ahead and stay organized.
          </p>
        </div>
        <span className="ml-auto rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-sm text-[var(--accent)]">
          {tasks.length} Tasks
        </span>
      </div>

      <TaskList
        tasks={tasks}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    </section>
  );
}
